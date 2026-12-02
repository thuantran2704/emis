import { SHOW_DR_TU } from '../config/featureFlags.js';
const internationalPatientsContent = {
  english: {
    metaTitle: 'International Patient Dental Treatment in Vietnam | Emis Dental',
    metaDescription: 'Plan dental treatment in Vietnam from abroad. Emis Dental guides international patients, expats, and overseas Vietnamese through every step of the process.',
    
    // Hero
    heroTitle: 'Dental Treatment for International Patients in Vietnam',
    heroSubtitle: 'Planning dental care in Vietnam from abroad comes with many questions. Whether you\'re an expat, overseas Vietnamese, or international patient seeking care, understanding the process, timeline, and support available helps you plan with confidence.',
    heroPrimaryCTA: 'Send Your X-ray',
    heroSecondaryCTA: 'Discuss Your Situation',
    heroImageAlt: 'International patient consultation with dental team',

    // Section labels & linked copy
    labelWhoWeServe: 'Who We Serve',
    labelPreparation: 'Preparation',
    labelOurProcess: 'Our Process',
    labelSupport: 'Support',
    labelOngoingCare: 'Ongoing Care',
    labelStories: 'Stories',
    whoForPara: {
      pre: 'Whether you\'re living abroad, an expat in Vietnam, or an overseas Vietnamese planning a visit, Emis Dental provides personalized support for dental care. Learn more about ',
      link1: 'our clinic and approach',
      mid: ', or meet our ',
      link2: 'experienced dental team',
      post: '.',
    },
    communicationSubtext: 'Our team is experienced in supporting international patients and can coordinate treatment planning, logistics, and follow-up care.',
    journeysLink: {
      pre: 'See how Emis Dental has helped patients from around the world. Emis Dental offers a wide range of ',
      link: 'dental treatment services',
      post: ' to meet diverse needs.',
    },
    
    // Who is this for
    whoForTitle: 'Who Is This Page For?',
    audiences: [
      { icon: '🌍', label: 'International Patients' },
      { icon: '✈️', label: 'Overseas Vietnamese' },
      { icon: '🏢', label: 'Expatriates Living in Vietnam' },
      { icon: '🔍', label: 'Exploring Dental Care Abroad' },
      { icon: '📅', label: 'Treatment During Vietnam Visit' },
    ],
    
    // Before you travel
    beforeTravelTitle: 'Plan Your Dental Treatment Before Traveling',
    beforeTravelText: 'If you already have X-rays, CBCT scans, or dental records from your previous dentist, these can be shared in advance for an initial review. Remote consultation helps you:',
    beforeTravelBullets: [
      'Explore possible treatment options',
      'Discuss timing considerations',
      'Understand what to expect',
      'Plan your trip more effectively',
    ],
    beforeTravelImageAlt: 'Preparation checklist and records review',
    
    // Process timeline
    processTitle: 'What Does The Process Typically Look Like?',
    processSteps: [
      { number: '1', title: 'Send Records', description: 'Share your X-rays and dental information' },
      { number: '2', title: 'Preliminary Review', description: 'Initial assessment of your situation' },
      { number: '3', title: 'Online Discussion', description: 'Discuss options and next steps' },
      { number: '4', title: 'Travel Planning', description: 'Coordinate your visit and schedule' },
      { number: '5', title: 'Treatment', description: 'Receive care during your stay' },
      { number: '6', title: 'Follow-Up', description: 'Ongoing support after you return home' },
    ],
    
    // Communication & coordination
    communicationTitle: 'Communication & Coordination',
    communicationIntro: 'Good communication is an important part of planning treatment abroad.',
    communicationHeading: 'Stay Connected',
    communicationItems: [
      'Email',
      'WhatsApp, Zalo',
      'Phone or Video Consultation',
    ],
    travelSupportHeading: 'Travel Support',
    travelSupportItems: [
      'Airport Pickup',
      'Accommodation',
      'Appointment Scheduling',
      'Local Information',
    ],
    
    // After you return home
    afterTitle: 'After You Return Home',
    afterIntro: 'Communication and support may continue after you return home. This includes:',
    afterCards: [
      { title: 'Recovery Updates', icon: '📊' },
      { title: 'Progress Monitoring', icon: '✓' },
      { title: 'Ongoing Guidance', icon: '💡' },
      { title: 'Questions During Recovery', icon: '❓' },
    ],
    
    // Patient journeys
    journeysTitle: 'Real Patient Journeys',
    journeysIntro: 'Explore real treatment experiences from overseas Vietnamese and international patients at Emis Dental.',
    journeysCTA: 'Read a Patient Story',
    patientStories: [
      {
        name: 'Patient Story 1',
        location: 'Overseas Vietnamese',
        treatment: 'Full Rehabilitation',
        description: 'Restored smile and confidence with comprehensive care',
        imageAlt: (SHOW_DR_TU ? 'Patient care experience' : 'Emis Dental reception team'),
      },
      {
        name: 'Patient Story 2',
        location: 'From Overseas',
        treatment: 'Teeth Whitening',
        description: 'Completed a teeth whitening treatment while living abroad',
        imageAlt: 'Patient journey testimonial',
      },
      {
        name: 'Patient Story 3',
        location: 'International Patient',
        treatment: 'Treatment Planning',
        description: 'Planned and completed treatment during visit to Vietnam',
        imageAlt: 'International patient support',
      },
    ],
    
    // CTA footer
    ctaTitle: 'Planning Treatment In Vietnam?',
    ctaText: 'If you would like to discuss your case or review existing records, the team can help you explore possible next steps.',
    ctaPrimaryCTA: 'Send Your X-ray',
    ctaSecondaryCTA: 'Discuss Your Situation',
    ctaNote: 'Final treatment recommendations require an in-person examination and appropriate diagnostic evaluation.',
  },

  vietnamese: {
    metaTitle: 'Điều Trị Nha Khoa cho Bệnh Nhân Quốc Tế tại Việt Nam | Emis Dental',
    metaDescription: 'Lên kế hoạch điều trị nha khoa tại Việt Nam từ nước ngoài. Emis Dental hỗ trợ Việt kiều, người nước ngoài và bệnh nhân quốc tế từng bước trong quy trình.',
    // Hero
    heroTitle: 'Điều Trị Nha Khoa cho Bệnh Nhân Quốc Tế tại Việt Nam',
    heroSubtitle: 'Lập kế hoạch điều trị nha khoa tại Việt Nam từ nước ngoài có thể dẫn đến nhiều thắc mắc. Dù bạn là Việt kiều, người nước ngoài hay bệnh nhân quốc tế, hiểu rõ quy trình, timeline và hỗ trợ sẵn có sẽ giúp bạn lên kế hoạch tự tin hơn.',
    heroPrimaryCTA: 'Gửi X-ray Của Bạn',
    heroSecondaryCTA: 'Trao Đổi Về Trường Hợp Của Bạn',
    heroImageAlt: 'Bệnh nhân quốc tế trao đổi với đội ngũ nha khoa',

    // Section labels & linked copy
    labelWhoWeServe: 'Đối Tượng Phục Vụ',
    labelPreparation: 'Chuẩn Bị',
    labelOurProcess: 'Quy Trình',
    labelSupport: 'Hỗ Trợ',
    labelOngoingCare: 'Chăm Sóc Liên Tục',
    labelStories: 'Câu Chuyện',
    whoForPara: {
      pre: 'Dù bạn đang sống ở nước ngoài, là người nước ngoài tại Việt Nam hay Việt kiều đang lên kế hoạch về thăm, Emis Dental cung cấp hỗ trợ cá nhân hóa cho việc chăm sóc nha khoa. Tìm hiểu thêm về ',
      link1: 'phòng khám và phương pháp của chúng tôi',
      mid: ', hoặc gặp gỡ ',
      link2: 'đội ngũ nha khoa giàu kinh nghiệm',
      post: ' của chúng tôi.',
    },
    communicationSubtext: 'Đội ngũ của chúng tôi giàu kinh nghiệm hỗ trợ bệnh nhân quốc tế và có thể phối hợp lập kế hoạch điều trị, hậu cần và chăm sóc theo dõi.',
    journeysLink: {
      pre: 'Xem cách Emis Dental đã giúp đỡ bệnh nhân từ khắp nơi trên thế giới. Emis Dental cung cấp nhiều ',
      link: 'dịch vụ điều trị nha khoa',
      post: ' để đáp ứng nhu cầu đa dạng.',
    },
    
    // Who is this for
    whoForTitle: 'Trang Này Dành Cho Ai?',
    audiences: [
      { icon: '🌍', label: 'Bệnh Nhân Quốc Tế' },
      { icon: '✈️', label: 'Việt Kiều' },
      { icon: '🏢', label: 'Người Nước Ngoài Ở Việt Nam' },
      { icon: '🔍', label: 'Tìm Hiểu Nha Khoa Ở Nước Ngoài' },
      { icon: '📅', label: 'Kết Hợp Điều Trị Trong Chuyến Về Nước' },
    ],
    
    // Before you travel
    beforeTravelTitle: 'Lên Kế Hoạch Điều Trị Trước Khi Đến',
    beforeTravelText: 'Nếu đã có X-ray, CBCT hoặc hồ sơ nha khoa từ nha sĩ trước đó, bạn có thể gửi trước để đội ngũ Emis Dental đánh giá tình trạng. Tư vấn từ xa giúp bạn:',
    beforeTravelBullets: [
      'Tìm hiểu các hướng điều trị phù hợp',
      'Trao đổi về thời gian dự kiến',
      'Biết trước những bước tiếp theo',
      'Lên kế hoạch cho chuyến đi hiệu quả hơn',
    ],
    beforeTravelImageAlt: 'Danh sách chuẩn bị và đánh giá hồ sơ',
    
    // Process timeline
    processTitle: 'Quy Trình Thường Diễn Ra Thế Nào?',
    processSteps: [
      { number: '1', title: 'Gửi Hồ Sơ', description: 'Chia sẻ X-ray và thông tin nha khoa' },
      { number: '2', title: 'Đánh Giá Sơ Bộ', description: 'Đánh giá ban đầu tình trạng của bạn' },
      { number: '3', title: 'Trao Đổi Trực Tuyến', description: 'Thảo luận về các lựa chọn và bước tiếp theo' },
      { number: '4', title: 'Lên Kế Hoạch Chuyến Đi', description: 'Phối hợp chuyến thăm và lịch hẹn' },
      { number: '5', title: 'Điều Trị', description: 'Nhận chăm sóc trong thời gian lưu trú' },
      { number: '6', title: 'Theo Dõi', description: 'Hỗ trợ liên tục sau khi trở về' },
    ],
    
    // Communication & coordination
    communicationTitle: 'Trao Đổi & Hỗ Trợ',
    communicationIntro: 'Bạn có thể trao đổi với đội ngũ Emis Dental trước, trong và sau điều trị.',
    communicationHeading: 'Giữ Liên Lạc',
    communicationItems: [
      'Email',
      'WhatsApp, Zalo',
      'Điện thoại hoặc tư vấn trực tuyến',
    ],
    travelSupportHeading: 'Hỗ Trợ Du Lịch',
    travelSupportItems: [
      'Đưa đón sân bay',
      'Khách sạn & lưu trú',
      'Sắp xếp lịch hẹn',
      'Thông tin địa phương',
    ],
    
    // After you return home
    afterTitle: 'Sau Khi Trở Về',
    afterIntro: 'Việc trao đổi và hỗ trợ vẫn có thể tiếp tục sau khi bạn trở về. Bao gồm:',
    afterCards: [
      { title: 'Cập Nhật Tình Trạng', icon: '📊' },
      { title: 'Theo Dõi Tiến Triển', icon: '✓' },
      { title: 'Đề Xuất & Hướng Dẫn', icon: '💡' },
      { title: 'Giải Đáp Thắc Mắc', icon: '❓' },
    ],
    
    // Patient journeys
    journeysTitle: 'Hành Trình Điều Trị Thực Tế',
    journeysIntro: 'Khám phá những trải nghiệm điều trị thực tế của Việt kiều và bệnh nhân quốc tế tại Emis Dental.',
    journeysCTA: 'Đọc Câu Chuyện Bệnh Nhân',
    patientStories: [
      {
        name: 'Câu Chuyện Bệnh Nhân 1',
        location: 'Việt Kiều',
        treatment: 'Phục Hồi Toàn Hàm',
        description: 'Khôi phục nụ cười và tự tin thông qua chăm sóc toàn diện',
        imageAlt: (SHOW_DR_TU ? 'Trải nghiệm chăm sóc bệnh nhân' : 'Đội ngũ lễ tân Emis Dental'),
      },
      {
        name: 'Câu Chuyện Bệnh Nhân 2',
        location: 'Từ Nước Ngoài',
        treatment: 'Tẩy Trắng Răng',
        description: 'Hoàn thành điều trị tẩy trắng răng khi sống ở nước ngoài',
        imageAlt: 'Hành trình bệnh nhân được chứng thực',
      },
      {
        name: 'Câu Chuyện Bệnh Nhân 3',
        location: 'Bệnh Nhân Quốc Tế',
        treatment: 'Lập Kế Hoạch Điều Trị',
        description: 'Lập kế hoạch và hoàn thành điều trị trong chuyến về Việt Nam',
        imageAlt: 'Hỗ trợ bệnh nhân quốc tế',
      },
    ],
    
    // CTA footer
    ctaTitle: 'Đang Lên Kế Hoạch Điều Trị Tại Việt Nam?',
    ctaText: 'Nếu bạn muốn trao đổi hoặc gửi hồ sơ nha khoa, đội ngũ Emis Dental sẵn sàng giúp bạn tìm hiểu những bước tiếp theo.',
    ctaPrimaryCTA: 'Gửi X-ray Của Bạn',
    ctaSecondaryCTA: 'Trao Đổi Về Trường Hợp Của Bạn',
    ctaNote: 'Kế hoạch điều trị cuối cùng cần được xác định sau khi thăm khám trực tiếp và thực hiện đầy đủ các chẩn đoán cần thiết.',
  },

  french: {
    metaTitle: 'Traitement Dentaire pour Patients Internationaux au Vietnam | Emis Dental',
    metaDescription: 'Planifiez un traitement dentaire au Vietnam depuis l\'étranger. Emis Dental guide les patients internationaux, expatriés et Vietnamiens d\'outre-mer à chaque étape du processus.',
    
    // Hero
    heroTitle: 'Traitement Dentaire pour Patients Internationaux au Vietnam',
    heroSubtitle: 'Planifier des soins dentaires au Vietnam depuis l\'étranger soulève de nombreuses questions. Que vous soyez expatrié, Vietnamien de l\'étranger ou patient international en quête de soins, comprendre le processus, le calendrier et le soutien disponibles vous aide à planifier en toute confiance.',
    heroPrimaryCTA: 'Envoyer Votre Radiographie',
    heroSecondaryCTA: 'Discuter de Votre Situation',
    heroImageAlt: 'Consultation d\'un patient international avec l\'équipe dentaire',

    // Section labels & linked copy
    labelWhoWeServe: 'Qui Nous Servons',
    labelPreparation: 'Préparation',
    labelOurProcess: 'Notre Processus',
    labelSupport: 'Soutien',
    labelOngoingCare: 'Soins Continus',
    labelStories: 'Témoignages',
    whoForPara: {
      pre: 'Que vous viviez à l\'étranger, que vous soyez expatrié au Vietnam ou Vietnamien de l\'étranger planifiant une visite, Emis Dental offre un soutien personnalisé pour les soins dentaires. Apprenez-en plus sur ',
      link1: 'notre clinique et notre approche',
      mid: ', ou rencontrez notre ',
      link2: 'équipe dentaire expérimentée',
      post: '.',
    },
    communicationSubtext: 'Notre équipe est expérimentée dans le soutien aux patients internationaux et peut coordonner la planification du traitement, la logistique et les soins de suivi.',
    journeysLink: {
      pre: 'Découvrez comment Emis Dental a aidé des patients du monde entier. Emis Dental propose une large gamme de ',
      link: 'services de traitement dentaire',
      post: ' pour répondre à des besoins divers.',
    },
    
    // Who is this for
    whoForTitle: 'Pour Qui Cette Page Est-Elle ?',
    audiences: [
      { icon: '🌍', label: 'Patients Internationaux' },
      { icon: '✈️', label: 'Vietnamiens de l\'Étranger' },
      { icon: '🏢', label: 'Expatriés Vivant au Vietnam' },
      { icon: '🔍', label: 'Explorant les Soins Dentaires à l\'Étranger' },
      { icon: '📅', label: 'Traitement Pendant la Visite au Vietnam' },
    ],
    
    // Before you travel
    beforeTravelTitle: 'Planifiez Votre Traitement Dentaire Avant de Voyager',
    beforeTravelText: 'Si vous avez déjà des radiographies, des scans CBCT ou des dossiers dentaires de votre précédent dentiste, vous pouvez les partager à l\'avance pour un examen initial. La consultation à distance vous aide à :',
    beforeTravelBullets: [
      'Explorer les options de traitement possibles',
      'Discuter des considérations de calendrier',
      'Comprendre à quoi vous attendre',
      'Planifier votre voyage plus efficacement',
    ],
    beforeTravelImageAlt: 'Liste de préparation et examen des dossiers',
    
    // Process timeline
    processTitle: 'À Quoi Ressemble Généralement le Processus ?',
    processSteps: [
      { number: '1', title: 'Envoyer les Dossiers', description: 'Partagez vos radiographies et informations dentaires' },
      { number: '2', title: 'Examen Préliminaire', description: 'Évaluation initiale de votre situation' },
      { number: '3', title: 'Discussion en Ligne', description: 'Discutez des options et des prochaines étapes' },
      { number: '4', title: 'Planification du Voyage', description: 'Coordonnez votre visite et votre calendrier' },
      { number: '5', title: 'Traitement', description: 'Recevez des soins pendant votre séjour' },
      { number: '6', title: 'Suivi', description: 'Soutien continu après votre retour à la maison' },
    ],
    
    // Communication & coordination
    communicationTitle: 'Communication et Coordination',
    communicationIntro: 'Une bonne communication est une partie importante de la planification d\'un traitement à l\'étranger.',
    communicationHeading: 'Restez Connecté',
    communicationItems: [
      'Email',
      'WhatsApp, Zalo',
      'Téléphone ou Consultation Vidéo',
    ],
    travelSupportHeading: 'Soutien aux Voyages',
    travelSupportItems: [
      'Prise en Charge à l\'Aéroport',
      'Hébergement',
      'Planification des Rendez-vous',
      'Informations Locales',
    ],
    
    // After you return home
    afterTitle: 'Après Votre Retour à la Maison',
    afterIntro: 'La communication et le soutien peuvent continuer après votre retour à la maison. Cela inclut :',
    afterCards: [
      { title: 'Mises à Jour de Récupération', icon: '📊' },
      { title: 'Suivi des Progrès', icon: '✓' },
      { title: 'Orientation Continue', icon: '💡' },
      { title: 'Questions Pendant la Récupération', icon: '❓' },
    ],
    
    // Patient journeys
    journeysTitle: 'Véritables Parcours de Patients',
    journeysIntro: 'Explorez les véritables expériences de traitement de patients vietnamiens de l\'étranger et de patients internationaux chez Emis Dental.',
    journeysCTA: 'Lire un Témoignage de Patient',
    patientStories: [
      {
        name: 'Récit de Patient 1',
        location: 'Vietnamien de l\'Étranger',
        treatment: 'Réhabilitation Complète',
        description: 'Sourire et confiance restaurés grâce à des soins complets',
        imageAlt: (SHOW_DR_TU ? 'Expérience de soins du patient' : 'Équipe d’accueil d’Emis Dental'),
      },
      {
        name: 'Récit de Patient 2',
        location: 'De l\'Étranger',
        treatment: 'Blanchiment Dentaire',
        description: 'Blanchiment dentaire réalisé avec succès tout en vivant à l\'étranger',
        imageAlt: 'Témoignage du parcours du patient',
      },
      {
        name: 'Récit de Patient 3',
        location: 'Patient International',
        treatment: 'Planification du Traitement',
        description: 'Traitement planifié et complété pendant la visite au Vietnam',
        imageAlt: 'Soutien aux patients internationaux',
      },
    ],
    
    // CTA footer
    ctaTitle: 'Vous Planifiez un Traitement au Vietnam ?',
    ctaText: 'Si vous souhaitez discuter de votre cas ou examiner des dossiers existants, l\'équipe peut vous aider à explorer les prochaines étapes possibles.',
    ctaPrimaryCTA: 'Envoyer Votre Radiographie',
    ctaSecondaryCTA: 'Discuter de Votre Situation',
    ctaNote: 'Les recommandations de traitement final nécessitent un examen en personne et une évaluation diagnostique appropriée.',
  },

  simplified: {
    metaTitle: '越南国际患者牙科治疗 | Emis Dental',
    metaDescription: '从国外计划在越南进行牙科治疗。Emis Dental引导国际患者、驻越海外人士和越南华侨完成整个过程的每一步。',
    
    // Hero
    heroTitle: '越南国际患者牙科治疗',
    heroSubtitle: '从国外计划在越南进行牙科护理会涉及许多问题。无论您是驻越外交官、海外越南人还是寻求护理的国际患者，了解流程、时间表和可用的支持将帮助您有信心地进行规划。',
    heroPrimaryCTA: '发送您的X光片',
    heroSecondaryCTA: '讨论您的情况',
    heroImageAlt: '国际患者与牙科团队的咨询',

    // Section labels & linked copy
    labelWhoWeServe: '服务对象',
    labelPreparation: '准备',
    labelOurProcess: '我们的流程',
    labelSupport: '支持',
    labelOngoingCare: '持续护理',
    labelStories: '故事',
    whoForPara: {
      pre: '无论您是居住在国外、在越南的外籍人士，还是计划回国探访的海外越南人，Emis Dental都为牙科护理提供个性化支持。进一步了解',
      link1: '我们的诊所和方法',
      mid: '，或认识我们',
      link2: '经验丰富的牙科团队',
      post: '。',
    },
    communicationSubtext: '我们的团队在支持国际患者方面经验丰富，可以协调治疗计划、后勤和后续护理。',
    journeysLink: {
      pre: '了解Emis Dental如何帮助来自世界各地的患者。Emis Dental提供广泛的',
      link: '牙科治疗服务',
      post: '以满足多样化需求。',
    },
    
    // Who is this for
    whoForTitle: '这个页面适合谁？',
    audiences: [
      { icon: '🌍', label: '国际患者' },
      { icon: '✈️', label: '海外越南人' },
      { icon: '🏢', label: '在越南生活的外籍人士' },
      { icon: '🔍', label: '探索国外牙科护理' },
      { icon: '📅', label: '越南访问期间的治疗' },
    ],
    
    // Before you travel
    beforeTravelTitle: '旅行前计划您的牙科治疗',
    beforeTravelText: '如果您已经有来自前任牙医的X光片、CBCT扫描或牙科病历，可以提前分享以进行初步审查。远程咨询可以帮助您：',
    beforeTravelBullets: [
      '探索可能的治疗方案',
      '讨论时间安排考虑',
      '了解需要期待的内容',
      '更有效地规划您的旅行',
    ],
    beforeTravelImageAlt: '准备清单和病历审查',
    
    // Process timeline
    processTitle: '流程通常是什么样的？',
    processSteps: [
      { number: '1', title: '发送病历', description: '分享您的X光片和牙科信息' },
      { number: '2', title: '初步审查', description: '对您的情况进行初步评估' },
      { number: '3', title: '在线讨论', description: '讨论选项和下一步' },
      { number: '4', title: '旅行规划', description: '协调您的访问和日程' },
      { number: '5', title: '治疗', description: '在您停留期间获得护理' },
      { number: '6', title: '复诊', description: '您回家后的持续支持' },
    ],
    
    // Communication & coordination
    communicationTitle: '沟通与协调',
    communicationIntro: '良好的沟通是规划国外治疗的重要部分。',
    communicationHeading: '保持联系',
    communicationItems: [
      '电子邮件',
      'WhatsApp、Zalo',
      '电话或视频咨询',
    ],
    travelSupportHeading: '旅行支持',
    travelSupportItems: [
      '机场接送',
      '住宿',
      '预约安排',
      '本地信息',
    ],
    
    // After you return home
    afterTitle: '您回家后',
    afterIntro: '您回家后，沟通和支持可能会继续。这包括：',
    afterCards: [
      { title: '恢复更新', icon: '📊' },
      { title: '进度监测', icon: '✓' },
      { title: '持续指导', icon: '💡' },
      { title: '恢复期间的问题', icon: '❓' },
    ],
    
    // Patient journeys
    journeysTitle: '真实患者故事',
    journeysIntro: '探索来自海外越南人和Emis Dental国际患者的真实治疗经验。',
    journeysCTA: '阅读患者故事',
    patientStories: [
      {
        name: '患者故事1',
        location: '海外越南人',
        treatment: '完全修复',
        description: '通过综合护理恢复笑容和自信',
        imageAlt: (SHOW_DR_TU ? '患者护理经验' : 'Emis Dental 接待团队'),
      },
      {
        name: '患者故事2',
        location: '来自海外',
        treatment: '牙齿美白',
        description: '在国外生活时完成牙齿美白治疗',
        imageAlt: '患者路程见证',
      },
      {
        name: '患者故事3',
        location: '国际患者',
        treatment: '治疗规划',
        description: '在越南访问期间计划和完成治疗',
        imageAlt: '国际患者支持',
      },
    ],
    
    // CTA footer
    ctaTitle: '在越南计划治疗？',
    ctaText: '如果您想讨论您的情况或审查现有记录，团队可以帮助您探索可能的下一步。',
    ctaPrimaryCTA: '发送您的X光片',
    ctaSecondaryCTA: '讨论您的情况',
    ctaNote: '最终治疗建议需要亲自检查和适当的诊断评估。',
  },

  traditional: {
    metaTitle: '越南國際患者牙科治療 | Emis Dental',
    metaDescription: '從國外計畫在越南進行牙科治療。Emis Dental引導國際患者、駐越海外人士和越南華僑完成整個過程的每一步。',
    
    // Hero
    heroTitle: '越南國際患者牙科治療',
    heroSubtitle: '從國外計畫在越南進行牙科護理會涉及許多問題。無論您是駐越外交官、海外越南人還是尋求護理的國際患者，了解流程、時間表和可用的支持將幫助您有信心地進行規劃。',
    heroPrimaryCTA: '發送您的X光片',
    heroSecondaryCTA: '討論您的情況',
    heroImageAlt: '國際患者與牙科團隊的諮詢',

    // Section labels & linked copy
    labelWhoWeServe: '服務對象',
    labelPreparation: '準備',
    labelOurProcess: '我們的流程',
    labelSupport: '支持',
    labelOngoingCare: '持續護理',
    labelStories: '故事',
    whoForPara: {
      pre: '無論您是居住在國外、在越南的外籍人士，還是計畫回國探訪的海外越南人，Emis Dental都為牙科護理提供個人化支持。進一步了解',
      link1: '我們的診所和方法',
      mid: '，或認識我們',
      link2: '經驗豐富的牙科團隊',
      post: '。',
    },
    communicationSubtext: '我們的團隊在支持國際患者方面經驗豐富，可以協調治療計畫、後勤和後續護理。',
    journeysLink: {
      pre: '了解Emis Dental如何幫助來自世界各地的患者。Emis Dental提供廣泛的',
      link: '牙科治療服務',
      post: '以滿足多樣化需求。',
    },
    
    // Who is this for
    whoForTitle: '這個頁面適合誰？',
    audiences: [
      { icon: '🌍', label: '國際患者' },
      { icon: '✈️', label: '海外越南人' },
      { icon: '🏢', label: '在越南生活的外籍人士' },
      { icon: '🔍', label: '探索國外牙科護理' },
      { icon: '📅', label: '越南訪問期間的治療' },
    ],
    
    // Before you travel
    beforeTravelTitle: '旅行前計畫您的牙科治療',
    beforeTravelText: '如果您已經有來自前任牙醫的X光片、CBCT掃描或牙科病歷，可以提前分享以進行初步審查。遠程諮詢可以幫助您：',
    beforeTravelBullets: [
      '探索可能的治療方案',
      '討論時間安排考慮',
      '了解需要期待的內容',
      '更有效地規劃您的旅行',
    ],
    beforeTravelImageAlt: '準備清單和病歷審查',
    
    // Process timeline
    processTitle: '流程通常是什麼樣的？',
    processSteps: [
      { number: '1', title: '發送病歷', description: '分享您的X光片和牙科信息' },
      { number: '2', title: '初步審查', description: '對您的情況進行初步評估' },
      { number: '3', title: '在線討論', description: '討論選項和下一步' },
      { number: '4', title: '旅行規劃', description: '協調您的訪問和日程' },
      { number: '5', title: '治療', description: '在您停留期間獲得護理' },
      { number: '6', title: '複診', description: '您回家後的持續支持' },
    ],
    
    // Communication & coordination
    communicationTitle: '溝通與協調',
    communicationIntro: '良好的溝通是規劃國外治療的重要部分。',
    communicationHeading: '保持聯繫',
    communicationItems: [
      '電子郵件',
      'WhatsApp、Zalo',
      '電話或視頻諮詢',
    ],
    travelSupportHeading: '旅行支持',
    travelSupportItems: [
      '機場接送',
      '住宿',
      '預約安排',
      '本地信息',
    ],
    
    // After you return home
    afterTitle: '您回家後',
    afterIntro: '您回家後，溝通和支持可能會繼續。這包括：',
    afterCards: [
      { title: '恢復更新', icon: '📊' },
      { title: '進度監測', icon: '✓' },
      { title: '持續指導', icon: '💡' },
      { title: '恢復期間的問題', icon: '❓' },
    ],
    
    // Patient journeys
    journeysTitle: '真實患者故事',
    journeysIntro: '探索來自海外越南人和Emis Dental國際患者的真實治療經驗。',
    journeysCTA: '閱讀患者故事',
    patientStories: [
      {
        name: '患者故事1',
        location: '海外越南人',
        treatment: '完全修復',
        description: '通過綜合護理恢復笑容和自信',
        imageAlt: (SHOW_DR_TU ? '患者護理經驗' : 'Emis Dental 接待團隊'),
      },
      {
        name: '患者故事2',
        location: '來自海外',
        treatment: '牙齒美白',
        description: '在國外生活時完成牙齒美白治療',
        imageAlt: '患者路程見證',
      },
      {
        name: '患者故事3',
        location: '國際患者',
        treatment: '治療規劃',
        description: '在越南訪問期間計畫和完成治療',
        imageAlt: '國際患者支持',
      },
    ],
    
    // CTA footer
    ctaTitle: '在越南計畫治療？',
    ctaText: '如果您想討論您的情況或審查現有記錄，團隊可以幫助您探索可能的下一步。',
    ctaPrimaryCTA: '發送您的X光片',
    ctaSecondaryCTA: '討論您的情況',
    ctaNote: '最終治療建議需要親自檢查和適當的診斷評估。',
  },

  korean: {
    metaTitle: '베트남 국제 환자 치과 치료 | Emis Dental',
    metaDescription: '해외에서 베트남 치과 치료를 계획하세요. Emis Dental은 국제 환자, 주재원 및 해외 베트남인을 프로세스의 각 단계를 통해 안내합니다.',
    
    // Hero
    heroTitle: '베트남 국제 환자 치과 치료',
    heroSubtitle: '해외에서 베트남 치과 치료를 계획하는 것은 많은 의문을 낳습니다. 주재원, 해외 베트남인 또는 치료를 찾는 국제 환자이든 프로세스, 타이밍 및 이용 가능한 지원을 이해하면 자신 있게 계획할 수 있습니다.',
    heroPrimaryCTA: '엑스레이 보내기',
    heroSecondaryCTA: '상황 논의하기',
    heroImageAlt: '치과 팀과의 국제 환자 상담',

    // Section labels & linked copy
    labelWhoWeServe: '서비스 대상',
    labelPreparation: '준비',
    labelOurProcess: '진행 과정',
    labelSupport: '지원',
    labelOngoingCare: '지속적 관리',
    labelStories: '이야기',
    whoForPara: {
      pre: '해외에 거주하든, 베트남 주재원이든, 방문을 계획 중인 해외 베트남인이든, Emis Dental은 치과 진료를 위한 맞춤형 지원을 제공합니다. ',
      link1: '저희 클리닉과 접근 방식',
      mid: '에 대해 자세히 알아보거나, ',
      link2: '경험 많은 치과 팀',
      post: '을 만나보세요.',
    },
    communicationSubtext: '저희 팀은 국제 환자 지원에 경험이 풍부하며 치료 계획, 물류 및 후속 관리를 조율할 수 있습니다.',
    journeysLink: {
      pre: 'Emis Dental이 전 세계 환자들을 어떻게 도왔는지 확인해 보세요. Emis Dental은 다양한 요구를 충족하기 위해 폭넓은 ',
      link: '치과 치료 서비스',
      post: '를 제공합니다.',
    },
    
    // Who is this for
    whoForTitle: '이 페이지는 누구를 위한 것인가요?',
    audiences: [
      { icon: '🌍', label: '국제 환자' },
      { icon: '✈️', label: '해외 베트남인' },
      { icon: '🏢', label: '베트남에 거주하는 주재원' },
      { icon: '🔍', label: '해외 치과 진료 탐색' },
      { icon: '📅', label: '베트남 방문 중 치료' },
    ],
    
    // Before you travel
    beforeTravelTitle: '여행 전에 치과 치료를 계획하세요',
    beforeTravelText: '이전 치과의사로부터의 엑스레이, CBCT 스캔 또는 치과 기록이 이미 있는 경우, 초기 검토를 위해 미리 공유할 수 있습니다. 원격 상담은 다음을 도와줍니다:',
    beforeTravelBullets: [
      '가능한 치료 옵션 탐색',
      '일정 고려 사항 논의',
      '예상할 사항 이해',
      '여행을 더 효과적으로 계획',
    ],
    beforeTravelImageAlt: '준비 체크리스트 및 기록 검토',
    
    // Process timeline
    processTitle: '프로세스는 일반적으로 어떤 모습인가요?',
    processSteps: [
      { number: '1', title: '기록 보내기', description: '엑스레이 및 치과 정보 공유' },
      { number: '2', title: '예비 검토', description: '상황의 초기 평가' },
      { number: '3', title: '온라인 논의', description: '옵션 및 다음 단계 논의' },
      { number: '4', title: '여행 계획', description: '방문 및 일정 조율' },
      { number: '5', title: '치료', description: '체류 중 치료 받기' },
      { number: '6', title: '추적 진료', description: '귀가 후 지속적 지원' },
    ],
    
    // Communication & coordination
    communicationTitle: '커뮤니케이션 및 조율',
    communicationIntro: '좋은 커뮤니케이션은 해외 치료 계획의 중요한 부분입니다.',
    communicationHeading: '연결 유지',
    communicationItems: [
      '이메일',
      'WhatsApp, Zalo',
      '전화 또는 화상 상담',
    ],
    travelSupportHeading: '여행 지원',
    travelSupportItems: [
      '공항 픽업',
      '숙박',
      '약속 예약',
      '지역 정보',
    ],
    
    // After you return home
    afterTitle: '귀가 후',
    afterIntro: '귀가 후에도 커뮤니케이션 및 지원이 계속될 수 있습니다. 다음이 포함됩니다:',
    afterCards: [
      { title: '회복 업데이트', icon: '📊' },
      { title: '진행 상황 모니터링', icon: '✓' },
      { title: '지속적 지도', icon: '💡' },
      { title: '회복 중 질문', icon: '❓' },
    ],
    
    // Patient journeys
    journeysTitle: '실제 환자 이야기',
    journeysIntro: 'Emis Dental에서 해외 베트남인 및 국제 환자의 실제 치료 경험을 탐색하세요.',
    journeysCTA: '환자 이야기 읽기',
    patientStories: [
      {
        name: '환자 이야기 1',
        location: '해외 베트남인',
        treatment: '전체 재활',
        description: '종합 치료를 통해 미소와 자신감 회복',
        imageAlt: (SHOW_DR_TU ? '환자 치료 경험' : 'Emis Dental 접수팀'),
      },
      {
        name: '환자 이야기 2',
        location: '해외에서',
        treatment: '치아 미백',
        description: '해외 거주 중 치아 미백 치료 완료',
        imageAlt: '환자 여정 증명',
      },
      {
        name: '환자 이야기 3',
        location: '국제 환자',
        treatment: '치료 계획',
        description: '베트남 방문 중 치료 계획 및 완료',
        imageAlt: '국제 환자 지원',
      },
    ],
    
    // CTA footer
    ctaTitle: '베트남에서 치료를 계획하고 있나요?',
    ctaText: '귀하의 사례를 논의하거나 기존 기록을 검토하려면 팀이 가능한 다음 단계를 탐색하는 데 도움이 될 수 있습니다.',
    ctaPrimaryCTA: '엑스레이 보내기',
    ctaSecondaryCTA: '상황 논의하기',
    ctaNote: '최종 치료 권장 사항은 대면 검사 및 적절한 진단 평가가 필요합니다.',
  },
};

export default internationalPatientsContent;
