/**
 * Objek untuk menyimpan semua teks terjemahan aplikasi.
 * Mudah untuk ditambahkan bahasa baru atau teks baru di satu tempat.
 */
export const translations = {
    ZH: {
        home: '首页',
        about: '关于我们',
        services: '服务',
        contact: '联系我们',
        section1: '第一部分',
        section2: '第二部分',
        section3: '第三部分',
        section4: '第四部分',
        section5: '第五部分',
        section6: '第六部分',
        footerRights: '版权所有',
        placeholderText: '我爱中文',
        profile_p1: 'Hendles Builders 成立于2024年，是 Pro Eligible Investment Limited 的成员，作为一家印度尼西亚的矿业投资机构。Pro Eligible Investment Limited 是一家总部位于香港的资产管理和项目投资公司，其全球投资遍及能源、矿产以及在中国、南美和东南亚的综合商品贸易。我们的核心团队在基金管理和商品营销方面拥有超过25年的经验。',
        section3_title: '我们的服务',
        modal_tanker_title: '航运与物流',
        modal_tanker_desc: '关于我们航运与物流服务的详细说明。',
        modal_calculator_title: '金融与贸易',
        modal_calculator_desc: '关于我们金融与商品贸易服务的详细说明。',
        modal_pen_title: '合同与文件',
        modal_pen_desc: '关于我们法律合同与文件服务的详细说明。',
        profile_p2: '我们的投资者和合作伙伴包括众多知名实体，例如世界最大的纺织品和铝制造商魏桥创业集团；世界领先的综合能源和商品贸易公司之一的摩科瑞；以及中国最大的机械租赁公司远东宏信。',
        profile_p3: '我们在全球能源和矿产市场的广泛网络和丰富经验，使我们能够很好地利用这些机会，为可持续增长做出贡献。',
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