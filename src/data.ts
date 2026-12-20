import {
  Wallet,
  ChartNoAxesCombined,
  PhoneCall,
  HandCoins,
  FileDown,
  MessageSquareWarning,
  HeartCrack,
  ShoppingBag,
  Globe,
  KeyRound,
  ShieldCheck,
  Store,
  RefreshCw,
  Search,
} from "lucide-react";
export const nav = [
  ["utama", "Utama"],
  ["taktik", "Taktik Scam"],
  ["jurus", "Jurus SEMAK"],
  ["semak", "Senarai Semak"],
  ["video", "Video"],
  ["bantuan", "Kena Scam?"],
];
export const mule = "https://semakmule.rmp.gov.my/";
export const sources = [
  ["MKN", "https://www.mkn.gov.my/"],
  ["SemakMule PDRM", mule],
  ["PDRM", "https://www.rmp.gov.my/"],
  ["e-Reporting PDRM (bukan untuk kes scam)", "https://ereporting.rmp.gov.my/"],
  ["MCMC", "https://www.mcmc.gov.my/en/home"],
  ["NACSA", "https://www.nacsa.gov.my/"],
];
export const stats = [
  [
    Wallet,
    "RM2.97 bilion",
    "Kerugian penipuan dalam talian pada 2025, naik daripada RM1.57 bilion pada 2024.",
    "KDN/PDRM, 2026",
  ],
  [
    ChartNoAxesCombined,
    "49.9%",
    "Kerugian akibat pelaburan tidak wujud, 2024 hingga Mei 2026 (RM2.68 bilion daripada RM5.37 bilion).",
    "KDN, jawapan Parlimen, 2026",
  ],
  [
    PhoneCall,
    "28.7%",
    "Kerugian akibat jenayah telekomunikasi dari 2024 hingga Mei 2026 (RM1.54 bilion).",
    "KDN, jawapan Parlimen, 2026",
  ],
  [
    HandCoins,
    "29%",
    "Hanya RM7.3 juta daripada RM25.2 juta wang yang disita (2022–2025) dipulangkan kepada mangsa.",
    "KDN, Jun 2026",
  ],
] as const;
export const scams = [
  [
    PhoneCall,
    "Panggilan penyamaran",
    "Menyamar sebagai pegawai bank, polis atau agensi.",
    "Pemanggil mendakwa akaun anda terlibat dalam jenayah dan mengarahkan anda memindahkan wang.",
    ["Mengugut anda akan ditangkap.", "Mendesak anda merahsiakan panggilan."],
    "Tamatkan panggilan. Hubungi agensi berkenaan melalui nombor rasmi yang anda cari sendiri.",
  ],
  [
    ChartNoAxesCombined,
    "Pelaburan tidak wujud",
    "Menjanjikan keuntungan besar tanpa risiko.",
    "Penipu memaparkan keuntungan palsu dalam aplikasi dan meminta bayaran tambahan untuk mengeluarkan wang.",
    ["Pulangan kononnya dijamin.", "Bayaran diminta ke akaun peribadi."],
    "Semak lesen pengendali dengan Suruhanjaya Sekuriti Malaysia. Jangan bayar untuk membuka sekatan pengeluaran.",
  ],
  [
    FileDown,
    "Fail APK berniat jahat",
    "Meminta anda memasang aplikasi melalui mesej.",
    "Penipu menghantar fail pemasangan Android dengan alasan anda perlu membuat tempahan atau bayaran.",
    [
      "Fail .apk dihantar melalui sembang.",
      "Aplikasi meminta akses kepada SMS atau kawalan telefon.",
    ],
    "Jangan pasang fail itu. Jika sudah dipasang, putuskan sambungan internet dan hubungi bank melalui telefon lain yang selamat.",
  ],
  [
    MessageSquareWarning,
    "Pautan phishing",
    "Memancing maklumat melalui SMS atau WhatsApp.",
    "Pautan membawa anda ke laman tiruan yang meminta butiran log masuk atau kad.",
    [
      "Alamat laman hampir sama dengan alamat rasmi.",
      "Mesej mendesak anda mengesahkan akaun segera.",
    ],
    "Buka aplikasi rasmi sendiri. Jangan masukkan maklumat pada laman daripada mesej, walaupun ada ikon mangga.",
  ],
  [
    HeartCrack,
    "Love scam",
    "Menggunakan hubungan romantik untuk meminta wang.",
    "Kenalan baharu membina kepercayaan sebelum meminta bantuan untuk kecemasan atau hadiah yang kononnya tersekat.",
    ["Sering mengelak pertemuan.", "Meminta wang secara rahsia."],
    "Jangan pindahkan wang. Ceritakan kepada seseorang yang anda percaya dan laporkan profil itu kepada platform.",
  ],
  [
    ShoppingBag,
    "Jual beli dalam talian",
    "Menggunakan resit palsu atau bungkusan COD.",
    "Pembeli menunjukkan resit palsu, atau penghantar meminta bayaran semasa serahan (COD) untuk barang yang tidak dipesan.",
    [
      "Wang belum masuk walaupun ada resit.",
      "Tiada rekod pesanan dalam aplikasi.",
    ],
    "Semak transaksi dalam aplikasi bank sebelum menghantar barang. Sahkan pesanan dengan keluarga sebelum membayar COD.",
  ],
] as const;
export const jurus = [
  [
    "Sumber",
    "Siapa yang menghubungi saya? Adakah nombor atau akaun ini rasmi?",
  ],
  ["Emosi", "Adakah dia cuba membuat saya panik, takut atau terlalu teruja?"],
  [
    "Minta apa",
    "Adakah dia meminta wang, OTP atau kata laluan, atau menyuruh saya memasang aplikasi?",
  ],
  [
    "Akaun rasmi",
    "Sahkan melalui saluran rasmi. Telefon semula menggunakan nombor di belakang kad, bukan nombor dalam mesej.",
  ],
  ["Konfirm", "Tanya keluarga atau orang yang lebih tahu sebelum bertindak."],
];
export const habits = [
  [
    Globe,
    "Guna saluran rasmi",
    "Taip sendiri alamat laman bank atau guna aplikasi rasmi. Jangan klik pautan dalam mesej.",
  ],
  [
    KeyRound,
    "Rahsiakan kod anda",
    "Jangan kongsi kod sekali guna (OTP/TAC) dengan sesiapa.",
  ],
  [
    ShieldCheck,
    "Tambah pengesahan",
    "Aktifkan pengesahan dua faktor (2FA) pada akaun penting.",
  ],
  [
    Store,
    "Pilih aplikasi yang sah",
    "Pasang aplikasi hanya dari kedai aplikasi rasmi. Jangan pasang fail .apk yang dihantar melalui WhatsApp atau SMS.",
  ],
  [
    RefreshCw,
    "Kemas kini peranti",
    "Kemas kini telefon dan aplikasi. Gunakan kata laluan unik untuk setiap akaun.",
  ],
  [
    Search,
    "Semak sebelum membayar",
    "Semak nombor telefon atau akaun bank melalui SemakMule PDRM sebelum membayar.",
  ],
] as const;
export const questions = [
  [
    "SMS mengatakan akaun anda akan disekat. Apa tindakan anda?",
    [
      "Klik pautan dalam SMS",
      "Buka aplikasi rasmi bank sendiri",
      "Balas SMS dengan nombor kad",
    ],
    1,
    "Mesej mendesak boleh membawa anda ke laman palsu. Semak status akaun melalui saluran rasmi.",
  ],
  [
    "Pemanggil mengaku pegawai polis dan menyuruh anda memindahkan wang ke akaun selamat. Apa yang patut dibuat?",
    [
      "Letak telefon dan hubungi balai melalui nombor rasmi",
      "Pindahkan sedikit wang dahulu",
      "Ikut arahan pemanggil",
    ],
    0,
    "Arahan memindahkan wang ke akaun selamat ialah tanda penipuan. Sahkan identiti pemanggil secara berasingan.",
  ],
  [
    "Penjual menghantar fail .apk melalui WhatsApp untuk menempah perkhidmatan. Apa pilihan yang selamat?",
    [
      "Pasang untuk mencuba",
      "Matikan amaran telefon",
      "Tolak fail dan cari aplikasi di kedai rasmi",
    ],
    2,
    "Fail daripada mesej boleh mengandungi perisian yang mencuri maklumat.",
  ],
  [
    "Seseorang meminta OTP untuk membatalkan transaksi yang tidak anda kenali. Apa tindakan anda?",
    [
      "Bacakan kod sekali sahaja",
      "Rahsiakan kod dan hubungi bank",
      "Hantar tangkapan skrin kod",
    ],
    1,
    "OTP boleh digunakan untuk meluluskan transaksi atau mengakses akaun. Jangan kongsikannya.",
  ],
  [
    "Kenalan baharu dalam talian meminta wang untuk melepaskan hadiah di kastam. Apa tindakan anda?",
    [
      "Jangan bayar dan bincang dengan keluarga",
      "Bayar supaya hadiah tidak hilang",
      "Berikan butiran kad",
    ],
    0,
    "Cerita hadiah tersekat sering digunakan untuk meminta wang. Dapatkan pandangan orang yang dipercayai.",
  ],
  [
    "Kumpulan sembang menawarkan pelaburan dengan untung terjamin. Apa langkah seterusnya?",
    [
      "Percaya testimoni ahli",
      "Bayar sebelum tawaran tamat",
      "Semak lesen dengan pihak berkuasa",
    ],
    2,
    "Testimoni boleh direka. Jangan bergantung pada janji keuntungan tanpa risiko.",
  ],
  [
    "Pembeli menghantar gambar resit. Bilakah selamat untuk menghantar barang?",
    [
      "Selepas gambar diterima",
      "Selepas menyemak wang masuk dalam akaun sendiri",
      "Apabila pembeli mendesak",
    ],
    1,
    "Gambar resit boleh diubah. Semak rekod transaksi sendiri.",
  ],
  [
    "Anda baru menyedari wang telah dipindahkan kepada penipu. Apa yang perlu dilakukan segera?",
    [
      "Hubungi NSRC 997 dan bank",
      "Tunggu penipu membalas",
      "Padam semua mesej",
    ],
    0,
    "Tindakan pantas boleh membantu menyekat wang. Simpan bukti dan buat laporan di balai polis.",
  ],
] as const;
export const steps = [
  "Hubungi NSRC 997 segera. Tindakan pantas boleh membantu menyekat pemindahan wang.",
  "Hubungi bank anda menggunakan nombor di belakang kad.",
  "Simpan bukti: tangkapan skrin, nombor akaun dan resit.",
  "Buat laporan rasmi di balai polis berhampiran. Bawa semua bukti yang ada.",
  "Tukar kata laluan melalui peranti selamat, aktifkan 2FA dan semak akaun lain.",
  "Beritahu keluarga. Anda bukan orang pertama dan tidak perlu malu.",
];
