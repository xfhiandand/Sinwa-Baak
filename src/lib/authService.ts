import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  deleteUser,
  setPersistence,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth'
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from './firebase'

export type RequestedRole = 'mahasiswa' | 'dosen' | 'akademik'
export type ActiveRole = RequestedRole | 'admin'

export type UserProfile = {
  uid: string
  fullName: string
  email: string
  role: ActiveRole | 'pending'
  status: 'active' | 'pending' | 'disabled'
  requestedRole?: RequestedRole
}

export type SignInResult =
  | { kind: 'active'; profile: UserProfile }
  | { kind: 'pending'; profile: UserProfile }

const allowedRoles: ActiveRole[] = ['mahasiswa', 'dosen', 'akademik', 'admin']

function getFirebaseServices() {
  if (!isFirebaseConfigured || !auth || !db) {
    throw new Error('Firebase is not configured. Check the local environment settings.')
  }

  return { auth, db }
}

function getErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code?: unknown }).code ?? '')
  }
  return ''
}

export function getAuthErrorMessage(error: unknown, context: 'sign-in' | 'sign-up' | 'profile' = 'sign-in') {
  const code = getErrorCode(error)

  if (code === 'auth/invalid-email') return 'Please enter a valid email address.'
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Email or password is incorrect. Please try again.'
  }
  if (code === 'auth/user-disabled') return 'This account has been disabled. Please contact the administrator.'
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists. Please sign in instead.'
  if (code === 'auth/weak-password') return 'Please choose a stronger password with at least 8 characters.'
  if (code === 'auth/too-many-requests') return 'Too many attempts. Please wait a moment and try again.'
  if (code === 'auth/network-request-failed') return 'Connection problem. Check your internet connection and try again.'
  if (code === 'auth/operation-not-allowed') return 'Email and password sign-in is not enabled in Firebase.'
  if (code === 'permission-denied' || code === 'firestore/permission-denied') {
    return context === 'sign-up'
      ? 'Your account could not be saved. Please check Firestore Rules or contact the administrator.'
      : 'Your profile could not be accessed. Please contact the administrator.'
  }
  if (code === 'auth/account-exists-with-different-credential') return 'This email is already registered using another sign-in method.'

  if (error instanceof Error && error.message.startsWith('Firebase is not configured')) {
    return 'Firebase is not connected yet. Please check the environment configuration.'
  }

  return context === 'sign-up'
    ? 'We could not create your account. Please try again.'
    : 'We could not complete sign in. Please try again.'
}

async function safelySignOut() {
  if (!auth) return
  try {
    await signOut(auth)
  } catch {
    // Keep the original authentication/profile error as the primary result.
  }
}

function validateProfile(uid: string, email: string, rawProfile: unknown): UserProfile | null {
  if (!rawProfile || typeof rawProfile !== 'object') return null

  const profile = rawProfile as UserProfile
  const normalizedEmail = email.trim().toLowerCase()

  if (profile.uid !== uid) return null
  if (profile.email?.trim().toLowerCase() !== normalizedEmail) return null
  if (profile.status !== 'active') return null
  if (!allowedRoles.includes(profile.role as ActiveRole)) return null
  if (typeof profile.fullName !== 'string' || !profile.fullName.trim()) return null

  return profile
}

async function readProfile(uid: string, email: string): Promise<UserProfile> {
  const services = getFirebaseServices()
  const profileSnapshot = await getDoc(doc(services.db, 'users', uid))

  if (!profileSnapshot.exists()) {
    throw new Error('PROFILE_NOT_FOUND')
  }

  const profile = validateProfile(uid, email, profileSnapshot.data())
  if (!profile) {
    const data = profileSnapshot.data() as Partial<UserProfile>
    if (data.status === 'pending') throw new Error('PROFILE_PENDING')
    if (data.status === 'disabled') throw new Error('ACCOUNT_DISABLED')
    if (data.status !== 'active') throw new Error('PROFILE_STATUS_INVALID')
    if (!allowedRoles.includes(data.role as ActiveRole)) throw new Error('PROFILE_ROLE_INVALID')
    throw new Error('PROFILE_MISMATCH')
  }

  return profile
}

