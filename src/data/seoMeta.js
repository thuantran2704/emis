import { SHOW_DR_TU } from '../config/featureFlags.js';
// Page-specific search copy for the six published language routes.
export const homeSeoMeta = {
  english: {
    title: 'Emis Dental | English & Chinese Dental Care in District 3',
    description: 'Explore implant, restorative and aesthetic dental care at Emis Dental in District 3, Ho Chi Minh City. Ask about consultations in English or Chinese.',
  },
  vietnamese: {
    title: 'Emis Dental | Nha khoa tiếng Anh và tiếng Trung tại Quận 3',
    description: 'Tìm hiểu Implant, phục hồi và nha khoa thẩm mỹ tại Emis Dental, Quận 3. Trao đổi về dịch vụ nha khoa bằng tiếng Anh hoặc tiếng Trung.',
  },
  simplified: {
    title: 'Emis Dental | 胡志明市第三区中文及英语牙科服务',
    description: 'Emis Dental 位于胡志明市第三区，提供种植牙、牙齿修复及美学牙科服务。可咨询中文或英语牙科服务。',
  },
  traditional: {
    title: 'Emis Dental | 胡志明市第三郡中文及英語牙科服務',
    description: 'Emis Dental 位於胡志明市第三郡，提供植牙、牙齒修復與美學牙科服務。可諮詢中文或英語牙科服務。',
  },
  french: {
    title: 'Emis Dental | Soins dentaires en anglais et chinois dans le district 3',
    description: 'Découvrez les implants, les restaurations et les soins esthétiques chez Emis Dental, dans le district 3. Renseignez-vous sur les consultations en anglais ou en chinois.',
  },
  korean: {
    title: 'Emis Dental | 호찌민시 3군 영어·중국어 치과 상담',
    description: '호찌민시 3군 Emis Dental의 임플란트, 치아 수복 및 심미 치과 진료를 알아보세요. 영어 또는 중국어 상담을 문의하세요.',
  },
};

export const doctorsSeoMeta = {
  english: {
    title: 'Dental Care Team in District 3 | Emis Dental',
    description: (SHOW_DR_TU ? 'Explore dental care in English and Chinese at Emis Dental in District 3. Meet lead dentist Dr. Do Thai Long and read Dr. Tran Minh Tu’s clinical profile.' : 'Explore dental care in English and Chinese at Emis Dental in District 3. Meet lead dentist Dr. Do Thai Long and learn about the clinic’s approach to care.'),
  },
  vietnamese: {
    title: 'Đội ngũ bác sĩ nha khoa tại Quận 3 | Emis Dental',
    description: (SHOW_DR_TU ? 'Tìm hiểu dịch vụ nha khoa tiếng Anh và tiếng Trung tại Emis Dental, Quận 3. Gặp BS.CKI Đỗ Thái Long, bác sĩ phụ trách chuyên môn, và xem hồ sơ BS.CKI Trần Minh Tú.' : 'Tìm hiểu dịch vụ nha khoa tiếng Anh và tiếng Trung tại Emis Dental, Quận 3. Gặp BS.CKI Đỗ Thái Long, bác sĩ phụ trách chuyên môn, và tìm hiểu phương pháp chăm sóc tại phòng khám.'),
  },
  simplified: {
    title: '认识胡志明市第三区牙医 | Emis Dental',
    description: (SHOW_DR_TU ? '了解 Emis Dental 第三区的中文及英语牙科服务，认识专业医疗负责人杜泰龙医生，并阅读 Trần Minh Tú 医生的临床资料。' : '了解 Emis Dental 第三区的中文及英语牙科服务，认识专业医疗负责人杜泰龙医生，并了解诊所的诊疗理念。'),
  },
  traditional: {
    title: '認識胡志明市第三郡牙醫 | Emis Dental',
    description: (SHOW_DR_TU ? '了解 Emis Dental 第三郡的中文及英語牙科服務，認識專業醫療負責人杜泰龍醫師，並閱讀 Trần Minh Tú 醫師的臨床資料。' : '了解 Emis Dental 第三郡的中文及英語牙科服務，認識專業醫療負責人杜泰龍醫師，並了解診所的診療理念。'),
  },
  french: {
    title: 'Rencontrez nos dentistes dans le district 3 | Emis Dental',
    description: (SHOW_DR_TU ? 'Découvrez les soins dentaires en anglais et en chinois chez Emis Dental dans le district 3. Rencontrez le Dr Do Thai Long et lisez le profil clinique du Dr Tran Minh Tu.' : 'Découvrez les soins dentaires en anglais et en chinois chez Emis Dental dans le district 3. Rencontrez le Dr Do Thai Long et découvrez l’approche de soins de la clinique.'),
  },
  korean: {
    title: '호찌민시 3군 의료진 소개 | Emis Dental',
    description: (SHOW_DR_TU ? '호찌민시 3군 Emis Dental의 영어·중국어 치과 상담을 알아보세요. 진료 책임 치과의사 도 타이 롱과 쩐 민 뚜 치과의사의 임상 프로필을 확인하세요.' : '호찌민시 3군 Emis Dental의 영어·중국어 치과 상담을 알아보세요. 진료 책임 치과의사 도 타이 롱과 클리닉의 진료 방식을 알아보세요.'),
  },
};

