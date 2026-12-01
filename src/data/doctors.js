/**
 * Doctor profiles published on the Emis Dental website. A published profile
 * does not by itself indicate registration to practise at the clinic.
 *
 * Adding a new doctor:
 *  1. Import their portrait image below.
 *  2. Append a new entry to the DOCTORS array with id, slug, portrait,
 *     and translation blocks for each language.
 *  3. Create a page file (e.g. src/pages/drNewPage.jsx) using their
 *     detail translation file.
 *  4. Register the route in src/App.jsx.
 *
 * Keep doctor-specific claims in each language block only when approved source
 * material supports them. Cards require name, languages, and cta. Other fields
 * are optional and are rendered only when present.
 */

import drLongPortrait from '../pics/dr-long-portrait.png';

export const DOCTORS = [
  {
    id: 'dr-long',
    slug: '/dr-long',
    portrait: drLongPortrait,

    english: {
      name: 'Dr. Do Thai Long',
      role: 'Lead Dentist · Emis Dental',
      serviceLabel: 'Chinese-language dental care',
      registration: 'Registered to practice at Emis Dental',
      focus: 'Tooth Preservation • Aesthetic Restorations • Endodontics',
      summary: 'Trained in China and Vietnam, with a focus on preserving natural teeth and minimally invasive care.',
      languages: 'Languages: Chinese, Vietnamese',
      specialties: 'Tooth Preservation • Minimally Invasive Restorations • Endodontics • General Dentistry',
      descriptionOne: 'Dr. Long is the dentist in charge of professional care at Emis Dental. Trained in China and Vietnam, he focuses on preserving natural teeth, aesthetic restorations, and endodontic care.',
      descriptionTwo: 'His treatment plans consider oral health, function, natural appearance, and long-term results.',
      highlights: ['Specialist Level I in Odonto-Stomatology (2026)', 'Clinical practice at Ho Chi Minh City Hospital of Odonto-Stomatology'],
      cta: 'View Full Profile',
    },
    vietnamese: {
      name: 'BS.CKI Đỗ Thái Long',
      role: 'Bác sĩ phụ trách chuyên môn · Emis Dental',
      serviceLabel: 'Dịch vụ nha khoa tiếng Trung',
      registration: 'Bác sĩ đăng ký hành nghề tại Emis Dental',
      focus: 'Bảo tồn răng thật • Phục hình thẩm mỹ • Nội nha',
      summary: 'Được đào tạo tại Trung Quốc và Việt Nam, bác sĩ chú trọng bảo tồn răng thật và điều trị xâm lấn tối thiểu.',
      languages: 'Ngôn ngữ: Tiếng Trung, Tiếng Việt',
      specialties: 'Bảo tồn răng thật • Phục hình thẩm mỹ xâm lấn tối thiểu • Nội nha • Điều trị tổng quát',
      descriptionOne: 'BS.CKI Đỗ Thái Long phụ trách chuyên môn tại Emis Dental, được đào tạo tại Trung Quốc và Việt Nam, chú trọng nha khoa bảo tồn, phục hình thẩm mỹ xâm lấn tối thiểu và nội nha.',
      descriptionTwo: 'Mỗi kế hoạch điều trị cân bằng sức khỏe răng miệng, chức năng ăn nhai, thẩm mỹ tự nhiên và hiệu quả lâu dài.',
      highlights: ['Bác sĩ Chuyên khoa I Răng Hàm Mặt (2026)', 'Thực hành tại Bệnh viện Răng Hàm Mặt TP. Hồ Chí Minh'],
      cta: 'Xem hồ sơ chi tiết',
    },
    french: {
      name: 'Dr Do Thai Long', role: 'Dentiste responsable des soins · Emis Dental',
      serviceLabel: 'Soins dentaires en chinois',
      registration: 'Praticien déclaré chez Emis Dental',
      focus: 'Préservation dentaire • Restaurations esthétiques • Endodontie',
      summary: 'Formé en Chine et au Vietnam, il privilégie la préservation des dents naturelles et les soins peu invasifs.',
      languages: 'Langues : chinois, vietnamien',
      specialties: 'Préservation dentaire • Restaurations peu invasives • Endodontie • Soins généraux',
      descriptionOne: 'Responsable des soins chez Emis Dental, le Dr Long se consacre à la préservation des dents naturelles, aux restaurations esthétiques et à l’endodontie.',
      descriptionTwo: 'Ses plans de soins tiennent compte de la santé bucco-dentaire, de la fonction, de l’esthétique et de la durabilité.',
      highlights: ['Spécialiste de niveau I en odontostomatologie (2026)', 'Expérience clinique hospitalière à Hô Chi Minh-Ville'],
      cta: 'Voir le profil complet',
    },
    korean: {
      name: 'Dr. Do Thai Long', role: 'Emis Dental 진료 책임 치과의사',
      serviceLabel: '중국어 치과 진료',
      registration: 'Emis Dental 등록 진료 치과의사',
      focus: '자연 치아 보존 • 심미 수복 • 근관 치료',
      summary: '중국과 베트남에서 교육받았으며 자연 치아 보존과 최소 침습 치료에 집중합니다.',
      languages: '사용 언어: 중국어, 베트남어',
      specialties: '자연 치아 보존 • 최소 침습 심미 수복 • 근관 치료 • 일반 진료',
      descriptionOne: '도 타이 롱 치과의사는 Emis Dental의 진료 책임 치과의사로 자연 치아 보존, 심미 수복, 근관 치료에 집중합니다.',
      descriptionTwo: '치료 계획에서 구강 건강, 저작 기능, 자연스러운 심미성과 장기적인 결과를 함께 고려합니다.',
      highlights: ['구강악안면 분야 전문의 1급 (2026)', '호찌민시 구강악안면병원 임상 경험'],
      cta: '자세히 보기',
    },
    simplified: {
      name: '杜泰龙医生', role: 'Emis Dental 牙科诊所专业医疗负责人',
      serviceLabel: '中文牙科服务',
      registration: '在 Emis Dental 登记执业',
      focus: '天然牙保存 • 微创美学修复 • 牙髓治疗',
      summary: '在中国和越南接受专业培训，重视保存天然牙齿及微创治疗。',
      languages: '语言：中文、越南语',
      specialties: '天然牙保存 • 微创美学修复 • 牙体牙髓病治疗 • 综合治疗',
      descriptionOne: '杜泰龙医生担任 Emis Dental 牙科诊所专业医疗负责人，专注于保存天然牙齿、微创美学修复及牙体牙髓病治疗。',
      descriptionTwo: '治疗计划兼顾口腔健康、咀嚼功能、自然美观及长期效果。',
      highlights: ['口腔颌面医学一级专科医师（2026）', '胡志明市口腔颌面医院临床实践'],
      cta: '查看完整资料',
    },
    traditional: {
      name: '杜泰龍醫師', role: 'Emis Dental 牙科診所專業醫療負責人',
      serviceLabel: '中文牙科服務',
      registration: '於 Emis Dental 登記執業',
      focus: '天然牙保存 • 微創美學修復 • 牙髓治療',
      summary: '在中國及越南接受專業培訓，重視保存天然牙齒與微創治療。',
      languages: '語言：中文、越南語',
      specialties: '天然牙保存 • 微創美學修復 • 牙髓治療 • 綜合治療',
      descriptionOne: '杜泰龍醫師擔任 Emis Dental 牙科診所專業醫療負責人，專注於保存天然牙齒、微創美學修復及牙髓治療。',
      descriptionTwo: '治療計畫兼顧口腔健康、咀嚼功能、自然美觀及長期效果。',
      highlights: ['口腔顎面醫學一級專科醫師（2026）', '胡志明市口腔顎面醫院臨床實習'],
      cta: '查看完整資料',
    },
  },
];

/**
 * Returns the language-specific translation block for a doctor,
 * falling back to English if the requested language is not available.
 */
export function getDoctorTranslation(doctor, language) {
  return doctor[language] || doctor.english;
}
