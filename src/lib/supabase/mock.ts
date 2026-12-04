import { toDateString } from "@/lib/calendar";

type Row = Record<string, unknown>;

interface MockDb {
  products: Row[];
  orders: Row[];
  schedule: Row[];
  site_settings: Row[];
  faqs: Row[];
  social_links: Row[];
  homepage_pins: Row[];
  carousel_images: Row[];
  notifications: Row[];
  profiles: Row[];
  order_rate_limit: Row[];
  password_attempts: Row[];
  order_status_logs: Row[];
  order_payment_logs: Row[];
  role_change_logs: Row[];
  capacity_alerts: Row[];
  settings_audit_logs: Row[];
}

function addDays(base: Date, days: number): string {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return toDateString(d);
}

function createInitialDb(): MockDb {
  const now = new Date();
  const nowIso = now.toISOString();

  const p1 = "11111111-1111-4111-8111-111111111101";
  const p2 = "11111111-1111-4111-8111-111111111102";
  const p3 = "11111111-1111-4111-8111-111111111103";
  const p4 = "11111111-1111-4111-8111-111111111104";
  const p5 = "11111111-1111-4111-8111-111111111105";
  const p6 = "11111111-1111-4111-8111-111111111106";
  const p7 = "11111111-1111-4111-8111-111111111107";
  const p8 = "11111111-1111-4111-8111-111111111108";
  const p9 = "11111111-1111-4111-8111-111111111109";
  const p10 = "11111111-1111-4111-8111-111111111110";

  return {
    products: [
      {
        id: p1,
        name: "Ayam Bakar Sambal Matah Bowl",
        description:
          "Nasi hangat dengan ayam panggang bumbu rempah, sambal matah kecombrang segar, urap sayur, dan telur pindang.",
        price: 38000,
        image_url: "/images/ayam-sambal-matah.jpg",
        is_available: true,
        ready_stock: 14,
        daily_capacity: 40,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p2,
        name: "Rendang Sapi Nusantara Box",
        description:
          "Daging sapi has dalam dimasak perlahan 6 jam bersama santan kental dan rempah Minang, lengkap dengan daun singkong dan sambal ijo.",
        price: 68000,
        image_url: "/images/beef-rendang.jpg",
        is_available: true,
        ready_stock: 8,
        daily_capacity: 25,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p3,
        name: "Salmon Mentai Rice Baked",
        description:
          "Fillet salmon panggang di atas nasi mentega gurih berlapis saus mentai torch lembut, nori renyah, dan tobiko.",
        price: 62000,
        image_url: "/images/salmon-mentai.jpg",
        is_available: true,
        ready_stock: 10,
        daily_capacity: 30,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p4,
        name: "Mie Chili Oil Ayam Jamur",
        description:
          "Mie keriting kenyal berbalut minyak cabai bawang buatan sendiri, ayam cincang kecap, pangsit rebus, dan sawi hijau segar.",
        price: 34000,
        image_url: "/images/mie-chili-oil.jpg",
        is_available: true,
        ready_stock: 18,
        daily_capacity: 45,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p5,
        name: "Paket Bento Ramean Kantor (10 Box)",
        description:
          "Paket hemat rapat dan acara kantor berisi 10 kotak menu pilihan lengkap dengan lauk utama, tumisan sayur, dan sambal terpisah.",
        price: 360000,
        image_url: "/images/promo-catering.jpg",
        is_available: true,
        ready_stock: 3,
        daily_capacity: 8,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p6,
        name: "Bebek Goreng Sambal Ijo",
        description:
          "Bebek ungkep empuk digoreng renyah keemasan dengan serundeng lengkuas, lalapan segar, dan sambal cabai hijau teri.",
        price: 48000,
        image_url: null,
        is_available: true,
        ready_stock: 9,
        daily_capacity: 25,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p7,
        name: "Nasi Liwet Komplit Tampah (5 Porsi)",
        description:
          "Nasi liwet teri medan gurih dalam tampah saji lengkap dengan ayam suwir kemangi, cumi asin pete, tempe orek, dan kerupuk.",
        price: 245000,
        image_url: null,
        is_available: true,
        ready_stock: 2,
        daily_capacity: 10,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p8,
        name: "Pasta Creamy Truffle Chicken",
        description:
          "Fettuccine saus krim jamur truffle dengan potongan dada ayam panggang herb, keju parmesan parut, dan roti bawang.",
        price: 54000,
        image_url: null,
        is_available: true,
        ready_stock: 7,
        daily_capacity: 20,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p9,
        name: "Sate Taichan Lontong (10 Tusuk)",
        description:
          "Dada ayam bakar gurih jeruk nipis dengan kaldu jamur, disajikan hangat bersama lontong lembut dan sambal rawit pedas.",
        price: 39000,
        image_url: null,
        is_available: true,
        ready_stock: 12,
        daily_capacity: 35,
        min_order_qty: 1,
        created_at: nowIso,
      },
      {
        id: p10,
        name: "Dimsum Ayam Udang Platter (12 Pcs)",
        description:
          "Aneka dimsum kukus padat isi ayam dan udang segar tanpa pengawet, lengkap dengan chili oil gurih dan saus asam manis.",
        price: 58000,
        image_url: null,
        is_available: true,
        ready_stock: 0,
        daily_capacity: 25,
        min_order_qty: 1,
        created_at: nowIso,
      },
    ],
    orders: [
      {
        id: "22222222-2222-4222-8222-222222222201",
        order_code: "YUM-202612-0001",
        user_id: null,
        customer_name: "Nadia Putri",
        customer_phone: "081234567890",
        customer_address: "Jl. Senopati No. 12, Jakarta Selatan",
        order_date: addDays(now, 2),
        items: [
          { productId: p2, name: "Rendang Sapi Nusantara Box", price: 68000, qty: 6 },
          { productId: p1, name: "Ayam Bakar Sambal Matah Bowl", price: 38000, qty: 8 },
        ],
        total: 712000,
        status: "confirmed",
        payment_status: "dp",
        amount_paid: 350000,
        note: "Mohon sambal dikemas terpisah untuk acara rapat siang",
        is_anonymous: true,
        deleted_at: null,
        created_at: nowIso,
      },
      {
        id: "22222222-2222-4222-8222-222222222202",
        order_code: "YUM-202612-0002",
        user_id: null,
        customer_name: "Raka Pratama",
        customer_phone: "081987654321",
        customer_address: "Jl. Kemang Timur No. 5, Jakarta Selatan",
        order_date: addDays(now, 4),
        items: [
          { productId: p3, name: "Salmon Mentai Rice Baked", price: 62000, qty: 5 },
          { productId: p4, name: "Mie Chili Oil Ayam Jamur", price: 34000, qty: 4 },
        ],
        total: 446000,
        status: "pending",
        payment_status: "unpaid",
        amount_paid: 0,
        note: "Tingkat kepedasan sedang",
        is_anonymous: true,
        deleted_at: null,
        created_at: nowIso,
      },
      {
        id: "22222222-2222-4222-8222-222222222203",
        order_code: "YUM-202612-0003",
        user_id: null,
        customer_name: "Siti Rahma",
        customer_phone: "081355566677",
        customer_address: "Jl. Panglima Polim No. 24",
        order_date: addDays(now, -1),
        items: [
          { productId: p1, name: "Ayam Bakar Sambal Matah Bowl", price: 38000, qty: 10 },
          { productId: p4, name: "Mie Chili Oil Ayam Jamur", price: 34000, qty: 6 },
        ],
        total: 584000,
        status: "done",
        payment_status: "paid",
        amount_paid: 584000,
        note: null,
        is_anonymous: true,
        deleted_at: null,
        created_at: nowIso,
      },
      {
        id: "22222222-2222-4222-8222-222222222204",
        order_code: "YUM-202612-0004",
        user_id: null,
        customer_name: "Bagus Santoso",
        customer_phone: "081299988877",
        customer_address: "Gedung Menara Kuningan Lt. 8, Jakarta Selatan",
        order_date: addDays(now, -3),
        items: [
          { productId: p5, name: "Paket Bento Ramean Kantor (10 Box)", price: 360000, qty: 2 },
          { productId: p2, name: "Rendang Sapi Nusantara Box", price: 68000, qty: 5 },
        ],
        total: 1060000,
        status: "done",
        payment_status: "paid",
        amount_paid: 1060000,
        note: "Tiba pukul 11.30 WIB sebelum makan siang",
        is_anonymous: true,
        deleted_at: null,
        created_at: nowIso,
      },
    ],
    schedule: [
      {
        id: "33333333-3333-4333-8333-333333333301",
        date: addDays(now, 7),
        is_available: false,
        note: "Libur operasional dapur mingguan",
      },
    ],
    site_settings: [
      {
        key: "store_info",
        value: {
          name: "Yumm!",
          tagline: "Dapur Pre-Order & Katering Masakan Segar",
          address: "Jl. Kemang Raya No. 18, Jakarta Selatan",
          phone: "0812-3456-7890",
          email: "halo@yumm.id",
          hours: "Senin – Sabtu, 08.00 – 20.00 WIB",
        },
        updated_at: nowIso,
      },
      {
        key: "hero",
        value: {
          tagline: "Hidangan Hangat & Katering Pilihan untuk Setiap Acara",
          subtitle:
            "Dimasak segar sesuai kuota harian dari bahan pilihan terbaik. Pantau jadwal dapur secara transparan dan pesan langsung untuk makan siang, rapat kantor, hingga perayaan keluarga.",
        },
        updated_at: nowIso,
      },
      {
        key: "why_choose",
        value: [
          {
            title: "Dimasak Segar di Hari Kirim",
            desc: "Setiap lauk, nasi, dan sambal diracik serta dimasak pada hari pengiriman agar cita rasa hangat dan tekstur tetap optimal.",
          },
          {
            title: "Kuota Harian Terkontrol",
            desc: "Kapasitas masak tiap menu dibatasi setiap hari supaya takaran bumbu dan tingkat kematangan selalu konsisten.",
          },
          {
            title: "Kemasan Rapi & Food-Grade",
            desc: "Menggunakan wadah tahan panas anti tumpah lengkap dengan pemisahan kuah dan sambal agar tetap higienis hingga meja makan.",
          },
          {
            title: "Porsi Satuan hingga Prasmanan",
            desc: "Fleksibel untuk makan siang harian, lunch box rapat kantor, syukuran keluarga, hingga paket komunal tanpa minimum ribet.",
          },
          {
            title: "Jadwal Transparan Real-Time",
            desc: "Cek langsung tanggal penuh, hari libur dapur, dan sisa kuota tiap hidangan melalui kalender sebelum memesan.",
          },
          {
            title: "Konfirmasi Cepat via WhatsApp",
            desc: "Setelah formulir dikirim, tim dapur langsung menindaklanjuti rincian pengantaran, tingkat kepedasan, dan opsi pembayaran.",
          },
        ],
        updated_at: nowIso,
      },
      {
        key: "how_to_order",
        value: [
          {
            title: "Cek Kalender & Menu",
            desc: "Tinjau tanggal pengiriman yang tersedia di kalender atau jelajahi hidangan siap antar dan pre-order favoritmu.",
          },
          {
            title: "Pilih Porsi & Tanggal",
            desc: "Tentukan jumlah porsi sesuai kebutuhan acaramu; sistem otomatis menampilkan sisa kapasitas harian tiap menu.",
          },
          {
            title: "Lengkapi Alamat & Catatan",
            desc: "Cantumkan jam pengantaran yang diinginkan, tingkat kepedasan, atau permintaan khusus seperti alergi bahan.",
          },
          {
            title: "Konfirmasi & Siap Diantar",
            desc: "Simpan kode pesananmu dan tunggu konfirmasi WhatsApp dari admin untuk proses masak serta pengantaran tepat waktu.",
          },
        ],
        updated_at: nowIso,
      },
      {
        key: "whatsapp",
        value: {
          url: "https://wa.me/6281234567890",
          floatingEnabled: true,
        },
        updated_at: nowIso,
      },
      {
        key: "footer",
        value: {
          tagline:
            "Dapur pre-order hidangan nusantara & modern siap saji untuk makan harian, rapat kantor, hingga acara keluarga.",
          copyright: "",
        },
        updated_at: nowIso,
      },
      {
        key: "homepage_config",
        value: {
          latestCount: 3,
          terlarisCount: 3,
          bestSellerCount: 3,
        },
        updated_at: nowIso,
      },
      {
        key: "order_access",
        value: {
          passwordHash: "",
          updatedAt: null,
          updatedBy: null,
        },
        updated_at: nowIso,
      },
    ],
    faqs: [
      {
        id: "44444444-4444-4444-8444-444444444401",
        question: "Minimal pesan berapa hari sebelum acara atau pengiriman?",
        answer:
          "Untuk pesanan pre-order satuan maupun boks kantor disarankan minimal H-1 hingga H-2 agar kuota dapur masih aman. Untuk kebutuhan mendadak hari ini, cek menu bertanda Siap Antar di halaman Menu.",
        sort_order: 1,
        is_active: true,
        created_at: nowIso,
      },
      {
        id: "44444444-4444-4444-8444-444444444402",
        question: "Apakah bisa pesan untuk rapat kantor atau acara besar sekaligus?",
        answer:
          "Tentu bisa! Kami melayani pemesanan paket bento kantor, nasi liwet tampah, hingga kombinasi lauk satuan dalam jumlah puluhan porsi selama kapasitas tanggal yang dipilih masih mencukupi.",
        sort_order: 2,
        is_active: true,
        created_at: nowIso,
      },
      {
        id: "44444444-4444-4444-8444-444444444403",
        question: "Apakah bisa request tingkat kepedasan atau sambal terpisah?",
        answer:
          "Bisa. Semua sambal pada menu rice box kami kemas terpisah secara default. Kamu juga bisa menulis permintaan tidak pedas, ekstra sambal, atau alergi bahan tertentu pada kolom Catatan.",
        sort_order: 3,
        is_active: true,
        created_at: nowIso,
      },
      {
        id: "44444444-4444-4444-8444-444444444404",
        question: "Bagaimana sistem pemesanan tanpa membuat akun?",
        answer:
          "Kamu tetap bisa memesan langsung tanpa registrasi. Cukup pilih tanggal dan menu di halaman Pesan, lalu masukkan sandi akses pemesanan yang dibagikan admin melalui WhatsApp.",
        sort_order: 4,
        is_active: true,
        created_at: nowIso,
      },
      {
        id: "44444444-4444-4444-8444-444444444405",
        question: "Bagaimana ketentuan pembayaran DP dan pelunasan?",
        answer:
          "Setelah pesanan masuk, admin mengirimkan rincian tagihan melalui WhatsApp. Pesanan di atas 10 porsi cukup DP 50% di awal dan pelunasan sebelum pengantaran dimulai.",
        sort_order: 5,
        is_active: true,
        created_at: nowIso,
      },
      {
        id: "44444444-4444-4444-8444-444444444406",
        question: "Area mana saja yang dijangkau pengantaran dapur Yumm!?",
        answer:
          "Saat ini pengantaran mencakup area Jakarta Selatan, Pusat, Barat, Timur, dan sebagian Depok/Tangerang Selatan via kurir instan atau kurir khusus katering untuk pesanan boks besar.",
        sort_order: 6,
        is_active: true,
        created_at: nowIso,
      },
    ],
    social_links: [
      {
        id: "55555555-5555-4555-8555-555555555501",
        platform: "instagram",
        url: "https://instagram.com",
        sort_order: 1,
        is_active: true,
        created_at: nowIso,
      },
      {
        id: "55555555-5555-4555-8555-555555555502",
        platform: "tiktok",
        url: "https://tiktok.com",
        sort_order: 2,
        is_active: true,
        created_at: nowIso,
      },
      {
        id: "55555555-5555-4555-8555-555555555503",
        platform: "whatsapp",
        url: "https://wa.me/6281234567890",
        sort_order: 3,
        is_active: true,
        created_at: nowIso,
      },
    ],
    homepage_pins: [
      { id: "66666666-6666-4666-8666-666666666601", category: "latest", product_id: p3, sort_order: 1, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666602", category: "latest", product_id: p8, sort_order: 2, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666603", category: "latest", product_id: p5, sort_order: 3, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666604", category: "best_seller", product_id: p1, sort_order: 1, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666605", category: "best_seller", product_id: p2, sort_order: 2, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666606", category: "best_seller", product_id: p4, sort_order: 3, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666607", category: "terlaris", product_id: p1, sort_order: 1, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666608", category: "terlaris", product_id: p3, sort_order: 2, created_at: nowIso },
      { id: "66666666-6666-4666-8666-666666666609", category: "terlaris", product_id: p6, sort_order: 3, created_at: nowIso },
    ],
    carousel_images: [
      {
        id: "77777777-7777-4777-8777-777777777701",
        image_url: "/images/promo-catering.jpg",
        sort_order: 1,
        created_at: nowIso,
      },
      {
        id: "77777777-7777-4777-8777-777777777702",
        image_url: "/images/hero-spread.jpg",
        sort_order: 2,
        created_at: nowIso,
      },
    ],
    notifications: [],
    profiles: [],
    order_rate_limit: [],
    password_attempts: [],
    order_status_logs: [],
    order_payment_logs: [],
    role_change_logs: [],
    capacity_alerts: [],
    settings_audit_logs: [],
  };
}

const globalForMock = globalThis as unknown as { __yummMockDb?: MockDb };

function getDb(): MockDb {
  if (!globalForMock.__yummMockDb) {
    globalForMock.__yummMockDb = createInitialDb();
  }
  return globalForMock.__yummMockDb;
}

type FilterFn = (row: Row) => boolean;

function likeToRegex(pattern: string): RegExp {
  const escaped = pattern
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\\%/g, "__PCT__")
    .replace(/\\_/g, "__USC__")
    .replace(/%/g, ".*")
    .replace(/_/g, ".")
    .replace(/__PCT__/g, "%")
    .replace(/__USC__/g, "_");
  return new RegExp(`^${escaped}$`, "i");
}

