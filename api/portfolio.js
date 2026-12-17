const portfolio = {
  profile: {
    name: 'Muhammad Raihan Musalah, S.S,',
    birthDate: '21 September 1998',
    role: 'Independent Developer',
    description: 'Membangun aplikasi, eksperimen digital, dan pengalaman pengguna yang modern.',
    locale: 'id-ID',
    whatsappChannel: 'https://whatsapp.com/channel/0029VbEHj7p4tRrppsYyxy3K',
    whatsappGroup: 'https://chat.whatsapp.com/EcTT9kqI6p77PGvWSmuA4J?s=cl&p=a&iam=2'
  },
  projects: [
    {
      id: 'raivexa', slug: 'raivexa', name: 'RaiVexa', version: '34.0', status: 'Ditutup',
      description: 'RaiVexa adalah aplikasi hiburan dan streaming Android yang menggabungkan penjelajahan Anime, Manhwa/Comic, Donghua, serta Drama Asia. Project ini mengembangkan katalog konten dan alur detail hingga pemutaran, dengan pengolahan data dari provider serta penyesuaian parser agar informasi judul, poster, chapter, dan stream dapat ditampilkan di aplikasi. RaiVexa kini resmi ditutup.',
      category: 'Android / Streaming',
      features: ['Aplikasi hiburan dan streaming Android', 'Katalog Anime dan Manhwa/Comic', 'Dukungan konten Donghua dan Drama Asia', 'Pengolahan data provider dan parser konten', 'Alur katalog, detail konten, dan pemutaran'],
      links: {}
    },
    {
      id: 'nest-stream', slug: 'nest-stream', name: 'Nest Stream', version: 'Arsip', status: 'Ditutup',
      description: 'Nest Stream merupakan ekosistem hiburan digital yang menyatukan dua bagian utama: Animanga untuk Anime, Manga, Manhwa, Manhua, dan Comic; serta Nest Movie untuk film. Project ini dibangun sebagai satu tempat untuk menjelajahi konten animasi, komik, dan film, dengan perjalanan pengembangan yang dimulai dari gagasan awal pada 2018 dan terus berevolusi melalui beberapa tahap hingga era pengembangan baru. Kini project telah ditutup.',
      category: 'Entertainment / Animanga & Movie',
      features: ['Animanga: Anime, Manga, Manhwa, Manhua, dan Comic', 'Nest Movie: katalog film dan movie', 'Dua bagian utama dalam satu ekosistem hiburan', 'Project telah ditutup dan disimpan sebagai arsip'],
      links: {}
    },
    {
      id: 'nexora', slug: 'nexora', name: 'Nexora', version: 'Arsip', status: 'Ditutup',
      description: 'Nexora telah dinyatakan sebagai project yang ditutup. Detail fungsi dan fitur spesifiknya belum dapat dipastikan dari catatan pengembangan yang tersedia, sehingga informasinya tidak akan diisi dengan klaim yang belum terverifikasi.',
      category: 'Archived Project',
      features: ['Project telah ditutup', 'Disimpan sebagai bagian dari arsip portofolio'],
      links: {}
    },
    {
      id: 'nest-music', slug: 'nest-music', name: 'Nest Music', version: 'Rebuild', status: 'Rebuild',
      description: 'Aplikasi musik dengan fokus pada pengalaman mendengarkan yang sederhana, pencarian, pemutaran, dan pengelolaan koleksi.',
      category: 'Android / Music',
      features: ['Pencarian musik', 'Pemutaran audio', 'Pengelolaan koleksi musik', 'Antarmuka yang sederhana dan nyaman'],
      links: { download: 'https://www.mediafire.com/file/d5xzhwrifwrpwny/Nest-Music#Rebuild_opt_opt.apk/file' }
    },
    {
      id: 'nest-comic', slug: 'nest-comic', name: 'Nest Comic', version: '1.0', status: 'Release',
      description: 'Aplikasi membaca komik dan manga dengan fokus pada pencarian cepat, pengelolaan koleksi, integrasi API, dan pengalaman membaca yang nyaman.',
      category: 'Android / Reader',
      features: ['Menjelajahi komik dan manga', 'Pencarian konten', 'Pengelolaan koleksi', 'Integrasi REST API', 'Pengalaman membaca yang nyaman'],
      links: { download: 'https://www.mediafire.com/file/0bz5ys02eo56p27/Nest+Comic_1.0_Rebuild.apk/file' }
    },
    {
      id: 'droid-up-dex', slug: 'droid-up-dex', name: 'Droid-Up Dex', version: '1.6 Beta', status: 'Beta',
      description: 'Eksperimen mirroring Android bergaya desktop yang memanfaatkan USB debugging atau koneksi nirkabel melalui opsi pengembang.',
      category: 'Android / Windows',
      features: ['Mirroring Android ke desktop', 'Dukungan koneksi USB debugging', 'Eksperimen koneksi nirkabel melalui opsi pengembang', 'Konsep pengalaman desktop lintas perangkat'],
      links: { download: 'https://www.mediafire.com/file/yox8l83rqzzp5ws/DroidUP-Dex-v1.6-win-x64.zip/file' }
    },
    {
      id: 'hm-tube', slug: 'hm-tools', name: 'HM TOOLS', version: 'Tidak dicantumkan', status: 'Online',
      description: 'Aplikasi tools Android untuk membantu pengaturan dan pengalaman bermain Free Fire. Gunakan fitur sesuai ketentuan dan kebijakan game.',
      category: 'Android / Game Tools',
      features: ['Kumpulan tools pendukung game', 'Antarmuka Android yang ringkas', 'Akses fitur dari satu aplikasi'],
      links: { download: 'https://www.mediafire.com/file/2h8csuwcde1jmk2/HM+TOOLS.apk/file' }
    },
    {
      id: 'xsd-boost', slug: 'xsd-boost', name: 'XSD BOOST', version: 'Release', status: 'Online',
      description: 'Aplikasi game booster Android dengan antarmuka modern dan kumpulan fitur untuk membantu mengelola pengalaman bermain game.',
      category: 'Android / Game Booster',
      features: ['Game Space untuk mengelola game', 'Monitor performa perangkat', 'Pembersihan RAM', 'Overlay monitor dalam game', 'Pengalaman antarmuka yang dirancang khusus'],
      links: { download: 'https://www.mediafire.com/file/phxsiyhb6yqukd0/app-release.apk/file', review: 'https://vt.tiktok.com/ZSpXWNcYH/' }
    },
    {
      id: 'manyaw', slug: 'manyaw', name: 'ManYaw', version: 'Dalam pengembangan', status: 'In Development',
      description: 'Platform membaca dan menjelajahi manga, manhwa, serta komik dengan pengalaman yang rapi, nyaman, dan responsif.',
      category: 'Server / Reader',
      features: ['Menjelajahi manga dan manhwa', 'Pengalaman membaca yang nyaman', 'Eksplorasi komik dari berbagai sumber', 'Antarmuka responsif', 'Pengembangan sistem berbasis server'],
      links: { community: 'https://whatsapp.com/channel/0029VbEHj7p4tRrppsYyxy3K' }
    }
  ],
  skills: [
    { name: 'Software Engineer', description: 'Merancang dan membangun perangkat lunak.' },
    { name: 'Reverse Engineer', description: 'Menganalisis struktur dan perilaku aplikasi maupun sistem.' },
    { name: 'Cyber Security', description: 'Eksplorasi keamanan aplikasi dan pengujian keamanan.' },
    { name: 'Web Development', description: 'Membangun website dan layanan web responsif.' },
    { name: 'Solo Traveling', description: 'Menjelajahi tempat baru secara mandiri.' }
  ]
};

module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  return res.status(200).json(portfolio);
};
