import { SHOW_DR_TU } from '../config/featureFlags.js';
const doctorsContent = {
  english: {
    metaTitle: 'Doctors | Emis Dental',

    hero: {
      eyebrow: 'DOCTORS PAGE OVERVIEW',

      title: 'Meet The Team Behind Your Care',

      subtitle:
        'Implant treatment and full-mouth rehabilitation often involve more than one stage of care. At Emis Dental, patients are supported by a team of clinicians working together throughout the treatment journey.',

      highlights: [
        'Implant-Focused Team',
        'Collaborative Treatment Planning',
        'International Patient Support',
        'Advanced Implant & Full-Mouth Rehabilitation Care',
      ],

      primaryCTA: 'Send Your X-ray',
      secondaryCTA: 'Discuss Your Situation',
    },

    journeySection: {
      eyebrow: 'TREATMENT JOURNEY',

      title: 'Different Expertise. One Treatment Journey.',

      subtitle:
        'Successful treatment is rarely the work of one person alone. Depending on the case, different members of the team may be involved in diagnosis, surgery, restoration, and follow-up care. Together, we aim to provide a treatment experience that is coordinated, personalized, and focused on long-term outcomes.',
    },

    journeyCards: [
      {
        number: '01',
        title: 'Diagnosis & Planning',
        description:
          'Understanding the condition and creating a treatment roadmap.',
      },
      {
        number: '02',
        title: 'Surgery & Rehabilitation',
        description:
          'Performing treatment based on a carefully planned approach.',
      },
      {
        number: '03',
        title: 'Restoration & Follow-Up',
        description:
          'Supporting function, comfort, and long-term outcomes.',
      },
    ],

    doctorSection: {
    eyebrow: SHOW_DR_TU ? 'OUR DOCTORS' : 'LEAD DENTIST',

    title: SHOW_DR_TU ? 'The Doctors Behind Your Treatment' : 'Meet the Dentist Leading Your Care',

    subtitle:
        (SHOW_DR_TU ? 'Explore the clinical profiles below to learn about each dentist’s background, areas of care and languages spoken.' : 'Get to know Dr. Long, his approach to care and the experience he brings to Emis Dental.'),
    },

    decisionSection: {
    eyebrow: 'TREATMENT DECISIONS',

    title: 'Understanding Your Situation Comes First',

    subtitle:
        'Before deciding on a treatment, it is important to understand your current condition and available options. If you already have an X-ray or CBCT scan, you are welcome to send it to our team for a preliminary review.',

    stepsTitle: 'What Happens Next?',

    steps: [
        {
        number: '01',
        title: 'Send Your X-ray',
        },
        {
        number: '02',
        title: 'Receive A Preliminary Assessment',
        },
        {
        number: '03',
        title: 'Discuss Your Situation',
        },
    ],

    primaryCTA: 'Send Your X-ray',

    secondaryCTA: 'Discuss Your Situation',

    note:
        'Final treatment recommendations require an in-person examination and appropriate diagnostic evaluation.',
    },
  },

  vietnamese: {
    metaTitle: 'Đội Ngũ Bác Sĩ | Emis Dental',

    hero: {
      eyebrow: 'ĐỘI NGŨ BÁC SĨ',

      title: 'Đội Ngũ Đồng Hành Cùng Bạn',

      subtitle:
        'Điều trị Implant và phục hồi toàn hàm thường bao gồm nhiều bước, từ thăm khám, lập kế hoạch đến phẫu thuật và phục hình. Tại Emis Dental, các bác sĩ cùng trao đổi và phối hợp trong từng giai đoạn để giúp bệnh nhân hiểu rõ kế hoạch và yên tâm hơn trong suốt quá trình điều trị.',

      highlights: [
        'Chuyên sâu Implant',
        'Điều trị dựa trên kế hoạch rõ ràng',
        'Hỗ trợ Việt kiều & bệnh nhân quốc tế',
        'Hướng đến khả năng ăn nhai ổn định',
      ],

      primaryCTA: 'Gửi X-ray Của Bạn',
      secondaryCTA: 'Trao Đổi Về Trường Hợp Của Bạn',
    },

    journeySection: {
      eyebrow: 'HÀNH TRÌNH ĐIỀU TRỊ',

      title: 'Mỗi Bác Sĩ Một Thế Mạnh, Cùng Một Mục Tiêu',

      subtitle:
        'Một ca Implant hoặc phục hồi toàn hàm thường không chỉ phụ thuộc vào một thủ thuật riêng lẻ. Tùy từng trường hợp, quá trình điều trị có thể cần sự phối hợp giữa chẩn đoán, phẫu thuật, phục hình và theo dõi xuyên suốt. Mục tiêu chung của đội ngũ Emis Dental là giúp bệnh nhân ăn nhai thoải mái hơn, tự tin hơn và duy trì kết quả ổn định theo thời gian.',
    },

    journeyCards: [
      {
        number: '01',
        title: 'Chẩn Đoán & Lập Kế Hoạch',
        description:
          'Hiểu rõ tình trạng hiện tại và xây dựng hướng điều trị phù hợp.',
      },
      {
        number: '02',
        title: 'Phẫu Thuật & Điều Trị',
        description:
          'Thực hiện điều trị dựa trên kế hoạch đã được chuẩn bị kỹ lưỡng.',
      },
      {
        number: '03',
        title: 'Phục Hình & Theo Dõi',
        description:
          'Hướng đến khả năng ăn nhai ổn định và sự thoải mái trong sinh hoạt hằng ngày.',
      },
    ],


    doctorSection: {
    eyebrow: SHOW_DR_TU ? 'ĐỘI NGŨ BÁC SĨ' : 'BÁC SĨ PHỤ TRÁCH CHUYÊN MÔN',

    title: SHOW_DR_TU ? 'Đội Ngũ Bác Sĩ Đồng Hành Cùng Bạn' : 'Gặp Gỡ Bác Sĩ Phụ Trách Chuyên Môn',

    subtitle:
        (SHOW_DR_TU ? 'Tìm hiểu hồ sơ chuyên môn bên dưới để biết thêm về quá trình đào tạo, lĩnh vực điều trị và ngôn ngữ giao tiếp của từng bác sĩ.' : 'Tìm hiểu về BS.CKI Đỗ Thái Long, phương pháp chăm sóc và kinh nghiệm chuyên môn của bác sĩ tại Emis Dental.'),
    },

    decisionSection: {
    eyebrow: 'HIỂU RÕ TRƯỚC KHI QUYẾT ĐỊNH',

    title: 'Hiểu Rõ Trước Khi Quyết Định',

    subtitle:
        'Không phải mọi trường hợp mất răng đều cần cùng một giải pháp. Vì vậy, điều quan trọng là hiểu rõ tình trạng hiện tại trước khi lựa chọn hướng điều trị phù hợp. Nếu đã có X-ray hoặc CBCT, bạn có thể gửi trước để đội ngũ Emis Dental hỗ trợ đánh giá ban đầu.',

    stepsTitle: 'Những Bước Tiếp Theo',

    steps: [
        {
        number: '01',
        title: 'Gửi X-ray Hoặc CBCT',
        },
        {
        number: '02',
        title: 'Nhận Đánh Giá Ban Đầu',
        },
        {
        number: '03',
        title: 'Trao Đổi Về Trường Hợp Của Bạn',
        },
    ],

    primaryCTA: 'Gửi X-ray Của Bạn',

    secondaryCTA: 'Trao Đổi Về Trường Hợp Của Bạn',

    note:
        'Đánh giá ban đầu giúp chúng tôi hiểu rõ hơn về trường hợp của bạn. Kế hoạch điều trị cuối cùng sẽ được xác định sau khi thăm khám trực tiếp và thực hiện đầy đủ các chẩn đoán cần thiết.',
    },
  },

  french: {
    metaTitle: 'Équipe Médicale | Emis Dental',

    hero: {
      eyebrow: 'ÉQUIPE MÉDICALE',

      title: 'L’Équipe Qui Vous Accompagne',

      subtitle:
        'Le traitement implantaire et la réhabilitation complète nécessitent souvent plusieurs étapes. Chez Emis Dental, les patients sont accompagnés par une équipe de praticiens travaillant ensemble tout au long du parcours de soins.',

      highlights: [
        'Équipe spécialisée en implantologie',
        'Planification collaborative des traitements',
        'Accompagnement des patients internationaux',
        'Réhabilitation implantaire et complète avancée',
      ],

      primaryCTA: 'Envoyer Votre Radiographie',
      secondaryCTA: 'Discuter De Votre Situation',
    },

    journeySection: {
      eyebrow: 'PARCOURS DE SOINS',

      title: 'Des Expertises Différentes. Un Même Parcours De Traitement.',

      subtitle:
        'Un traitement réussi est rarement le résultat du travail d’une seule personne. Selon les besoins du patient, différents membres de l’équipe peuvent intervenir dans le diagnostic, la chirurgie, la restauration et le suivi. Ensemble, nous cherchons à offrir une prise en charge coordonnée, personnalisée et orientée vers des résultats durables.',
    },

    journeyCards: [
      {
        number: '01',
        title: 'Diagnostic & Planification',
        description:
          'Comprendre la situation et établir un plan de traitement adapté.',
      },
      {
        number: '02',
        title: 'Chirurgie & Réhabilitation',
        description:
          'Réaliser le traitement selon une approche soigneusement planifiée.',
      },
      {
        number: '03',
        title: 'Restauration & Suivi',
        description:
          'Soutenir la fonction, le confort et les résultats à long terme.',
      },
    ],
    doctorSection: {
    eyebrow: SHOW_DR_TU ? 'ÉQUIPE MÉDICALE' : 'DENTISTE RESPONSABLE',

    title: SHOW_DR_TU ? 'Les Médecins Qui Vous Accompagnent' : 'Rencontrez Le Dentiste Responsable De Vos Soins',

    subtitle:
      (SHOW_DR_TU ? 'Découvrez les profils cliniques ci-dessous pour connaître le parcours, les domaines de soins et les langues de chaque praticien.' : 'Découvrez le Dr Long, son approche des soins et son expérience chez Emis Dental.'),
    },

    decisionSection: {
    eyebrow: 'AVANT DE PRENDRE UNE DÉCISION',

    title: 'Comprendre Votre Situation Avant Tout',

    subtitle:
    'Avant de choisir un traitement, il est important de comprendre votre situation actuelle et les options disponibles. Si vous disposez déjà d’une radiographie ou d’un CBCT, vous pouvez l’envoyer à notre équipe pour une première évaluation.',

    stepsTitle: 'Les Étapes Suivantes',

    steps: [
    { number: '01', title: 'Envoyer Votre Radiographie' },
    { number: '02', title: 'Recevoir Une Première Évaluation' },
    { number: '03', title: 'Discuter De Votre Situation' },
    ],

    primaryCTA: 'Envoyer Votre Radiographie',

    secondaryCTA: 'Discuter De Votre Situation',

    note:
    'Les recommandations définitives nécessitent un examen clinique et une évaluation diagnostique appropriée.',
    },

  },

  korean: {
    metaTitle: '의료진 소개 | Emis Dental',

    hero: {
      eyebrow: '의료진 소개',

      title: '당신의 치료를 함께하는 팀',

      subtitle:
        '임플란트 치료와 전체 구강 재건은 여러 단계의 치료 과정을 포함하는 경우가 많습니다. Emis Dental에서는 의료진이 함께 협력하여 치료 전 과정에서 환자를 지원합니다.',

      highlights: [
        '임플란트 전문 팀',
        '협진 기반 치료 계획',
        '해외 환자 지원',
        '고난도 임플란트 및 전체 구강 재건',
      ],

      primaryCTA: '엑스레이 보내기',
      secondaryCTA: '상담하기',
    },

    journeySection: {
      eyebrow: '치료 여정',

      title: '다양한 전문성, 하나의 치료 여정',

      subtitle:
        '성공적인 치료는 한 사람의 노력만으로 이루어지지 않습니다. 환자의 상태에 따라 진단, 수술, 보철 치료 및 사후 관리에 여러 의료진이 함께 참여할 수 있습니다. Emis Dental은 협력적인 진료를 통해 체계적이고 개인 맞춤형이며 장기적인 결과를 고려한 치료 경험을 제공합니다.',
    },

    journeyCards: [
      {
        number: '01',
        title: '진단 및 치료 계획',
        description:
          '현재 상태를 정확히 파악하고 치료 방향을 수립합니다.',
      },
      {
        number: '02',
        title: '수술 및 재건 치료',
        description:
          '충분한 계획을 바탕으로 치료를 진행합니다.',
      },
      {
        number: '03',
        title: '보철 및 사후 관리',
        description:
          '기능과 편안함, 그리고 장기적인 결과를 지원합니다.',
      },
    ],
    doctorSection: {
    eyebrow: SHOW_DR_TU ? '의료진 소개' : '진료 책임 치과의사',

    title: SHOW_DR_TU ? '당신의 치료를 함께하는 의료진' : '진료 책임 치과의사를 만나보세요',

    subtitle:
      (SHOW_DR_TU ? '아래 임상 프로필에서 각 치과의사의 교육 배경, 진료 분야와 사용 언어를 알아보세요.' : '도 타이 롱 치과의사의 진료 방식과 Emis Dental에서의 전문 경험을 알아보세요.'),
    },

    decisionSection: {
    eyebrow: '치료 결정 전',

    title: '현재 상태를 이해하는 것이 우선입니다',

    subtitle:
    '치료를 결정하기 전에 현재 상태와 가능한 치료 옵션을 이해하는 것이 중요합니다. 이미 X-ray 또는 CBCT가 있다면 사전 검토를 위해 보내주실 수 있습니다.',

    stepsTitle: '다음 단계',

    steps: [
    { number: '01', title: 'X-ray 보내기' },
    { number: '02', title: '예비 평가 받기' },
    { number: '03', title: '상담 진행하기' },
    ],

    primaryCTA: 'X-ray 보내기',

    secondaryCTA: '상담하기',

    note:
    '최종 치료 계획은 직접 진료 및 적절한 진단 평가 후 결정됩니다.',
    },

  },

  simplified: {
    metaTitle: '医生团队 | Emis Dental',

    hero: {
      eyebrow: '医生团队',

      title: '陪伴您治疗旅程的团队',

      subtitle:
        '种植牙和全口重建治疗通常包含多个阶段。在 Emis Dental，患者将获得多位医生共同协作的支持，贯穿整个治疗过程。',

      highlights: [
        '种植牙专业团队',
        '协作式治疗规划',
        '国际患者支持',
        '先进种植牙与全口重建治疗',
      ],

      primaryCTA: '发送您的 X 光片',
      secondaryCTA: '咨询您的情况',
    },

    journeySection: {
      eyebrow: '治疗旅程',

      title: '不同专长，同一治疗旅程',

      subtitle:
        '成功的治疗很少依靠单一医生完成。根据患者情况，团队中的不同成员可能参与诊断、手术、修复以及后续随访。我们希望通过协作，为患者提供连贯、个性化且着眼长期效果的治疗体验。',
    },

    journeyCards: [
      {
        number: '01',
        title: '诊断与规划',
        description:
          '了解患者情况并制定治疗路线图。',
      },
      {
        number: '02',
        title: '手术与功能重建',
        description:
          '按照周密规划的方案实施治疗。',
      },
      {
        number: '03',
        title: '修复与随访',
        description:
          '支持功能恢复、舒适度以及长期效果。',
      },
    ],
    /* SIMPLIFIED CHINESE */

    doctorSection: {
    eyebrow: SHOW_DR_TU ? '医生团队' : '专业医疗负责人',

    title: SHOW_DR_TU ? '陪伴您治疗旅程的医生团队' : '认识负责您诊疗的牙医',

    subtitle:
      (SHOW_DR_TU ? '查看下方临床资料，了解每位医生的教育背景、诊疗领域和沟通语言。' : '了解杜泰龙医生的诊疗理念及其在 Emis Dental 的专业经验。'),
    },

    decisionSection: {
    eyebrow: '治疗决策前',

    title: '先了解您的情况',

    subtitle:
    '在决定治疗方案之前，了解当前情况及可选方案非常重要。如果您已经有 X 光片或 CBCT，可以发送给团队进行初步评估。',

    stepsTitle: '接下来会发生什么？',

    steps: [
    { number: '01', title: '发送 X 光片' },
    { number: '02', title: '获得初步评估' },
    { number: '03', title: '讨论您的情况' },
    ],

    primaryCTA: '发送您的 X 光片',

    secondaryCTA: '咨询您的情况',

    note:
    '最终治疗建议需要经过面诊及必要的诊断评估后确定。',
    },

  },

  traditional: {
    metaTitle: '醫師團隊 | Emis Dental',

    hero: {
      eyebrow: '醫師團隊',

      title: '陪伴您治療旅程的團隊',

      subtitle:
        '植牙與全口重建治療通常包含多個階段。在 Emis Dental，患者將由多位醫師共同合作照護，陪伴整個治療過程。',

      highlights: [
        '植牙專業團隊',
        '協作式治療規劃',
        '國際患者支援',
        '進階植牙與全口重建治療',
      ],

      primaryCTA: '傳送您的 X 光片',
      secondaryCTA: '諮詢您的情況',
    },

    journeySection: {
      eyebrow: '治療旅程',

      title: '不同專長，同一段治療旅程',

      subtitle:
        '成功的治療很少由單一醫師獨立完成。根據患者情況，不同團隊成員可能參與診斷、手術、修復以及後續追蹤。透過協作，我們希望提供連貫、個人化且著重長期成果的治療體驗。',
    },

    journeyCards: [
      {
        number: '01',
        title: '診斷與規劃',
        description:
          '了解患者狀況並制定治療方向。',
      },
      {
        number: '02',
        title: '手術與重建治療',
        description:
          '依據完善規劃執行治療。',
      },
      {
        number: '03',
        title: '修復與追蹤',
        description:
          '支持功能、舒適度以及長期成果。',
      },
    ],
    
    /* TRADITIONAL CHINESE */

    doctorSection: {
    eyebrow: SHOW_DR_TU ? '醫師團隊' : '專業醫療負責人',

    title: SHOW_DR_TU ? '陪伴您治療旅程的醫師團隊' : '認識負責您診療的牙醫',

    subtitle:
      (SHOW_DR_TU ? '查看下方臨床資料，了解每位醫師的教育背景、診療領域和溝通語言。' : '了解杜泰龍醫師的診療理念及其在 Emis Dental 的專業經驗。'),
    },

    decisionSection: {
    eyebrow: '治療決策前',

    title: '先了解您的情況',

    subtitle:
    '在決定治療方案之前，了解目前狀況及可行選項非常重要。如果您已有 X 光片或 CBCT，可先提供給團隊進行初步評估。',

    stepsTitle: '接下來的步驟',

    steps: [
    { number: '01', title: '傳送 X 光片' },
    { number: '02', title: '獲得初步評估' },
    { number: '03', title: '討論您的情況' },
    ],

    primaryCTA: '傳送您的 X 光片',

    secondaryCTA: '諮詢您的情況',

    note:
    '最終治療建議仍需經過現場檢查及必要診斷評估後確認。',
    },

  },
};

export default doctorsContent;