export const drTuSeoMeta = {
  english: { title: 'English-Language Dental Care | Dr. Tran Minh Tu | Emis Dental', description: 'Explore English-language dental care at Emis Dental and read Dr. Tran Minh Tu’s clinical profile, including his training in Vietnam, the USA and Hungary.' },
  vietnamese: { title: 'Dịch vụ nha khoa tiếng Anh | BS.CKI Trần Minh Tú | Emis Dental', description: 'Tìm hiểu dịch vụ nha khoa tiếng Anh tại Emis Dental và hồ sơ chuyên môn của BS.CKI Trần Minh Tú, gồm quá trình học tập tại Việt Nam, Hoa Kỳ và Hungary.' },
  simplified: { title: '英语牙科服务 | Trần Minh Tú 医生 | Emis Dental', description: '了解 Emis Dental 的英语牙科服务及 Trần Minh Tú 医生的临床资料，包括在越南、美国与匈牙利的学习经历。' },
  traditional: { title: '英語牙科服務 | Trần Minh Tú 醫師 | Emis Dental', description: '了解 Emis Dental 的英語牙科服務及 Trần Minh Tú 醫師的臨床資料，包括在越南、美國與匈牙利的學習經歷。' },
  french: { title: 'Soins dentaires en anglais | Dr Tran Minh Tu | Emis Dental', description: 'Découvrez les soins dentaires en anglais chez Emis Dental et le profil clinique du Dr Tran Minh Tu, formé au Vietnam, aux États-Unis et en Hongrie.' },
  korean: { title: '영어 치과 진료 | 쩐 민 뚜 치과의사 | Emis Dental', description: 'Emis Dental의 영어 치과 진료와 쩐 민 뚜 치과의사의 임상 프로필을 확인하세요. 베트남, 미국, 헝가리에서 교육받았습니다.' },
};

export const contactSeoMeta = {
  english: { title: 'Contact Emis Dental in District 3 | Ho Chi Minh City', description: 'Visit Emis Dental at 62B Pham Ngoc Thach, District 3. Request a dental consultation and discuss your needs in English, Chinese or Vietnamese.' },
  vietnamese: { title: 'Liên hệ Emis Dental tại Quận 3 | TP. Hồ Chí Minh', description: 'Emis Dental tại 62B Phạm Ngọc Thạch, Quận 3. Gửi yêu cầu tư vấn nha khoa và trao đổi bằng tiếng Việt, tiếng Trung hoặc tiếng Anh.' },
  simplified: { title: '联系胡志明市第三区 Emis Dental', description: 'Emis Dental 位于胡志明市第三区 Pham Ngoc Thach 街 62B 号。提交牙科咨询需求，可使用中文、英语或越南语沟通。' },
  traditional: { title: '聯絡胡志明市第三郡 Emis Dental', description: 'Emis Dental 位於胡志明市第三郡 Pham Ngoc Thach 街 62B 號。提出牙科諮詢需求，可使用中文、英語或越南語溝通。' },
  french: { title: 'Contacter Emis Dental dans le district 3', description: 'Rendez-vous chez Emis Dental au 62B Pham Ngoc Thach, dans le district 3 de Hô Chi Minh-Ville. Demandez une consultation en anglais, chinois ou vietnamien.' },
  korean: { title: '호찌민시 3군 Emis Dental 문의', description: '호찌민시 3군 Pham Ngoc Thach 62B에 있는 Emis Dental에 상담을 요청하세요. 영어, 중국어 또는 베트남어로 상담할 수 있습니다.' },
};