function getTableRows(db: MockDb, table: string): Row[] {
  if (table === "public_orders") {
    return db.orders
      .filter((o) => o.deleted_at == null)
      .map((o) => ({
        id: o.id,
        order_date: o.order_date,
        customer_name: o.customer_name,
        status: o.status,
      }));
  }
  const key = table as keyof MockDb;
  return db[key] ?? [];
}

function projectRow(row: Row, columns?: string): Row {
  if (!columns || columns.trim() === "*") return { ...row };
  const cols = columns.split(",").map((c) => c.trim()).filter(Boolean);
  const out: Row = {};
  for (const col of cols) {
    out[col] = row[col];
  }
  return out;
}

class MockQueryBuilder implements PromiseLike<{ data: unknown; error: null; count?: number | null }> {
  private db: MockDb;
  private table: string;
  private op: "select" | "insert" | "update" | "upsert" | "delete" = "select";
  private selectCols = "*";
  private selectHead = false;
  private selectCount = false;
  private payload: Row | Row[] | null = null;
  private upsertConflict = "id";
  private filters: FilterFn[] = [];
  private orders: { col: string; ascending: boolean }[] = [];
  private limitVal: number | null = null;
  private rangeVal: [number, number] | null = null;
  private singleMode: "none" | "single" | "maybeSingle" = "none";

