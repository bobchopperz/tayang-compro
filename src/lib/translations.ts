/**
 * Objek untuk menyimpan semua teks terjemahan aplikasi.
 * Mudah untuk ditambahkan bahasa baru atau teks baru di satu tempat.
 */
export const translations = {
    ID: {
        home: 'Beranda',
        about: 'Tentang',
        services: 'Layanan',
        contact: 'Kontak',
        section1: 'Bagian 1',
        section2: 'Bagian 2',
        section3: 'Bagian 3',
        section4: 'Bagian 4',
        section5: 'Bagian 5',
        section6: 'Bagian 6',
        footerRights: 'Hak Cipta Dilindungi Undang-Undang.',
        placeholderText: 'aku cinta bahasa indonesia',
        profile_p1: 'Didirikan pada tahun 2024, Hendles Builders adalah lembaga investasi pertambangan di Indonesia sebagai anggota dari Pro Eligible Investment Limited, sebuah perusahaan manajemen aset dan investasi proyek yang berbasis di Hong Kong, dengan investasi global di bidang energi, mineral, dan perdagangan komoditas terintegrasi di seluruh China, Amerika Selatan, dan Asia Tenggara. Tim inti kami memiliki lebih dari 25 tahun pengalaman dalam manajemen dana dan pemasaran komoditas.',
        section3_title: 'Layanan Kami',
        modal_tanker_title: 'Pengiriman & Logistik',
        modal_tanker_desc: 'Deskripsi detail mengenai layanan pengiriman dan logistik kami.',
        modal_calculator_title: 'Keuangan & Perdagangan',
        modal_calculator_desc: 'Deskripsi detail mengenai layanan keuangan dan perdagangan komoditas.',
        modal_pen_title: 'Kontrak & Dokumentasi',
        modal_pen_desc: 'Deskripsi detail mengenai layanan kontrak dan dokumentasi legal.',
        profile_p2: 'Investor dan mitra kami termasuk entitas terkemuka seperti Weiqiao Pioneering, produsen tekstil dan aluminium terbesar di dunia; Mercuria, salah satu perusahaan perdagangan energi dan komoditas terintegrasi terkemuka di dunia; Far East Horizon, perusahaan penyewaan mesin terbesar di China.',
        profile_p3: 'Jaringan dan pengalaman kami yang luas di pasar energi dan mineral global menempatkan kami pada posisi yang baik untuk memanfaatkan peluang-peluang ini dan berkontribusi pada pertumbuhan yang berkelanjutan.',
    },
    EN: {
        home: 'Home',
        about: 'About',
        services: 'Services',
        contact: 'Contact',
        section1: 'Section 1',
        section2: 'Section 2',
        section3: 'Section 3',
        section4: 'Section 4',
        section5: 'Section 5',
        section6: 'Section 6',
        footerRights: 'All Rights Reserved.',
        placeholderText: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.',
        profile_p1: 'Established in 2024, Hendles Builders is a indonesia mine investment institution as member of Pro Eligible Investment Limited is a Hong Kong-based asset management and project investments, with global investments in energy, minerals, and integrated commodities trading across China, South America and Southeast Asia. Our core teams have more than 25 years of experience in fund management and commodity marketing.',
        section3_title: 'Our Services',
        modal_tanker_title: 'Shipping & Logistics',
        modal_tanker_desc: 'Detailed description of our shipping and logistics services.',
        modal_calculator_title: 'Finance & Trading',
        modal_calculator_desc: 'Detailed description of our finance and commodity trading services.',
        modal_pen_title: 'Contract & Documentation',
        modal_pen_desc: 'Detailed description of our legal contract and documentation services.',
        profile_p2: 'Our investors and partners include prominent entities such as Weiqiao Pioneering , the largest textile and aluminum manufacturer in the world; Mercuria, one of the leading integrated energy and commodity trading companies in the world; Far East Horizon, the biggest machinery leasing company in China.',
        profile_p3: 'Our extensive network and experience in the global energy and minerals market make us well-positioned to capitalize on these opportunities and contribute to sustainable growth.',
    }
};

// Mengekspor tipe untuk type-safety, memastikan kita hanya bisa menggunakan 'ID' atau 'EN'.
export type Language = keyof typeof translations;