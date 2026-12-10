import type { Locale } from "./types";

export const DICTIONARIES = {
  en: {
    common: {
      home: "Home",
      menu: "Menu",
      order: "Order",
      orderNow: "Order Now",
      signIn: "Sign In",
      signOut: "Sign Out",
      loading: "Loading...",
      save: "Save",
      saving: "Saving...",
      cancel: "Cancel",
      reset: "Reset",
      close: "Close",
      search: "Search",
      backToHome: "Back to Home",
      goToMenu: "Browse Menu",
      lightMode: "Switch to light mode",
      darkMode: "Switch to dark mode",
      switchLangLabel: "Switch language",
      minOrder: "min.",
      portions: "portions",
    },
    nav: {
      menu: "Menu",
      schedule: "Schedule",
      howToOrder: "How to Order",
      guide: "Guide",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      signInGoogle: "Sign in with Google",
      adminDashboard: "Admin Dashboard",
      userMenu: "User menu",
      unnamed: "Unnamed",
      language: "Language",
      theme: "Theme",
    },
    hero: {
      kicker: "Daily Pre-Order & Catering Kitchen",
      tagline: "Warm, freshly cooked meals & catering for every occasion",
      subtitle:
        "Cooked fresh every morning from our kitchen. Order ready-to-eat dishes today or schedule event catering with fast confirmation.",
      orderNow: "Order Now",
      exploreMenu: "Explore Menu",
      askAdmin: "Chat Kitchen",
      metrics: [
        { label: "Menu Selection", value: "10+ Dishes" },
        { label: "Pre-Order Lead", value: "Min. 1 Day" },
        { label: "Serving Options", value: "Box & Platter" },
      ],
      imageBadge: "Fresh From Our Kitchen",
      imageCaption:
        "Signature Rice Bowls, Group Meal Boxes & Traditional Sharing Platters",
      promises: [
        {
          title: "Cooked on Delivery Day",
          detail: "Freshly prepared spices daily, never frozen stock",
        },
        {
          title: "Live Daily Quota",
          detail: "Check open kitchen slots directly on our calendar",
        },
        {
          title: "Neat, Spill-Safe Packing",
          detail: "Sauces and condiments packed separately for freshness",
        },
        {
          title: "Single Box to Catering",
          detail: "Ready for daily lunches or large family & office events",
        },
      ],
    },
    featured: {
      kicker: "Kitchen Curation",
      title: "Customer Favorites",
      subtitle:
        "Most re-ordered dishes for team lunches, celebrations, and everyday dining.",
      viewAllMenu: "View full menu",
      orderItem: "Order",
      categories: {
        latest: {
          label: "New Arrivals",
          description: "Recently added to our kitchen menu",
        },
        terlaris: {
          label: "Most Ordered",
          description: "Highest order volume from customers",
        },
        best_seller: {
          label: "Chef's Favorites",
          description: "Signature dishes our regulars love",
        },
      },
    },
    whyChoose: {
      kicker: "Our Kitchen Standard",
      title: "Why Customers Choose Us",
      subtitle:
        "More than fast cooking—every portion is measured consistently with punctual, well-planned delivery.",
      defaultItems: [
        {
          title: "Fast Confirmation",
          desc: "Your pre-order request is confirmed by our kitchen team within hours.",
        },
        {
          title: "Consistent Quality",
          desc: "Every dish is freshly cooked on your delivery morning using selected ingredients.",
        },
        {
          title: "On-Schedule Delivery",
          desc: "Accurate portion counts, punctual arrival, and neat spill-proof packaging.",
        },
      ],
    },
    testimonials: {
      kicker: "Customer Proof",
      title: "Customer Feedback Screenshots",
      postedLabel: "Posted",
      viewScreenshot: "View screenshot",
      defaultItems: [
        {
          imageUrl: "/images/testimonial-1.jpg",
          postedAt: "2026-12-08",
        },
        {
          imageUrl: "/images/testimonial-2.jpg",
          postedAt: "2026-12-06",
        },
        {
          imageUrl: "/images/testimonial-3.jpg",
          postedAt: "2026-12-04",
        },
      ],
    },
    howToOrder: {
      kicker: "Order Flow",
      title: "How Easy Pre-Ordering Works",
      subtitle:
        "A concise ordering flow so your cooking slot and delivery date are locked right away.",
      cta: "Start Your Order",
      stepPrefix: "Step",
      defaultItems: [
        {
          title: "Pick Your Dishes",
          desc: "Choose from today's ready menu or pre-order quantities for your event.",
        },
        {
          title: "Fill Delivery Details",
          desc: "Enter your name, WhatsApp number, and delivery address.",
        },
        {
          title: "Select Date & Confirm",
          desc: "Pick an available date on the calendar and receive quick WhatsApp confirmation.",
        },
      ],
    },
    calendar: {
      kicker: "Kitchen Calendar",
      title: "Check Available Dates",
      subtitle:
        "Tap any date to inspect existing bookings or start an order for your preferred delivery slot.",
      prev: "Previous",
      next: "Next",
      months: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ],
      weekdaysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      legendAvailable: "Open",
      legendBooked: "Has bookings",
      legendClosed: "Closed",
      todayBadge: "Today",
      emptySlot: "Open for pre-orders",
      closedSlot: "Kitchen closed",
      ordersQueued: "orders queued",
      orderForDate: "Order for this date",
      existingOrders: "Scheduled Orders",
      closeModal: "Close",
    },
    faq: {
      kicker: "Info & Policies",
      title: "Frequently Asked Questions",
      subtitle:
        "Find details on pre-order lead times, delivery coverage, and menu customization before ordering.",
    },
    footer: {
      contactTitle: "Contact Kitchen",
      exploreTitle: "Explore",
      defaultTagline: "Daily pre-order kitchen & homemade catering",
      home: "Home",
      menuToday: "Today's Menu",
      preOrder: "Pre-Order Form",
      appGuide: "App Guide",
      terms: "Terms of Service",
      privacy: "Privacy Policy",
    },
    menu: {
      kicker: "Fresh Dish Catalog",
      title: "Fresh & Ready-to-Deliver Menu",
      subtitle:
        "Choose dishes available today or schedule a pre-order for upcoming events.",
      searchPlaceholder: "Search dishes, rice boxes, or platters...",
      filters: {
        all: "All Menu",
        ready: "Ready Today",
        cheap: "Lowest Price",
        habis: "Sold Out",
      },
      itemsCount: "dishes",
      swipeHint: "Swipe sideways",
      viewScroll: "Swipe",
      viewGrid: "Grid",
      stockLabel: "Stock",
      preOrderLabel: "Pre-order",
      soldOutBadge: "SOLD OUT",
      add: "Add",
      badges: {
        terlaris: "Best Seller",
        best_seller: "Favorite",
        terbaru: "New",
      },
      tempTotal: "Subtotal",
      proceedOrder: "Continue Order →",
      emptyTitle: "No matching dishes",
      emptySubtitle: "Try another keyword or switch your filter.",
      carouselFallback: "Weekly kitchen specials coming soon",
      defaultSlides: [
        {
          eyebrow: "Group Packs & Catering",
          title: "Save More on Office Meal Boxes & Sharing Platters",
        },
        {
          eyebrow: "Cooked Fresh Every Morning",
          title: "Warm Homestyle Classics & Rice Bowls Straight to Your Table",
        },
        {
          eyebrow: "Executive Bento Boxes",
          title: "Neatly Packed Individual Bento Meals for Team Meetings",
        },
        {
          eyebrow: "Traditional Feast Platters",
          title: "Nasi Liwet Tampah & Festive Sharing Sets for Every Occasion",
        },
        {
          eyebrow: "Fresh Kitchen Prep",
          title: "Prepared Every Morning with Fresh Spices and Hygienic Standards",
        },
        {
          eyebrow: "Snack Boxes & Savoury Bites",
          title: "Crispy Risoles, Dimsum & Afternoon Tea Platters Ready to Serve",
        },
        {
          eyebrow: "All-Day Lunch Combos",
          title: "Hearty Rice Bowls Paired with Cold Drinks for Busy Workdays",
        },
      ],
    },
    order: {
      title: "Complete your order",
      loggedInPrefix: "Hi",
      loggedInSuffix: "Review your dishes and delivery schedule below.",
      guestSubtitle:
        "Ordering as guest. Enter the kitchen access passcode provided by admin to submit.",
      selectProducts: "Select Dishes",
      dateLabel: "Delivery Date",
      nameLabel: "Recipient Name",
      phoneLabel: "WhatsApp Number",
      addressLabel: "Delivery Address",
      noteLabel: "Notes (spice level, utensils, timing)",
      accessPasswordLabel: "Order Access Passcode",
      submitOrder: "Submit Order",
      submitting: "Submitting order...",
    },
    orderSuccess: {
      title: "Order received!",
      subtitle:
        "Our kitchen team will reach out via WhatsApp to confirm your date and delivery details.",
      codeLabel: "Your Order Code",
      nextStepsTitle: "What Happens Next",
      steps: [
        "Expect a WhatsApp confirmation from our admin within 24 hours.",
        "Confirm your delivery date, address, and portion details.",
        "Complete deposit or full payment as instructed by our team.",
      ],
      backHome: "Back to Home",
    },
    login: {
      panelKicker: "Pre-Order & Catering Kitchen",
      panelTitle: "Warm, neatly packed dishes for every special gathering",
      panelSubtitle:
        "Signing in is optional. You can still place orders directly without an account using an access passcode from admin.",
      highlights: [
        {
          title: "Pre-order by event date",
          desc: "Book ahead and lock kitchen capacity for your delivery schedule.",
        },
        {
          title: "Order without an account",
          desc: "Login is optional. Use the admin access passcode for fast guest checkout.",
        },
        {
          title: "Fast WhatsApp confirmation",
          desc: "Our kitchen follows up directly on spice preferences, timing, and payment.",
        },
      ],
      cardTitle: "Sign In to Your Account",
      cardSubtitle:
        "Login is optional. If you want to place an order right away, continue straight to the order form.",
      or: "or",
      guestTitle: "Order without registering",
      guestDesc: "Go straight to the order form",
      lockNotePrefix: "For guest orders without an account, you will need an",
      lockNoteBold: "access passcode",
      lockNoteSuffix: "from our admin via WhatsApp.",
      termsPrefix: "By signing in, you agree to our",
      termsLink: "terms of service",
      termsSuffix: ".",
      errors: {
        missing_code: "Google did not return an authorization code. Please try again.",
        auth_failed: "Sign in failed. Please try again or contact admin.",
        oauth_failed: "Could not reach Google. Check your connection and retry.",
      },
    },
    terms: {
      eyebrow: "Terms of Service",
      title: "Terms & Conditions",
      subtitle:
        "By placing an order, you agree to the service guidelines below so cooking and delivery run smoothly.",
      noteTitle: "Note:",
      noteBody:
        "Terms may be adjusted based on kitchen capacity and operational policies. Contact our admin if you need special arrangements for large events.",
      startOrder: "Start Ordering Now",
    },
    notFound: {
      title: "Page not found",
      subtitle:
        "The page you are looking for is unavailable or its link has moved.",
      openLabel: "Open",
      backHome: "Back to Home",
      quickLinks: [
        { href: "/", label: "Home", desc: "Return to the main storefront" },
        { href: "/order", label: "Order Now", desc: "Fill out the order form" },
        {
          href: "/#kalender",
          label: "View Calendar",
          desc: "Check open kitchen dates",
        },
      ],
    },
    docs: {
      features: "Features",
      adminGuide: "Admin Guide",
      developer: "Developer",
    },
    admin: {
      panelSubtitle: "Admin Dashboard",
      nav: {
        dashboard: "Dashboard",
        orders: "Orders",
        products: "Products",
        schedule: "Schedule",
        reports: "Reports",
        users: "Users",
        reminders: "Reminders",
        settings: "Settings",
        guide: "Admin Guide",
      },
      collapse: "Collapse sidebar",
      expand: "Expand sidebar",
      signOut: "Sign Out",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
  },
  id: {
    common: {
      home: "Beranda",
      menu: "Menu",
      order: "Pesan",
      orderNow: "Pesan Sekarang",
      signIn: "Masuk",
      signOut: "Keluar",
      loading: "Memuat...",
      save: "Simpan",
      saving: "Menyimpan...",
      cancel: "Batal",
      reset: "Reset",
      close: "Tutup",
      search: "Cari",
      backToHome: "Kembali ke Beranda",
      goToMenu: "Lihat Menu",
      lightMode: "Aktifkan mode terang",
      darkMode: "Aktifkan mode gelap",
      switchLangLabel: "Ganti bahasa",
      minOrder: "min.",
      portions: "porsi",
    },
    nav: {
      menu: "Menu",
      schedule: "Jadwal",
      howToOrder: "Cara Pesan",
      guide: "Panduan",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      signInGoogle: "Masuk dengan Google",
      adminDashboard: "Dashboard Admin",
      userMenu: "Menu pengguna",
      unnamed: "Tanpa nama",
      language: "Bahasa",
      theme: "Tema",
    },
    hero: {
      kicker: "Dapur Pre-Order & Katering Harian",
      tagline: "Hidangan hangat & menu favorit untuk setiap acara",
      subtitle:
        "Dimasak segar setiap hari dari dapur kami. Pesan menu siap santap atau pre-order katering acara dengan konfirmasi cepat.",
      orderNow: "Pesan Sekarang",
      exploreMenu: "Jelajahi Menu",
      askAdmin: "Tanya Admin",
      metrics: [
        { label: "Varian Hidangan", value: "10+ Menu" },
        { label: "Batas Pre-Order", value: "Minimal H-1" },
        { label: "Opsi Sajian", value: "Box & Tampah" },
      ],
      imageBadge: "Segar Dari Dapur Kami",
      imageCaption:
        "Nusantara & Rice Bowl Hangat, Ramean Box, hingga Nasi Liwet Tampah",
      promises: [
        {
          title: "Dimasak Hari Kirim",
          detail: "Racikan bumbu segar, bukan stok beku",
        },
        {
          title: "Kuota Harian Terpantau",
          detail: "Cek slot tanggal kosong secara langsung",
        },
        {
          title: "Kemasan Rapi & Aman",
          detail: "Sambal dan kuah terpisah anti tumpah",
        },
        {
          title: "Satuan hingga Katering",
          detail: "Siap untuk makan siang atau acara besar",
        },
      ],
    },
    featured: {
      kicker: "Kurasi Dapur",
      title: "Pilihan Menu Favorit",
      subtitle:
        "Hidangan yang paling sering diulang pesan untuk makan siang tim, syukuran, dan santap keluarga.",
      viewAllMenu: "Lihat semua menu",
      orderItem: "Pesan",
      categories: {
        latest: {
          label: "Terbaru",
          description: "Baru ditambahkan ke menu",
        },
        terlaris: {
          label: "Terlaris",
          description: "Paling banyak dipesan pelanggan",
        },
        best_seller: {
          label: "Best Seller",
          description: "Menu andalan favorit dapur",
        },
      },
    },
    whyChoose: {
      kicker: "Standar Dapur Kami",
      title: "Kenapa Pelanggan Memilih Kami",
      subtitle:
        "Bukan sekadar masak cepat, setiap porsi diracik dengan takaran konsisten dan pengantaran terencana.",
      defaultItems: [
        {
          title: "Konfirmasi Cepat",
          desc: "Pesanan pre-order dikonfirmasi tim dapur dalam hitungan jam.",
        },
        {
          title: "Bahan Segar Pilihan",
          desc: "Setiap hidangan dimasak segar pada hari pengantaran.",
        },
        {
          title: "Tepat Waktu & Rapi",
          desc: "Jumlah porsi akurat dengan kemasan aman anti tumpah.",
        },
      ],
    },
    testimonials: {
      kicker: "Bukti Kepuasan Pelanggan",
      title: "Screenshot Ulasan Pelanggan",
      postedLabel: "Diposting",
      viewScreenshot: "Lihat screenshot",
      defaultItems: [
        {
          imageUrl: "/images/testimonial-1.jpg",
          postedAt: "2026-12-08",
        },
        {
          imageUrl: "/images/testimonial-2.jpg",
          postedAt: "2026-12-06",
        },
        {
          imageUrl: "/images/testimonial-3.jpg",
          postedAt: "2026-12-04",
        },
      ],
    },
    howToOrder: {
      kicker: "Alur Pemesanan",
      title: "Cara Mudah Pesan Pre-Order",
      subtitle:
        "Proses pemesanan dirancang ringkas agar jadwal masak dan pengantaranmu langsung tercatat.",
      cta: "Mulai Pesan Sekarang",
      stepPrefix: "Langkah",
      defaultItems: [
        {
          title: "Pilih Hidangan",
          desc: "Tentukan makanan dan jumlah porsi sesuai kebutuhan acaramu.",
        },
        {
          title: "Lengkapi Data Kirim",
          desc: "Isi nama, nomor WhatsApp aktif, dan alamat pengantaran.",
        },
        {
          title: "Tentukan Tanggal",
          desc: "Pilih tanggal kosong di kalender, lalu tunggu konfirmasi admin.",
        },
      ],
    },
    calendar: {
      kicker: "Kalender Dapur",
      title: "Cek Tanggal Tersedia",
      subtitle:
        "Klik salah satu tanggal untuk melihat antrean pesanan yang masuk atau langsung memilih jadwal pengirimanmu.",
      prev: "Sebelumnya",
      next: "Berikutnya",
      months: [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
      ],
      weekdaysShort: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
      legendAvailable: "Tersedia",
      legendBooked: "Ada pesanan",
      legendClosed: "Libur / Tutup",
      todayBadge: "Hari ini",
      emptySlot: "Slot masih tersedia",
      closedSlot: "Dapur tutup",
      ordersQueued: "pesanan masuk",
      orderForDate: "Pesan untuk tanggal ini",
      existingOrders: "Antrean Pesanan",
      closeModal: "Tutup",
    },
    faq: {
      kicker: "Informasi & Ketentuan",
      title: "Pertanyaan yang Sering Diajukan",
      subtitle:
        "Temukan detail waktu pre-order, pengiriman, dan penyesuaian menu sebelum memesan.",
    },
    footer: {
      contactTitle: "Hubungi Dapur",
      exploreTitle: "Jelajahi",
      defaultTagline: "Pre-order masakan segar & katering pilihan",
      home: "Beranda",
      menuToday: "Menu Hari Ini",
      preOrder: "Pesan Pre-Order",
      appGuide: "Panduan Aplikasi",
      terms: "Ketentuan Layanan",
      privacy: "Kebijakan Privasi",
    },
    menu: {
      kicker: "Katalog Hidangan",
      title: "Menu Segar & Siap Antar",
      subtitle:
        "Pilih hidangan yang tersedia hari ini atau jadwalkan pre-order sesuai kebutuhan acara.",
      searchPlaceholder: "Cari lauk, nasi, atau paket...",
      filters: {
        all: "Semua Menu",
        ready: "Siap Antar",
        cheap: "Termurah",
        habis: "Stok Habis",
      },
      itemsCount: "menu",
      swipeHint: "Geser ke samping",
      viewScroll: "Geser",
      viewGrid: "Grid",
      stockLabel: "Stok",
      preOrderLabel: "Pre-order",
      soldOutBadge: "STOK HABIS",
      add: "Tambah",
      badges: {
        terlaris: "Terlaris",
        best_seller: "Favorit",
        terbaru: "Menu Baru",
      },
      tempTotal: "Total Sementara",
      proceedOrder: "Lanjut Pesan →",
      emptyTitle: "Menu tidak ditemukan",
      emptySubtitle: "Coba ubah kata kunci pencarian atau pilih filter lain.",
      carouselFallback: "Promo sajian minggu ini segera hadir",
      defaultSlides: [
        {
          eyebrow: "Paket Ramean & Katering",
          title: "Pesan Bento Ramean Kantor & Nasi Liwet Tampah Lebih Hemat",
        },
        {
          eyebrow: "Dimasak Segar Setiap Pagi",
          title: "Lauk Nusantara & Rice Bowl Hangat Langsung ke Meja Anda",
        },
        {
          eyebrow: "Bento Rapat Kantor",
          title: "Sajian Bento Eksekutif Rapi & Lengkap untuk Acara Perusahaan",
        },
        {
          eyebrow: "Tampah Syukuran & Arisan",
          title: "Nasi Liwet Tampah Komplit untuk Acara Keluarga & Perayaan",
        },
        {
          eyebrow: "Dapur Higienis & Segar",
          title: "Diracik Segar Setiap Pagi dari Bumbu Pilihan Berkualitas",
        },
        {
          eyebrow: "Snack Box & Kudapan Hangat",
          title: "Risoles Smoked Beef, Dimsum & Paket Snack Box Rapat Siap Saji",
        },
        {
          eyebrow: "Kombo Makan Siang Tim",
          title: "Menu Rice Bowl Praktis Lengkap dengan Minuman Dingin Segar",
        },
      ],
    },
    order: {
      title: "Selesaikan pesananmu",
      loggedInPrefix: "Hai",
      loggedInSuffix: "Cek kembali pesanan dan jadwal kirim di bawah ini.",
      guestSubtitle:
        "Kamu belum login. Isi sandi akses dari admin untuk lanjut memesan.",
      selectProducts: "Pilih Hidangan",
      dateLabel: "Tanggal Pengantaran",
      nameLabel: "Nama Pemesan",
      phoneLabel: "Nomor WhatsApp",
      addressLabel: "Alamat Pengantaran",
      noteLabel: "Catatan (level pedas, alat makan, jam kirim)",
      accessPasswordLabel: "Sandi Akses Pesanan",
      submitOrder: "Kirim Pesanan",
      submitting: "Mengirim pesanan...",
    },
    orderSuccess: {
      title: "Pesanan diterima!",
      subtitle:
        "Tim dapur akan menghubungimu lewat WhatsApp untuk konfirmasi tanggal dan detail pengantaran.",
      codeLabel: "Kode Pesananmu",
      nextStepsTitle: "Langkah Selanjutnya",
      steps: [
        "Tunggu pesan WhatsApp dari admin dalam 1×24 jam.",
        "Konfirmasi tanggal, alamat, dan detail porsi pesanan.",
        "Lakukan pembayaran DP atau lunas sesuai instruksi admin.",
      ],
      backHome: "Kembali ke Beranda",
    },
    login: {
      panelKicker: "Dapur Pre-Order & Katering",
      panelTitle: "Hidangan hangat & rapi untuk setiap acara spesialmu",
      panelSubtitle:
        "Login bersifat opsional. Kamu tetap bisa memesan langsung tanpa mendaftar akun — cukup pakai sandi akses dari admin.",
      highlights: [
        {
          title: "Pre-order sesuai tanggal acara",
          desc: "Pesan jauh hari dan kunci kuota dapur sesuai jadwal pengantaranmu.",
        },
        {
          title: "Bisa pesan tanpa membuat akun",
          desc: "Login bersifat opsional. Gunakan sandi akses dari admin bila ingin memesan cepat.",
        },
        {
          title: "Konfirmasi cepat via WhatsApp",
          desc: "Tim dapur langsung menindaklanjuti detail rasa, jam kirim, dan pembayaran.",
        },
      ],
      cardTitle: "Masuk ke Akun",
      cardSubtitle:
        "Login opsional. Kalau ingin langsung memesan, lanjut saja ke formulir pesanan.",
      or: "atau",
      guestTitle: "Pesan tanpa daftar",
      guestDesc: "Langsung isi formulir pemesanan",
      lockNotePrefix: "Untuk pesanan tanpa akun, kamu memerlukan",
      lockNoteBold: "sandi akses",
      lockNoteSuffix: "dari admin via WhatsApp.",
      termsPrefix: "Dengan masuk, kamu setuju dengan",
      termsLink: "ketentuan layanan",
      termsSuffix: "kami.",
      errors: {
        missing_code: "Google tidak mengirim kode otorisasi. Coba lagi.",
        auth_failed: "Gagal masuk. Coba lagi atau hubungi admin.",
        oauth_failed: "Tidak bisa menghubungi Google. Cek koneksi lalu coba lagi.",
      },
    },
    terms: {
      eyebrow: "Ketentuan Layanan",
      title: "Syarat dan Ketentuan",
      subtitle:
        "Dengan melakukan pemesanan, kamu menyetujui rincian layanan di bawah ini agar proses masak dan pengantaran berjalan lancar.",
      noteTitle: "Catatan:",
      noteBody:
        "Ketentuan dapat disesuaikan sewaktu-waktu mengikuti kebijakan operasional dapur. Hubungi admin bila memerlukan penyesuaian khusus untuk acara besar.",
      startOrder: "Mulai Pesan Sekarang",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      subtitle:
        "Halaman yang kamu cari tidak tersedia atau tautannya sudah berubah.",
      openLabel: "Buka",
      backHome: "Kembali ke Beranda",
      quickLinks: [
        { href: "/", label: "Beranda", desc: "Kembali ke halaman utama" },
        {
          href: "/order",
          label: "Pesan Sekarang",
          desc: "Langsung isi form pesanan",
        },
        {
          href: "/#kalender",
          label: "Lihat Kalender",
          desc: "Cek jadwal dapur yang masih kosong",
        },
      ],
    },
    docs: {
      features: "Fitur",
      adminGuide: "Panduan Admin",
      developer: "Developer",
    },
    admin: {
      panelSubtitle: "Dashboard Admin",
      nav: {
        dashboard: "Dasbor",
        orders: "Pesanan",
        products: "Produk",
        schedule: "Jadwal",
        reports: "Laporan",
        users: "Pengguna",
        reminders: "Pengingat",
        settings: "Pengaturan",
        guide: "Panduan Admin",
      },
      collapse: "Perkecil sidebar",
      expand: "Perbesar sidebar",
      signOut: "Keluar",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
    },
  },
} as const;

export type Dictionary = (typeof DICTIONARIES)["en"] | (typeof DICTIONARIES)["id"];

export function getDictionary(locale: Locale): Dictionary {
  return locale === "id" ? DICTIONARIES.id : DICTIONARIES.en;
}