  constructor(db: MockDb, table: string) {
    this.db = db;
    this.table = table;
  }

  select(columns = "*", options?: { count?: "exact" | "planned" | "estimated"; head?: boolean }) {
    if (this.op === "select") {
      this.selectCols = columns;
    } else {
      this.selectCols = columns;
    }
    if (options?.count) this.selectCount = true;
    if (options?.head) this.selectHead = true;
    return this;
  }

  insert(values: Row | Row[]) {
    this.op = "insert";
    this.payload = values;
    return this;
  }

  update(values: Row) {
    this.op = "update";
    this.payload = values;
    return this;
  }

  upsert(values: Row | Row[], options?: { onConflict?: string }) {
    this.op = "upsert";
    this.payload = values;
    if (options?.onConflict) this.upsertConflict = options.onConflict;
    return this;
  }

  delete() {
    this.op = "delete";
    return this;
  }

  eq(col: string, val: unknown) {
    this.filters.push((r) => r[col] === val);
    return this;
  }

  neq(col: string, val: unknown) {
    this.filters.push((r) => r[col] !== val);
    return this;
  }

  in(col: string, vals: unknown[]) {
    const set = new Set(vals);
    this.filters.push((r) => set.has(r[col]));
    return this;
  }

  is(col: string, val: unknown) {
    if (val === null) {
      this.filters.push((r) => r[col] === null || r[col] === undefined);
    } else {
      this.filters.push((r) => r[col] === val);
    }
    return this;
  }

