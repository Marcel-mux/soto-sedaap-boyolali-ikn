export type MenuCategory = 'soto' | 'lauk' | 'sate' | 'minuman';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description: string;
  image?: string;
  badge?: string;
  accentColor: 'red' | 'amber' | 'orange' | 'lime' | 'teal';
  featured?: boolean;
}

export const OUTLET_INFO = {
  brandName: 'Soto Sedaap Boyolali',
  subBrand: 'Ibu Widodo',
  tagline: 'Rasa Nomor Satu • Soto Spesial Khas Boyolali',
  outletLabel: 'Outlet IKN — Sepaku',
  address:
    '3QP7+53V, Jl. Negara, Bukit Raya, Kec. Sepaku, Kabupaten Penajam Paser Utara, Kalimantan Timur 76147',
  plusCode: '3QP7+53V',
  hoursLabel: 'Setiap Hari, 08.00 – 21.30 WITA',
  openHour: 8,
  closeHour: 21.5,
  whatsappNumber: '6281214695173',
  whatsappDisplay: '0812-1469-5173',
  instagramHandle: '@soto_sedap_boyolali_ikn',
  instagramUrl: 'https://www.instagram.com/soto_sedap_boyolali_ikn/',
  tiktokHandle: '@sotosedapboyolaliikn',
  tiktokUrl: 'https://www.tiktok.com/@sotosedapboyolaliikn',
  websiteLabel: 'ssbikn.my.id',
  websiteUrl: 'https://ssbikn.my.id',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Soto+Sedaap+Boyolali+Ibu+Widodo+3QP7%2B53V+Bukit+Raya+Sepaku',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Soto%20Sedaap%20Boyolali%20Ibu%20Widodo%203QP7%2B53V%20Jl.%20Negara%20Bukit%20Raya%20Sepaku&t=&z=15&ie=UTF8&iwloc=&output=embed',
  fridayPromoTitle: 'FREE Es Teh Manis',
  fridayPromoNote: 'Berlaku khusus setiap hari Jumat untuk makan di tempat.',
  cateringNote:
    'Menerima pesanan Catering untuk kantor IKN, proyek KIPP, rapat dinas, hingga acara keluarga.',
};

export const SIGNATURE_SHOWCASE = [
  {
    id: 'soto-sapi-sedang',
    title: 'Soto Sapi',
    subtitle: 'Kuah Bening Gurih Khas Boyolali',
    priceRange: 'Mulai Rp 17.000',
    description:
      'Rasanya yang gurih enak khas daging sapi disukai banyak orang. Daging sapi empuk pilihan dipadu nasi hangat & taburan bawang goreng renyah.',
    image: '/images/dishes/soto-sapi.png',
    badge: 'Favorit #1',
    bgGradient: 'from-[#dc2626] via-[#b91c1c] to-[#7f0909]',
    pillColor: 'bg-[#facc15] text-[#451a03]',
  },
  {
    id: 'soto-ayam-sedang',
    title: 'Soto Ayam Kampung',
    subtitle: 'Aroma Rempah Segar Menggugah Selera',
    priceRange: 'Mulai Rp 17.000',
    description:
      'Suwiran ayam kampung gurih dengan bihun, tauge segar, dan kaldu bening beraroma rempah otentik. Cocok dinikmati bersama keluarga di IKN.',
    image: '/images/dishes/soto-ayam.png',
    badge: 'Best Seller',
    bgGradient: 'from-[#f59e0b] via-[#ea580c] to-[#b91c1c]',
    pillColor: 'bg-[#fff8ec] text-[#7f0909]',
  },
  {
    id: 'sate-paru-sapi',
    title: 'Sate Paru Sapi',
    subtitle: 'Manis, Gurih, Empuk Mantap!',
    priceRange: 'Rp 12.000',
    description:
      'Menu pendamping paling dicari saat makan Soto Sedaap Boyolali Ibu Widodo. Tekstur empuk dengan bumbu manis gurih meresap sampai ke dalam.',
    image: '/images/dishes/sate-paru.png',
    badge: 'Wajib Coba',
    bgGradient: 'from-[#9a3412] via-[#7c2d12] to-[#431407]',
    pillColor: 'bg-[#facc15] text-[#451a03]',
  },
  {
    id: 'sate-otak-sapi',
    title: 'Sate Otak Sapi',
    subtitle: 'Lembut di Dalam, Balut Telur Krispi',
    priceRange: 'Rp 12.000',
    description:
      'Teksturnya lembut dan gurih dengan balutan telur goreng krispi. Kaya nutrisi sekaligus bikin nagih sebagai teman suapan soto hangat.',
    image: '/images/dishes/sate-otak.png',
    badge: 'Spesial',
    bgGradient: 'from-[#ea580c] via-[#d97706] to-[#b45309]',
    pillColor: 'bg-[#fff8ec] text-[#451a03]',
  },
  {
    id: 'sate-telur-puyuh',
    title: 'Sate Telur Puyuh',
    subtitle: 'Bumbu Bacem Rempah & Kecap Manis',
    priceRange: 'Rp 8.000',
    description:
      'Dimasak perlahan dengan campuran rempah Jawa pilihan dan kecap manis sehingga menghasilkan perpaduan rasa manis-gurih yang pas.',
    image: '/images/dishes/sate-puyuh.png',
    badge: 'Klasik',
    bgGradient: 'from-[#65a30d] via-[#4d7c0f] to-[#365314]',
    pillColor: 'bg-[#facc15] text-[#451a03]',
  },
  {
    id: 'perkedel',
    title: 'Perkedel Kentang',
    subtitle: 'Lembut & Gurih Bikin "Woooow"',
    priceRange: 'Rp 5.000',
    description:
      'Berbahan dasar kentang tumbuk lembut dengan bumbu bawang seledri harum. Lauk wajib pelengkap kuah soto panas.',
    image: '/images/dishes/perkedel.png',
    badge: 'Lauk Hangat',
    bgGradient: 'from-[#d97706] via-[#b45309] to-[#78350f]',
    pillColor: 'bg-[#fff8ec] text-[#451a03]',
  },
  {
    id: 'gorengan',
    title: 'Gorengan Renyah',
    subtitle: 'Kriuk Hangat + Cabai Rawit Segar',
    priceRange: 'Rp 3.000',
    description:
      'Gorengan hangat khas Indonesia yang selalu jadi rebutan. Pas dicelup ke kuah soto atau digigit bareng cabai rawit hijau.',
    image: '/images/dishes/gorengan.png',
    badge: 'Paling Laris',
    bgGradient: 'from-[#0d9488] via-[#0f766e] to-[#134e4a]',
    pillColor: 'bg-[#facc15] text-[#451a03]',
  },
];

