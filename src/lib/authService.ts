import {
  createUserWithEmailAndPassword,
  deleteUser,
  signInWithEmailAndPassword,
  signOut,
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
    return 'Firebase is not connected yet. Please check the local environment configuration.'
  }

  return context === 'sign-up'
    ? 'We could not create your account. Please try again.'
    : 'We could not complete sign in. Please try again.'
}

async function safelySignOut() {
  if (auth) {
    try {
      await signOut(auth)
    } catch {
      // The original authentication/profile result is more useful than a secondary sign-out error.
    }
  }
}

export async function signInWithProfile(emailInput: string, password: string): Promise<SignInResult> {
  const services = getFirebaseServices()
  const email = emailInput.trim().toLowerCase()

  try {
    const credential = await signInWithEmailAndPassword(services.auth, email, password)
    const profileReference = doc(services.db, 'users', credential.user.uid)

    const profileSnapshot = await getDoc(profileReference).catch(async (error: unknown) => {
      await safelySignOut()
      throw error
    })

    if (!profileSnapshot.exists()) {
      await safelySignOut()
      throw new Error('PROFILE_NOT_FOUND')
    }

    const profile = profileSnapshot.data() as UserProfile
    const emailMatches = profile.email?.trim().toLowerCase() === email
    const uidMatches = profile.uid === credential.user.uid

    if (!emailMatches || !uidMatches) {
      await safelySignOut()
      throw new Error('PROFILE_MISMATCH')
    }

    if (profile.status === 'pending') {
      await safelySignOut()
      return { kind: 'pending', profile }
    }
    if (profile.status === 'disabled') {
      await safelySignOut()
      throw new Error('ACCOUNT_DISABLED')
    }
    if (profile.status !== 'active') {
      await safelySignOut()
      throw new Error('PROFILE_STATUS_INVALID')
    }

    const allowedRoles: ActiveRole[] = ['mahasiswa', 'dosen', 'akademik', 'admin']
    if (!allowedRoles.includes(profile.role as ActiveRole)) {
      await safelySignOut()
      throw new Error('PROFILE_ROLE_INVALID')
    }

    return { kind: 'active', profile }
  } catch (error) {
    if (error instanceof Error && error.message === 'PROFILE_NOT_FOUND') {
      throw new Error('Your account profile was not found. Please contact the administrator.')
    }
    if (error instanceof Error && error.message === 'PROFILE_MISMATCH') {
      throw new Error('Your account profile does not match your sign-in identity. Please contact the administrator.')
    }
    if (error instanceof Error && error.message === 'PROFILE_ROLE_INVALID') {
      throw new Error('Your account role is not configured correctly. Please contact the administrator.')
    }
    if (error instanceof Error && error.message === 'ACCOUNT_DISABLED') {
      throw new Error('This account has been disabled. Please contact the administrator.')
    }
    if (error instanceof Error && error.message === 'PROFILE_STATUS_INVALID') {
      throw new Error('Your account status is not configured correctly. Please contact the administrator.')
    }
    throw new Error(getAuthErrorMessage(error, 'sign-in'))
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