  not(col: string, op: string, val: unknown) {
    if (op === "is" && val === null) {
      this.filters.push((r) => r[col] !== null && r[col] !== undefined);
    } else if (op === "eq") {
      this.filters.push((r) => r[col] !== val);
    }
    return this;
  }

  gte(col: string, val: unknown) {
    this.filters.push((r) => r[col] != null && String(r[col]) >= String(val));
    return this;
  }

  lte(col: string, val: unknown) {
    this.filters.push((r) => r[col] != null && String(r[col]) <= String(val));
    return this;
  }

  gt(col: string, val: unknown) {
    this.filters.push((r) => {
      if (typeof r[col] === "number" && typeof val === "number") return (r[col] as number) > val;
      return r[col] != null && String(r[col]) > String(val);
    });
    return this;
  }

  lt(col: string, val: unknown) {
    this.filters.push((r) => {
      if (typeof r[col] === "number" && typeof val === "number") return (r[col] as number) < val;
      return r[col] != null && String(r[col]) < String(val);
    });
    return this;
  }

  ilike(col: string, pattern: string) {
    const regex = likeToRegex(pattern);
    this.filters.push((r) => typeof r[col] === "string" && regex.test(r[col] as string));
    return this;
  }

  or(clause: string) {
    const parts = clause.split(",").map((p) => p.trim()).filter(Boolean);
    this.filters.push((r) =>
      parts.some((part) => {
        const idx1 = part.indexOf(".");
        const idx2 = part.indexOf(".", idx1 + 1);
        if (idx1 === -1 || idx2 === -1) return false;
        const col = part.slice(0, idx1);
        const op = part.slice(idx1 + 1, idx2);
        const val = part.slice(idx2 + 1);
        if (op === "ilike") {
          return typeof r[col] === "string" && likeToRegex(val).test(r[col] as string);
        }
        if (op === "eq") return String(r[col]) === val;
        return false;
      })
    );
    return this;
  }