function toProfileError(error: unknown): Error {
  if (!(error instanceof Error)) return new Error(getAuthErrorMessage(error, 'profile'))

  switch (error.message) {
    case 'PROFILE_NOT_FOUND':
      return new Error('Your account profile was not found. Please contact the administrator.')
    case 'PROFILE_PENDING':
      return new Error('Your account is waiting for administrator approval. You can sign in after your access has been activated.')
    case 'PROFILE_MISMATCH':
      return new Error('Your account profile does not match your sign-in identity. Please contact the administrator.')
    case 'PROFILE_ROLE_INVALID':
      return new Error('Your account role is not configured correctly. Please contact the administrator.')
    case 'ACCOUNT_DISABLED':
      return new Error('This account has been disabled. Please contact the administrator.')
    case 'PROFILE_STATUS_INVALID':
      return new Error('Your account status is not configured correctly. Please contact the administrator.')
    default:
      return new Error(getAuthErrorMessage(error, 'profile'))
  }
}

/**
 * Restores the existing browser-persisted Firebase session after a reload.
 * Only a matching, active Firestore profile is allowed into the dashboard.
 */
export async function restoreCurrentSession(): Promise<UserProfile | null> {
  if (!isFirebaseConfigured || !auth || !db) return null

  try {
    await auth.authStateReady()
    const currentUser = auth.currentUser
    if (!currentUser) return null

    return await readProfile(currentUser.uid, currentUser.email ?? '')
  } catch (error) {
    await safelySignOut()
    // A stale, pending, disabled, or unverifiable profile must not enter the dashboard.
    // The user can sign in again after the account/profile is corrected.
    if (error instanceof Error && error.message.startsWith('PROFILE_')) return null
    if (error instanceof Error && error.message === 'ACCOUNT_DISABLED') return null
    return null
  }
}

export async function signOutCurrentUser(): Promise<void> {
  if (!auth) return
  await signOut(auth)
}

export async function signInWithProfile(emailInput: string, password: string): Promise<SignInResult> {
  const services = getFirebaseServices()
  const email = emailInput.trim().toLowerCase()

  try {
    // Explicitly keep the session on this browser across reloads and browser restarts.
    await setPersistence(services.auth, browserLocalPersistence)
    const credential = await signInWithEmailAndPassword(services.auth, email, password)

    try {
      const profile = await readProfile(credential.user.uid, credential.user.email ?? email)
      return { kind: 'active', profile }
    } catch (profileError) {
      await safelySignOut()
      if (profileError instanceof Error && profileError.message === 'PROFILE_PENDING') {
        return {
          kind: 'pending',
          profile: {
            uid: credential.user.uid,
            fullName: '',
            email,
            role: 'pending',
            status: 'pending',
          },
        }
      }
      throw profileError
    }
  } catch (error) {
    throw toProfileError(error)
  }
}

export async function registerUser(input: {
  fullName: string
  email: string
  password: string
  requestedRole: RequestedRole
}): Promise<void> {
  const services = getFirebaseServices()
  const fullName = input.fullName.trim()
  const email = input.email.trim().toLowerCase()

  if (fullName.length < 2 || fullName.length > 100) {
    throw new Error('Please enter your full name (2–100 characters).')
  }
  if (!['mahasiswa', 'dosen', 'akademik'].includes(input.requestedRole)) {
    throw new Error('Please choose a valid account type.')
  }
  if (input.password.length < 8) {
    throw new Error('Please choose a password with at least 8 characters.')
  }

  try {
    const credential = await createUserWithEmailAndPassword(services.auth, email, input.password)
    try {
      await setDoc(doc(services.db, 'users', credential.user.uid), {
        uid: credential.user.uid,
        fullName,
        email,
        requestedRole: input.requestedRole,
        role: 'pending',
        status: 'pending',
        createdAt: serverTimestamp(),
      })
    } catch (writeError) {
      try {
        await deleteUser(credential.user)
      } catch {
        await safelySignOut()
      }
      throw writeError
    }

    await safelySignOut()
  } catch (error) {
    throw new Error(getAuthErrorMessage(error, 'sign-up'))
  }
}
