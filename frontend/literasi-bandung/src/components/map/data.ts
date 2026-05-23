export type LiteracyPlace = {
    id: number;
    slug: string;
    name: string;
    category: string;
    image: string;
    address: string;
    hours?: string;
    lat: number;
    lng: number;
    description: string;
};

export const literacyPlaces: LiteracyPlace[] = [
    {
        id: 1,
        slug: "salman-reading-corner",
        name: "Salman Reading Corner",
        category: "Perpustakaan",
        image: "/images/places/salman-reading-corner.jpg",
        address: "Jl. Ganesha No.7, Bandung",
        hours: "08.00 – 17.00",
        lat: -6.89043,
        lng: 107.61052,
        description:
            "Salman Reading Corner merupakan ruang literasi yang menyediakan koleksi bacaan umum dan keislaman."
    },

    {
        id: 2,
        slug: "konyv-ai-and-sons",
        name: "Könyv / AI & Sons",
        category: "Toko Buku",
        image: "/images/places/konyv-ai-and-sons.jpg",
        address: "Jl. Aceh No. 71, Pasir Kaliki, Bandung",
        hours: "08.00 – 22.00",
        lat: -6.9,
        lng: 107.618333,
        description:
            "Toko buku independen dengan konsep kafe yang nyaman serta koleksi bacaan kurasi."
    },

    {
        id: 3,
        slug: "nimna-bookcafe",
        name: "Nimna Bookcafe",
        category: "Book Cafe",
        image: "/images/places/nimna-bookcafe.jpg",
        address: "Bandung",
        hours: "09.00 – 21.00",
        lat: -6.895,
        lng: 107.62,
        description:
            "Kafe buku dengan suasana santai yang menggabungkan budaya membaca dan menikmati kopi."
    },

    {
        id: 4,
        slug: "kineruku",
        name: "Kineruku",
        category: "Ruang Literasi & Seni",
        image: "/images/places/kineruku.jpg",
        address: "Bandung",
        hours: "10.00 – 18.00",
        lat: -6.892,
        lng: 107.622,
        description:
            "Ruang membaca dan berkesenian yang menghadirkan buku, musik, dan diskusi kreatif."
    },

    {
        id: 5,
        slug: "temu-roti",
        name: "Temu Roti",
        category: "Book Cafe",
        image: "/images/places/temu-roti.jpg",
        address: "Bandung",
        hours: "07.00 – 20.00",
        lat: -6.888,
        lng: 107.625,
        description:
            "Bakery dan kafe dengan sudut baca yang nyaman untuk bersantai."
    },

    {
        id: 6,
        slug: "rumah-baca-cibeunying",
        name: "Rumah Baca Cibeunying",
        category: "Taman Bacaan",
        image: "/images/places/rumah-baca-cibeunying.jpg",
        address: "Bandung Utara",
        hours: "08.00 – 16.00",
        lat: -6.87,
        lng: 107.63,
        description:
            "Perpustakaan komunitas yang berfokus pada kegiatan literasi masyarakat."
    },

    {
        id: 7,
        slug: "the-room-19",
        name: "The Room 19",
        category: "Ruang Diskusi",
        image: "/images/places/the-room-19.jpg",
        address: "Bandung",
        hours: "09.00 – 21.00",
        lat: -6.896,
        lng: 107.615,
        description:
            "Ruang diskusi dan membaca yang dirancang khusus untuk pelajar dan komunitas."
    },

    {
        id: 8,
        slug: "rubama",
        name: "RUBAMA",
        category: "Taman Bacaan Masyarakat",
        image: "/images/places/rubama.jpg",
        address: "Bandung",
        hours: "08.00 – 17.00",
        lat: -6.885,
        lng: 107.62,
        description:
            "Rumah Baca Masyarakat yang menyediakan berbagai koleksi bacaan untuk umum."
    },

    {
        id: 9,
        slug: "pustakalana",
        name: "Pustakalana",
        category: "Perpustakaan Anak",
        image: "/images/places/pustakalana.jpg",
        address: "Bandung",
        hours: "09.00 – 18.00",
        lat: -6.91,
        lng: 107.635,
        description:
            "Perpustakaan anak dengan koleksi buku berkualitas dan kegiatan edukatif."
    },

    {
        id: 10,
        slug: "rumah-baca-taman-sekar",
        name: "Rumah Baca Taman Sekar",
        category: "Taman Bacaan",
        image: "/images/places/rumah-baca-taman-sekar.jpg",
        address: "Bandung",
        hours: "08.00 – 16.00",
        lat: -6.915,
        lng: 107.64,
        description:
            "Perpustakaan komunitas dengan lingkungan taman yang asri."
    },

    {
        id: 11,
        slug: "embun-taman-bacaan",
        name: "Embun Taman Bacaan",
        category: "Taman Bacaan",
        image: "/images/places/embun-taman-bacaan.jpg",
        address: "Bandung",
        hours: "08.00 – 17.00",
        lat: -6.92,
        lng: 107.625,
        description:
            "Taman bacaan dengan koleksi buku fiksi dan non-fiksi."
    },

    {
        id: 12,
        slug: "taman-bacaan-hendra",
        name: "Taman Bacaan Hendra",
        category: "Taman Bacaan",
        image: "/images/places/taman-bacaan-hendra.jpg",
        address: "Bandung",
        hours: "08.00 – 17.00",
        lat: -6.925,
        lng: 107.63,
        description:
            "Taman bacaan komunitas dengan kegiatan literasi rutin."
    },

    {
        id: 13,
        slug: "pitimoss-fun-library",
        name: "Pitimoss Fun Library",
        category: "Perpustakaan Anak",
        image: "/images/places/pitimoss-fun-library.jpg",
        address: "Bandung",
        hours: "09.00 – 18.00",
        lat: -6.89,
        lng: 107.638,
        description:
            "Perpustakaan anak dengan konsep bermain sambil belajar."
    },

    {
        id: 14,
        slug: "toko-buku-pelagia",
        name: "Toko Buku Pelagia",
        category: "Toko Buku",
        image: "/images/places/toko-buku-pelagia.jpg",
        address: "Bandung",
        hours: "09.00 – 21.00",
        lat: -6.905,
        lng: 107.608,
        description:
            "Toko buku independen dengan koleksi bacaan langka dan kurasi."
    },

    {
        id: 15,
        slug: "kedai-jante",
        name: "Kedai Jante - Toko Buku Bandung",
        category: "Book Cafe",
        image: "/images/places/kedai-jante.jpg",
        address: "Bandung",
        hours: "10.00 – 22.00",
        lat: -6.93,
        lng: 107.635,
        description:
            "Kedai kopi yang menyediakan berbagai koleksi buku dan ruang diskusi."
    },

    {
        id: 16,
        slug: "indeks",
        name: "Indeks",
        category: "Ruang Akademik",
        image: "/images/places/indeks.jpg",
        address: "Bandung",
        hours: "09.00 – 17.00",
        lat: -6.912,
        lng: 107.628,
        description:
            "Ruang diskusi dan perpustakaan untuk karya-karya akademik."
    },

    {
        id: 17,
        slug: "tbm-minda-smart",
        name: "TBM Minda Smart",
        category: "Taman Bacaan Masyarakat",
        image: "/images/places/tbm-minda-smart.jpg",
        address: "Bandung",
        hours: "08.00 – 17.00",
        lat: -6.918,
        lng: 107.632,
        description:
            "Taman Bacaan Masyarakat dengan program literasi digital."
    },

    {
        id: 18,
        slug: "dr-long-book",
        name: "Dr. Long Book",
        category: "Perpustakaan Khusus",
        image: "/images/places/dr-long-book.jpg",
        address: "Bandung",
        hours: "09.00 – 17.00",
        lat: -6.935,
        lng: 107.62,
        description:
            "Perpustakaan dengan koleksi buku kesehatan dan kedokteran."
    },

    {
        id: 19,
        slug: "perpustakaan-bunga-di-tembok",
        name: "Perpustakaan Bunga di Tembok",
        category: "Perpustakaan Seni",
        image: "/images/places/perpustakaan-bunga-di-tembok.jpg",
        address: "Bandung",
        hours: "10.00 – 18.00",
        lat: -6.94,
        lng: 107.645,
        description:
            "Perpustakaan seni dengan desain interior yang artistik."
    },

    {
        id: 20,
        slug: "taman-baca-masyarakat",
        name: "Taman Baca Masyarakat",
        category: "Taman Bacaan",
        image: "/images/places/taman-baca-masyarakat.jpg",
        address: "Bandung",
        hours: "08.00 – 16.00",
        lat: -6.945,
        lng: 107.58,
        description:
            "Taman bacaan yang dikelola oleh dan untuk masyarakat."
    }
];