  order(col: string, options?: { ascending?: boolean }) {
    this.orders.push({ col, ascending: options?.ascending ?? true });
    return this;
  }

  limit(n: number) {
    this.limitVal = n;
    return this;
  }

  range(from: number, to: number) {
    this.rangeVal = [from, to];
    return this;
  }

  single() {
    this.singleMode = "single";
    return this;
  }

  maybeSingle() {
    this.singleMode = "maybeSingle";
    return this;
  }

  private execute(): { data: unknown; error: null; count?: number | null } {
    const tableKey = this.table as keyof MockDb;
    const nowIso = new Date().toISOString();

    if (this.op === "insert") {
      const target = this.db[tableKey];
      const rowsToInsert = Array.isArray(this.payload) ? this.payload : [this.payload!];
      const inserted: Row[] = [];
      for (const item of rowsToInsert) {
        const newRow: Row = {
          id: item.id ?? crypto.randomUUID(),
          created_at: item.created_at ?? nowIso,
          ...item,
        };
        if (this.table === "orders" && !newRow.order_code) {
          const ym = nowIso.slice(0, 7).replace("-", "");
          const seq = String(this.db.orders.length + 1).padStart(4, "0");
          newRow.order_code = `YUM-${ym}-${seq}`;
          newRow.payment_status = newRow.payment_status ?? "unpaid";
          newRow.amount_paid = newRow.amount_paid ?? 0;
          newRow.deleted_at = newRow.deleted_at ?? null;
        }
        target.push(newRow);
        inserted.push(projectRow(newRow, this.selectCols));
      }
      if (this.singleMode !== "none") {
        return { data: inserted[0] ?? null, error: null };
      }
      return { data: inserted, error: null };
    }

    if (this.op === "upsert") {
      const target = this.db[tableKey];
      const rows = Array.isArray(this.payload) ? this.payload : [this.payload!];
      const conflictKeys = this.upsertConflict.split(",").map((k) => k.trim());
      const out: Row[] = [];
      for (const item of rows) {
        const idx = target.findIndex((existing) =>
          conflictKeys.every((k) => existing[k] === item[k])
        );
        if (idx >= 0) {
          target[idx] = { ...target[idx], ...item, updated_at: nowIso };
          out.push(projectRow(target[idx], this.selectCols));
        } else {
          const newRow: Row = {
            id: item.id ?? crypto.randomUUID(),
            created_at: item.created_at ?? nowIso,
            ...item,
          };
          target.push(newRow);
          out.push(projectRow(newRow, this.selectCols));
        }
      }
      return { data: this.singleMode !== "none" ? out[0] ?? null : out, error: null };
    }

    if (this.op === "update") {
      const target = this.db[tableKey];
      const updated: Row[] = [];
      for (let i = 0; i < target.length; i++) {
        if (this.filters.every((fn) => fn(target[i]))) {
          target[i] = { ...target[i], ...(this.payload as Row) };
          updated.push(projectRow(target[i], this.selectCols));
        }
      }
      return { data: this.singleMode !== "none" ? updated[0] ?? null : updated, error: null };
    }

    if (this.op === "delete") {
      const target = this.db[tableKey];
      const kept: Row[] = [];
      const deleted: Row[] = [];
      for (const row of target) {
        if (this.filters.every((fn) => fn(row))) {
          deleted.push(row);
        } else {
          kept.push(row);
        }
      }
      this.db[tableKey] = kept as never;
      return { data: deleted, error: null };
    }

    // SELECT
    let rows = getTableRows(this.db, this.table).filter((r) =>
      this.filters.every((fn) => fn(r))
    );

    const totalCount = rows.length;

    if (this.orders.length > 0) {
      rows = [...rows].sort((a, b) => {
        for (const ord of this.orders) {
          const av = a[ord.col];
          const bv = b[ord.col];
          if (av === bv) continue;
          if (av == null) return 1;
          if (bv == null) return -1;
          const cmp = av < bv ? -1 : 1;
          return ord.ascending ? cmp : -cmp;
        }
        return 0;
      });
    }

    if (this.rangeVal) {
      rows = rows.slice(this.rangeVal[0], this.rangeVal[1] + 1);
    } else if (this.limitVal !== null) {
      rows = rows.slice(0, this.limitVal);
    }

    if (this.selectHead) {
      return { data: null, error: null, count: this.selectCount ? totalCount : null };
    }

    const projected = rows.map((r) => projectRow(r, this.selectCols));

    if (this.singleMode === "single" || this.singleMode === "maybeSingle") {
      return {
        data: projected[0] ?? null,
        error: null,
        count: this.selectCount ? totalCount : undefined,
      };
    }

    return {
      data: projected,
      error: null,
      count: this.selectCount ? totalCount : undefined,
    };
  }

