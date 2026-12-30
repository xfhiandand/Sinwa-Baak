export type IconName = 'layers' | 'users' | 'calendar' | 'book' | 'clipboard' | 'chart' | 'shield' | 'sparkles'

export const navigation = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Ruang Lingkup', href: '#ruang-lingkup' },
  { label: 'Kontak', href: '#kontak' },
]

export const highlights: { icon: IconName; title: string; description: string }[] = [
  {
    icon: 'layers',
    title: 'Data terpusat',
    description: 'Informasi akademik dirancang berada dalam satu ekosistem yang saling terhubung.',
  },
  {
    icon: 'users',
    title: 'Layanan lebih dekat',
    description: 'Memudahkan mahasiswa, dosen, dan pengelola mengakses informasi sesuai kebutuhannya.',
  },
  {
    icon: 'chart',
    title: 'Informasi terarah',
    description: 'Menyajikan informasi yang rapi agar proses akademik lebih mudah dipantau.',
  },
]

export const modules: { icon: IconName; number: string; title: string; description: string }[] = [
  {
    icon: 'users',
    number: '01',
    title: 'Data Mahasiswa & Dosen',
    description: 'Pengelolaan profil, identitas, dan informasi sivitas akademika.',
  },
  {
    icon: 'book',
    number: '02',
    title: 'Kurikulum & Mata Kuliah',
    description: 'Pengorganisasian program studi, kurikulum, dan mata kuliah.',
  },
  {
    icon: 'calendar',
    number: '03',
    title: 'KRS & Jadwal Kuliah',
    description: 'Ruang untuk perencanaan studi dan informasi jadwal perkuliahan.',
  },
  {
    icon: 'clipboard',
    number: '04',
    title: 'Presensi & Perkuliahan',
    description: 'Pencatatan aktivitas pertemuan dan kehadiran perkuliahan.',
  },
  {
    icon: 'chart',
    number: '05',
    title: 'Nilai & Hasil Studi',
    description: 'Informasi hasil studi, transkrip, dan perkembangan akademik.',
  },
  {
    icon: 'shield',
    number: '06',
    title: 'Administrasi Akademik',
    description: 'Layanan dan proses administrasi yang dapat dikembangkan bertahap.',
  },
]