export const FULL_MENU: MenuItem[] = [
  // MENU MAKANAN - SOTO & NASI
  {
    id: 'soto-sapi-sedang',
    name: 'Soto Sapi Sedang',
    price: 17000,
    category: 'soto',
    description: 'Porsi pas dengan daging sapi empuk & kuah kaldu bening Boyolali.',
    image: '/images/dishes/soto-sapi.png',
    badge: 'Favorit',
    accentColor: 'red',
    featured: true,
  },
  {
    id: 'soto-ayam-sedang',
    name: 'Soto Ayam Sedang',
    price: 17000,
    category: 'soto',
    description: 'Ayam kampung suwir gurih, soun lembut, & taburan bawang goreng.',
    image: '/images/dishes/soto-ayam.png',
    badge: 'Favorit',
    accentColor: 'amber',
    featured: true,
  },
  {
    id: 'soto-sapi-jumbo',
    name: 'Soto Sapi Jumbo',
    price: 19000,
    category: 'soto',
    description: 'Porsi lebih besar & daging sapi lebih melimpah untuk tenaga ekstra.',
    image: '/images/dishes/soto-sapi.png',
    badge: 'Jumbo',
    accentColor: 'red',
  },
  {
    id: 'soto-ayam-jumbo',
    name: 'Soto Ayam Jumbo',
    price: 19000,
    category: 'soto',
    description: 'Porsi jumbo mengenyangkan dengan suwiran ayam kampung melimpah.',
    image: '/images/dishes/soto-ayam.png',
    badge: 'Jumbo',
    accentColor: 'amber',
  },
  {
    id: 'soto-sapi-pisah',
    name: 'Soto Sapi Pisah',
    price: 21000,
    category: 'soto',
    description: 'Nasi putih disajikan terpisah dari mangkuk kuah & daging sapi.',
    image: '/images/dishes/soto-sapi.png',
    badge: 'Pisah',
    accentColor: 'orange',
  },
  {
    id: 'soto-ayam-pisah',
    name: 'Soto Ayam Pisah',
    price: 21000,
    category: 'soto',
    description: 'Nasi putih terpisah dengan porsi kuah kaldu ayam kampung ekstra.',
    image: '/images/dishes/soto-ayam.png',
    badge: 'Pisah',
    accentColor: 'orange',
  },
  {
    id: 'soto-bungkus',
    name: 'Soto Bungkus',
    price: 19000,
    category: 'soto',
    description: 'Dikemas rapi & aman untuk dibawa pulang atau makan di kantor IKN.',
    image: '/images/dishes/soto-sapi.png',
    badge: 'Takeaway',
    accentColor: 'lime',
  },
  {
    id: 'nasi-putih',
    name: 'Nasi Putih',
    price: 6000,
    category: 'soto',
    description: 'Nasi putih pulen hangat sebagai tambahan porsi.',
    accentColor: 'amber',
  },

  // LAUK SPESIAL & GORENGAN
  {
    id: 'tengkleng',
    name: 'Tengkleng',
    price: 50000,
    category: 'lauk',
    description: 'Tengkleng khas Solo-Boyolali kaya rempah gurih dengan daging empuk.',
    badge: 'Spesial',
    accentColor: 'red',
    featured: true,
  },
  {
    id: 'gorengan',
    name: 'Gorengan',
    price: 3000,
    category: 'lauk',
    description: 'Gorengan hangat renyah dengan cabai rawit segar.',
    image: '/images/dishes/gorengan.png',
    badge: 'Renyah',
    accentColor: 'teal',
  },
  {
    id: 'perkedel',
    name: 'Perkedel',
    price: 5000,
    category: 'lauk',
    description: 'Perkedel kentang tumbuk lembut & gurih berempah.',
    image: '/images/dishes/perkedel.png',
    accentColor: 'amber',
  },
  {
    id: 'sosis-solo',
    name: 'Sosis Solo',
    price: 8000,
    category: 'lauk',
    description: 'Dadar tipis gulung isi daging cincang berbumbu manis gurih khas Solo.',
    badge: 'Khas Jawa',
    accentColor: 'orange',
  },
  {
    id: 'tahu-bakso',
    name: 'Tahu Bakso',
    price: 8000,
    category: 'lauk',
    description: 'Tahu goreng padat isian adonan daging bakso kenyal & gurih.',
    accentColor: 'lime',
  },

  // MENU SATE
  {
    id: 'sate-paru-sapi',
    name: 'Sate Paru Sapi',
    price: 12000,
    category: 'sate',
    description: 'Paru sapi empuk berbumbu manis gurih yang meresap sempurna.',
    image: '/images/dishes/sate-paru.png',
    badge: 'Best Seller',
    accentColor: 'red',
    featured: true,
  },
  {
    id: 'sate-cingur-sapi',
    name: 'Sate Cingur Sapi',
    price: 12000,
    category: 'sate',
    description: 'Cingur sapi kenyal lembut dengan racikan bumbu kecap rempah.',
    accentColor: 'orange',
  },
  {
    id: 'sate-otak-sapi',
    name: 'Sate Otak Sapi',
    price: 12000,
    category: 'sate',
    description: 'Otak sapi lembut dibalut telur kocok yang digoreng krispi.',
    image: '/images/dishes/sate-otak.png',
    badge: 'Favorit',
    accentColor: 'amber',
  },
  {
    id: 'sate-ati-ampela',
    name: 'Sate Ati Ampela',
    price: 10000,
    category: 'sate',
    description: 'Ati ampela ayam ungkep bumbu kuning gurih bebas bau amis.',
    accentColor: 'orange',
  },
  {
    id: 'sate-ayam',
    name: 'Sate Ayam',
    price: 10000,
    category: 'sate',
    description: 'Potongan daging ayam tusuk berbumbu bacem gurih manis.',
    accentColor: 'amber',
  },
  {
    id: 'sate-telur-puyuh',
    name: 'Sate Telur Puyuh',
    price: 8000,
    category: 'sate',
    description: 'Telur puyuh bumbu rempah & kecap manis, gurih manis merata.',
    image: '/images/dishes/sate-puyuh.png',
    badge: 'Klasik',
    accentColor: 'lime',
  },

  // MENU MINUMAN
  {
    id: 'teh-tawar',
    name: 'Teh Tawar',
    price: 3000,
    category: 'minuman',
    description: 'Teh seduh hangat tawar yang menenangkan tenggorokan.',
    accentColor: 'amber',
  },
  {
    id: 'teh-manis',
    name: 'Teh Manis',
    price: 7000,
    category: 'minuman',
    description: 'Teh hangat manis dengan aroma melati khas Jawa.',
    accentColor: 'orange',
  },
  {
    id: 'es-teh-tawar',
    name: 'Es Teh Tawar',
    price: 4000,
    category: 'minuman',
    description: 'Es teh segar tanpa gula, pas untuk cuaca terik Sepaku.',
    accentColor: 'teal',
  },
  {
    id: 'es-teh-manis',
    name: 'Es Teh Manis',
    price: 8000,
    category: 'minuman',
    description: 'Es teh manis dingin segar — GRATIS setiap hari Jumat!',
    badge: 'Gratis Jumat',
    accentColor: 'lime',
  },
  {
    id: 'jeruk-manis',
    name: 'Jeruk Manis',
    price: 8000,
    category: 'minuman',
    description: 'Perasan jeruk peras hangat kaya vitamin C.',
    accentColor: 'orange',
  },
  {
    id: 'es-jeruk',
    name: 'Es Jeruk',
    price: 9500,
    category: 'minuman',
    description: 'Jeruk peras segar dengan es batu dingin menyegarkan.',
    badge: 'Segar',
    accentColor: 'amber',
  },
  {
    id: 'air-es',
    name: 'Air Es',
    price: 3000,
    category: 'minuman',
    description: 'Air mineral dingin dengan es batu higienis.',
    accentColor: 'teal',
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export interface ClientPartner {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  accentBorder: string;
}

export const CLIENT_PARTNERS: ClientPartner[] = [
  {
    id: 'waskita',
    name: 'PT Waskita Karya (Persero) Tbk',
    shortName: 'Waskita Karya',
    logo: '/images/clients/waskita.png',
    accentBorder: 'hover:border-[#1e3a8a]',
  },
  {
    id: 'pp',
    name: 'PT PP (Persero) Tbk',
    shortName: 'PT PP',
    logo: '/images/clients/pp.png',
    accentBorder: 'hover:border-[#1d4ed8]',
  },
  {
    id: 'hutama-karya',
    name: 'PT Hutama Karya (Persero)',
    shortName: 'Hutama Karya',
    logo: '/images/clients/hutama-karya.png',
    accentBorder: 'hover:border-[#dc2626]',
  },
  {
    id: 'wika',
    name: 'PT Wijaya Karya (Persero) Tbk',
    shortName: 'WIKA',
    logo: '/images/clients/wika.png',
    accentBorder: 'hover:border-[#0284c7]',
  },
];

export interface GalleryPhoto {
  id: string;
  number: number;
  src: string;
  title: string;
  caption: string;
  tag: string;
  featured?: boolean;
  objectPosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-5',
    number: 5,
    src: '/images/gallery/gallery-5.jpg',
    title: 'Kunjungan Kepala Otorita IKN',
    caption:
      'Momen spesial bersama Bapak Kepala Otorita IKN, Dr. (H.C.) Ir. H. M. Basuki Hadimuljono, M.Sc., Ph.D. di Outlet Soto Sedaap Boyolali Ibu Widodo, Bukit Raya, Sepaku.',
    tag: 'Kepala Otorita IKN',
    featured: true,
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'gallery-1',
    number: 1,
    src: '/images/gallery/gallery-1.jpg',
    title: 'Persiapan Rombongan & Catering',
    caption:
      'Deretan mangkuk soto hangat siap siram kuah kaldu bening di etalase depan outlet Jl. Negara, Bukit Raya, Sepaku.',
    tag: 'Dapur Depan',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-2',
    number: 2,
    src: '/images/gallery/gallery-2.jpg',
    title: 'Puluhan Porsi Siap Saji',
    caption:
      'Soto Daging Sapi & Soto Ayam Kampung diracik segar per mangkuk untuk melayani pesanan rombongan makan siang di IKN.',
    tag: 'Pesanan Rombongan',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-3',
    number: 3,
    src: '/images/gallery/gallery-3.jpg',
    title: 'Racikan Bumbu & Daging Segar',
    caption:
      'Stok mangkuk tertata rapi dengan isian daging pilihan, tauge segar, seledri, dan taburan bawang goreng renyah.',
    tag: 'Kualitas Terjaga',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-4',
    number: 4,
    src: '/images/gallery/gallery-4.jpg',
    title: 'Suasana Ramai Jam Makan Siang',
    caption:
      'Para pekerja & tim proyek IKN menikmati semangkuk soto hangat di ruang makan bernuansa merah-kuning khas Boyolali.',
    tag: 'Dine-In Sepaku',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-6',
    number: 6,
    src: '/images/gallery/gallery-6.jpg',
    title: 'Ruang Makan Luas & Nyaman',
    caption:
      'Area makan bersih, sejuk, dan siap menampung rombongan keluarga maupun rekan kerja proyek di kawasan IKN.',
    tag: 'Outlet Bukit Raya',
    objectPosition: 'object-center',
  },
];