  then<TResult1 = { data: unknown; error: null; count?: number | null }, TResult2 = never>(
    onfulfilled?: ((value: { data: unknown; error: null; count?: number | null }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): PromiseLike<TResult1 | TResult2> {
    try {
      const result = this.execute();
      return Promise.resolve(result).then(onfulfilled, onrejected);
    } catch (err) {
      return Promise.reject(err).then(onfulfilled, onrejected);
    }
  }
}

function handleRpc(db: MockDb, fn: string, args: Record<string, unknown> = {}) {
  const activeOrders = db.orders.filter((o) => o.deleted_at == null && o.status !== "cancelled");

  switch (fn) {
    case "get_product_capacity_for_date": {
      const orderDate = String(args.p_order_date ?? "");
      const usedByProduct = new Map<string, number>();
      for (const ord of activeOrders) {
        if (ord.order_date !== orderDate) continue;
        const items = Array.isArray(ord.items) ? ord.items : [];
        for (const item of items as { productId?: string; qty?: number }[]) {
          if (!item.productId) continue;
          usedByProduct.set(
            item.productId,
            (usedByProduct.get(item.productId) ?? 0) + Number(item.qty ?? 0)
          );
        }
      }
      const rows = db.products.map((p) => {
        const cap = Number(p.daily_capacity ?? 0);
        const used = usedByProduct.get(String(p.id)) ?? 0;
        return {
          product_id: p.id,
          daily_capacity: cap,
          used_qty: used,
          remaining: Math.max(cap - used, 0),
        };
      });
      return { data: rows, error: null };
    }

    case "get_product_total_sales": {
      const totals = new Map<string, number>();
      for (const ord of activeOrders) {
        if (ord.status !== "confirmed" && ord.status !== "done") continue;
        const items = Array.isArray(ord.items) ? ord.items : [];
        for (const item of items as { productId?: string; qty?: number }[]) {
          if (!item.productId) continue;
          totals.set(item.productId, (totals.get(item.productId) ?? 0) + Number(item.qty ?? 0));
        }
      }
      const rows = Array.from(totals.entries()).map(([product_id, total_sold]) => ({
        product_id,
        total_sold,
      }));
      return { data: rows, error: null };
    }

    case "get_top_selling_products": {
      const limit = Number(args.p_limit ?? 10);
      const totals = new Map<string, number>();
      for (const ord of activeOrders) {
        const items = Array.isArray(ord.items) ? ord.items : [];
        for (const item of items as { productId?: string; qty?: number }[]) {
          if (!item.productId) continue;
          totals.set(item.productId, (totals.get(item.productId) ?? 0) + Number(item.qty ?? 0));
        }
      }
      const rows = Array.from(totals.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([product_id, total_qty]) => ({ product_id, total_qty }));
      return { data: rows, error: null };
    }

    case "get_capacity_utilization":
    case "get_monthly_revenue":
    case "get_top_products":
    case "get_top_customers":
    case "get_order_timeline":
    case "get_order_payment_timeline":
    case "list_users_with_profile":
    case "list_role_change_logs": {
      return { data: [], error: null };
    }

    case "count_role_change_logs": {
      return { data: 0, error: null };
    }

    case "check_and_create_capacity_alert": {
      return { data: { alert: false }, error: null };
    }

    default:
      return { data: null, error: null };
  }
}

export function createMockSupabaseClient() {
  const db = getDb();

  return {
    from(table: string) {
      return new MockQueryBuilder(db, table);
    },
    rpc(fn: string, args?: Record<string, unknown>) {
      return Promise.resolve(handleRpc(db, fn, args));
    },
    auth: {
      async getUser() {
        return { data: { user: null }, error: null };
      },
      async signInWithOAuth() {
        return {
          data: { url: "/login?error=oauth_failed" },
          error: { message: "OAuth tidak dikonfigurasi di mode lokal." },
        };
      },
      async exchangeCodeForSession() {
        return {
          data: { session: null, user: null },
          error: { message: "OAuth tidak dikonfigurasi." },
        };
      },
      async signOut() {
        return { error: null };
      },
      admin: {
        async listUsers() {
          return { data: { users: [] }, error: null };
        },
      },
    },
    storage: {
      from() {
        return {
          async upload(path: string) {
            return { data: { path }, error: null };
          },
          getPublicUrl(path: string) {
            return { data: { publicUrl: path } };
          },
          async remove() {
            return { data: [], error: null };
          },
        };
      },
    },
  };
}
