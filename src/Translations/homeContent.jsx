import { SHOW_DR_TU } from '../config/featureFlags.js';
import { translateLongForm } from './translateLongForm.js';
import { homeV2Translations } from './homeV2Translations.js';

export const homeContent = {
  english: {
    heroTitle: "Premium Dental Care",
    heroHighlight: "Dental",
    heroSubtitle: "Experience comprehensive dental services with our expert team.",
    servicesTitle: "ORAL HEALTH SERVICES",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Helpful answers about our clinic, treatments, and communication support.",
    faqItems: [
      {
        question: "Can I verify the credentials and licenses of my treating dentist?",
        answer: (SHOW_DR_TU ? "Absolutely. Emis Dental believes in complete transparency. Our dentists are licensed practitioners with training from leading institutions in the United States and Vietnam's highest-ranked medical university. Patients may request verification of professional licenses, qualifications, and clinical credentials before proceeding with treatment." : "Yes. You may ask to verify the treating dentist's professional license, qualifications, and clinical credentials before proceeding with treatment.")
      },
      {
        question: "Will Emis Dental help organise my treatment trip to Vietnam?",
        answer: "Absolutely. We understand that travelling overseas for dental treatment can feel overwhelming, which is why Emis Dental offers personalised travel assistance from start to finish. From your initial consultation, our team helps coordinate treatment schedules, travel preparation, airport transfers, accommodation next to our city-centre clinic, daily treatment appointments, meals during recovery, medication guidance, and post-treatment support. You will have a dedicated point of contact throughout your journey, ensuring a smooth and comfortable experience while receiving high-quality dental care in Vietnam."
      },
      {
        question: "What should I prepare before visiting Emis Dental?",
        answer: "To help us plan your treatment efficiently, we recommend providing a recent CBCT scan (if available), recent blood test results, and your medical information including conditions, allergies, current medications, and previous dental treatments or implants. If you do not have these documents, our team can arrange the necessary assessments upon arrival. For international patients, we also recommend booking flights only after treatment dates are confirmed, allowing enough recovery time, bringing your medication list, and having travel insurance where applicable."
      },
    ],
    serviceSupportTitle: "Support & Communication",
    serviceSupportIntro: "Easy communication and clear guidance throughout your treatment journey.",
    serviceSupportItems: [
      "Online Consultation",
      "Send Your X-ray",
      "WhatsApp Support",
      "Email Support",
      "Treatment Timeline",
      "Follow-up Support"
    ],
    serviceSupportDescriptions: [
      "Connect with our team quickly for advice and guidance.",
      "Share your scan digitally for faster assessment.",
      "Get fast answers and appointment updates through WhatsApp.",
      "Reach our team for follow-up questions and document sharing.",
      "Understand the stages, visits, and expected progress of your care.",
      "Receive friendly assistance before, during, and after your treatment."
    ],
    serviceSupportNote: "Patients may request communication support in their preferred language whenever possible.",
    bookButton: "Book Consultation",
    findout: "Find Out More",
    practiceTitle: "Our Practice in Action",
    papersTitle: "Standard Quality Dental Clinic",
    introTitle: "Welcome to Emis Dental",
    implantBrandsSectionTitle: "Our Implant Brands",
    implantBrandsTitles: ["Hiossen Implants", "Osstem Implants", "Straumann Implants", "Implant Biotem", "Implant ETK"],
    implantBrandsDescriptions: [
      "Reliable and high-quality implants with excellent integration for long-lasting dental restorations.",
      "Innovative design and stability for durable, natural-looking teeth.",
      "Globally recognized for precision, aesthetics, and superior clinical results.",
      "Korean precision engineering with 7-year warranty, featuring optimal biocompatibility and rapid healing.",
      "French dental excellence with 15-year warranty, renowned for exceptional durability and bone preservation."
    ],
    shorts: [
    {
      name: "Implant Care Tips",
      service: "Implant Dentistry",
      text: "Learn how to maintain your dental implants for a lifetime.",
      thumbnail: "/shorts/implant_tips_thumbnail.jpg",
      videoUrl: "https://www.youtube.com/embed/l8EngnXRACI?si=6OYY5SzJY__N6thX"
    }
  ],
    services: [
      {
        name: "General Dentistry",
        brief: "Complete oral exams and professional cleanings to maintain healthy teeth and gums.",
        desc: "Routine check-ups and cleanings",
        details: "Regular exams and cleanings prevent dental problems before they become serious. We use digital X-rays to detect decay, fractures, or infections early."
      },
      {
        name: "Dental Implants",
        brief: "Permanent solution for missing teeth that looks and functions like natural teeth.",
        desc: "Solution for missing teeth",
        details: "Titanium implants replace missing tooth roots, preventing bone loss while restoring your smile's appearance and chewing function."
      },
      {
        name: "Cosmetic Dental Crowns",
        brief: "Beautiful, custom-made caps that protect and restore damaged teeth while enhancing your smile.",
        desc: "Porcelain tooth coverings",
        details: "Our crowns strengthen weakened teeth while giving you a natural, attractive appearance. They're designed to match your smile perfectly."
      },
      {
        name: "Invisalign",
        brief: "Nearly invisible aligners that gradually straighten teeth without metal braces.",
        desc: "Clear teeth aligners",
        details: "Removable clear aligners gently straighten teeth over time. More comfortable than braces and allow normal eating and cleaning."
      },
      {
        name: "All‑on‑4 Dental Implants",
        brief: "Full arch restoration using just four strategically placed implants for maximum stability.",
        desc: "Full‑arch denture with 4 implants",
        details: "Four implants support a full arch of teeth, ideal for patients with bone loss who want a secure, permanent solution."
      },
      {
        name: "Wisdom Tooth Removal",
        brief: "Safe and comfortable extraction of problematic wisdom teeth to prevent future complications.",
        desc: "Safe extraction of wisdom teeth",
        details: "We carefully remove impacted wisdom teeth to prevent pain, infection, and damage to surrounding teeth."
      },
      {
        name: "Teeth Whitening",
        brief: "Professional treatment to remove stains and brighten your smile by several shades.",
        desc: "Brighten your smile",
        details: "Our safe whitening treatments effectively remove stains for a noticeably brighter, more confident smile."
      },
      {
        name: "Root Canal Therapy",
        brief: "Pain-relieving treatment that saves infected teeth from extraction.",
        desc: "Endodontic treatment for infected teeth",
        details: "Removes infected pulp to save your natural tooth, often followed by a crown for protection and strength."
      }
    ],
    homepageV2: {
      metaTitle: "Emis Dental | Dental Implants in District 3, HCMC",
      metaDescription:
        "Emis Dental in District 3, Ho Chi Minh City offers implant and restorative care. Chinese-language consultations are available with Dr. Do Thai Long.",
      hero: {
        title: "Dental Implants & Restorative Care in District 3",
        subtitle:
          "Helping overseas Vietnamese and international patients restore comfort, function, and confidence through implant and full-mouth rehabilitation care.",
        description:
          "Visit Emis Dental at 62B Phạm Ngọc Thạch in District 3, Ho Chi Minh City. Whether you are missing one tooth or need broader restorative care, we help you understand your options before treatment.",
        highlights: [
          "Implant-Focused Care",
          "Full-Mouth Rehabilitation",
          "Personalized Treatment Planning",
          "International Patient Support",
        ],
        primaryCta: "Send Your X-ray",
        secondaryCta: "Talk With The Emis Dental Team",
        trustStatement:
          (SHOW_DR_TU ? "Led by an implant-focused team, including an Odonto-Maxillofacial Surgeon currently practicing at Ho Chi Minh City Odonto-Maxillofacial Hospital." : "Treatment planning considers your oral health, goals, and long-term care needs."),
      },
      implantIntro: {
        label: "Dental Implants",
        title: "A Core Implant Specialty, Backed By Experience",
        intro:
          "Emis Dental provides implant treatment alongside restorative and general dental care. We discuss oral health, treatment options, costs, and expected timelines before planning care.",
        principles: [
          { title: "Strict Medical Protocols" },
          { title: "Transparent Plans & Pricing" },
          { title: "Licensed & Certified Dentists" },
          { title: "International Patient Support" },
        ],
        cta: "See more",
      },
      confidence: {
        label: "Why Emis Dental",
        title: "Why Patients Feel More Confident With Emis Dental",
        intro:
          "Choosing implant treatment is often a significant decision. Many patients spend months researching, comparing options, and looking for reassurance before feeling ready to move forward.",
        cards: [
          {
            title: "Implant-Focused Care",
            text: "Focused on implant dentistry and full-mouth rehabilitation for patients seeking long-term function, stability, and quality of life.",
          },
          {
            title: "Structured Treatment Planning",
            text: "Every treatment begins with careful assessment, imaging, and planning to create a clear and personalized treatment pathway.",
          },
          {
            title: "International Patient Support",
            text: "Dedicated support before arrival, during treatment, and after returning home.",
          },
          {
            title: "Clear Communication",
            text: "Helping patients understand their options, treatment journey, and expectations with greater clarity and confidence.",
          },
        ],
      },
      implantSpecialist: {
        eyebrow: "Implant Expertise",
        title: "Specializing In Implant-Based Solutions",
        intro:
          "Emis Dental offers implant-based tooth replacement and full-arch rehabilitation. The right approach depends on an examination, imaging, oral health, and each patient's goals.",
        slides: [
          {
            tag: "Dental Implants",
            title: "Single & Multiple Implants",
            subtitle: "Replace one or several missing teeth",
            text: "Titanium implants fuse with the jawbone to create a stable, permanent base for a crown or bridge. The most natural-feeling tooth replacement option available today.",
            cta: "Explore Implants",
            href: "/implant",
          },
          {
            tag: "All-on-4",
            title: "All-on-4 Dental Implants",
            subtitle: "Full arch on four implants",
            text: "Replace an entire upper or lower arch using just four strategically placed implants. Suitable for patients with moderate bone loss who want a fixed, stable alternative to removable dentures.",
            cta: "Explore All-on-4",
            href: "/fixed-teeth",
          },
          {
            tag: "All-on-6",
            title: "All-on-6 Dental Implants",
            subtitle: "Enhanced stability with six implants",
            text: "Six implants provide greater load distribution and added security for the full arch. Often recommended for patients seeking maximum long-term stability and natural chewing function.",
            cta: "Explore All-on-6",
            href: "/fixed-teeth",
          },
        ],
      },
      doctors: {
        label: "Our Team",
        title: "Meet Our Doctors",
        intro:
          "Successful treatment often involves much more than a single procedure. It is a process that combines diagnosis, planning, surgical care, restorative expertise, and long-term follow-up.",
      },
      situations: {
        title: "Do You See Yourself Here?",
        intro:
          "Many patients spend years adapting to missing teeth, uncomfortable dentures, or ongoing dental problems before seeking treatment. Over time, these challenges can affect much more than oral health. They can influence how you eat, speak, smile, and feel in everyday life.",
        cards: [
          {
            title: "Missing One Or More Teeth",
            text: "You may find yourself avoiding certain foods, chewing on one side, or feeling less confident when smiling.",
          },
          {
            title: "Struggling With Loose Dentures",
            text: "You may be constantly adjusting your dentures or worrying about them moving unexpectedly.",
          },
          {
            title: "Multiple Failing Teeth",
            text: "Years of dental problems, broken restorations, or advanced gum disease can make it difficult to know where to begin.",
          },
          {
            title: "Looking For A Long-Term Solution",
            text: "Many patients simply want to eat comfortably, smile naturally, and stop worrying about their teeth every day.",
          },
        ],
        cta: "Explore Your Treatment Options",
      },
      pathways: {
        title: "Finding The Right Treatment Pathway",
        intro:
          "No two patients arrive with exactly the same concerns, goals, or treatment needs. Our role is to understand your situation before recommending a treatment pathway.",
        cards: [
          {
            title: "Restore Missing Teeth",
            subtitle: "For patients missing one or several teeth",
            text: "Restore function, preserve surrounding structures, and regain confidence with implant-supported tooth replacement.",
          },
          {
            title: "Fixed Teeth Rehabilitation",
            subtitle: "For patients seeking a stable alternative to removable dentures",
            text: "Including All-on-4 and All-on-6 treatment approaches designed to improve comfort, function, and everyday quality of life.",
          },
          {
            title: "Rebuild Function & Quality Of Life",
            subtitle: "For complex restorative challenges",
            text: "A comprehensive rehabilitation approach focused on long-term stability, comfort, and quality of life.",
          },
        ],
      },
      journey: {
        title: "What Your Journey May Look Like",
        intro:
          "Every treatment plan is personalized. However, many patients follow a similar path from consultation to long-term care.",
        steps: [
          {
            step: "Step 1",
            title: "Before You Arrive",
            text: "Share your concerns, dental history, and available X-rays for an initial review.",
          },
          {
            step: "Step 2",
            title: "Assessment & Treatment Planning",
            text: "Detailed examination, imaging, and treatment planning.",
          },
          {
            step: "Step 3",
            title: "Treatment In Vietnam",
            text: "Treatment carried out according to your personalized plan.",
          },
          {
            step: "Step 4",
            title: "Healing & Follow-Up Support",
            text: "Guidance and communication throughout recovery.",
          },
          {
            step: "Step 5",
            title: "Long-Term Maintenance",
            text: "Supporting long-term treatment outcomes and oral health.",
          },
        ],
        cta: "Send Your X-ray For A Preliminary Assessment",
      },
      patientJourneys: {
        title: "Real Patient Journeys",
        intro:
          "Behind every restored smile is a unique story and a different starting point. These featured journeys illustrate how careful planning, treatment, and long-term care come together to help restore comfort, confidence, and quality of life.",
        featured: {
          tag: "Featured Journey",
          title: "Returning Home With Confidence",
          subtitle: "Full-Mouth Rehabilitation",
          country: "United States",
        },
        supporting: [
          {
            title: "Replacing Years Of Denture Frustration",
            subtitle: "All-on-4 Rehabilitation",
            country: "Canada",
          },
          {
            title: "Restoring A Missing Tooth Before Returning To Work",
            subtitle: "Single Implant",
            country: "China",
          },
        ],
        cta: "Explore Patient Journeys",
        privacyNote:
          "Patient journeys are shared with consent and may be anonymized to help protect patient privacy.",
      },
      realJourneys: {
        label: "Real Journeys",
        heading: "What Your Journey With Emis Dental Looks Like",
        subheading: "From first message to long-term care, here's how patients experience Emis Dental.",
        pic: [
          { title: "Online Consultation", description: "You share your situation, photos, or X-rays. We discuss your goals and give you an honest plan, before you book anything." },
          { title: "Medical Review & Planning", description: "Our team reviews your full history and builds a personalized schedule so your time in Vietnam is used efficiently." },
          { title: "Welcome to Saigon", description: "Airport pickup, hotel guidance, and orientation. We make sure your arrival is smooth and completely stress-free." },
          { title: "Treatment & Aftercare", description: "Your procedure is completed with precision. We follow up via chat and coordinate with your local dentist back home." },
        ],
      },
      international: {
        title: "For Overseas Vietnamese & International Patients",
        intro:
          "Receiving treatment away from home can feel overwhelming. Our goal is to make the process more organized, predictable, and manageable through personalized planning, clear communication, and ongoing support.",
        points: [
          {
            title: "Before You Travel",
            text: "Online consultation and preliminary assessment.",
          },
          {
            title: "Personalized Travel & Treatment Planning",
            text: "Designed around your available time, treatment goals, and clinical requirements.",
          },
          {
            title: "During Treatment",
            text: "Coordinated scheduling and support throughout your stay.",
          },
          {
            title: "After Returning Home",
            text: "Follow-up communication and recovery guidance.",
          },
          {
            title: "Language & Communication Support",
            text: "Patients may request communication support in their preferred language whenever possible.",
          },
        ],
        cta: "Explore International Patient Support",
      },
      faq: {
        title: "Questions Patients Often Ask",
        items: [
          {
            question: "Can I verify the credentials and licenses of my treating dentist?",
            answer:
              (SHOW_DR_TU ? "Absolutely. Emis Dental believes in complete transparency. Our dentists are licensed practitioners with training from leading institutions in the United States and Vietnam's highest-ranked medical university. Patients may request verification of professional licenses, qualifications, and clinical credentials before proceeding with treatment." : "Yes. You may ask to verify the treating dentist's professional license, qualifications, and clinical credentials before proceeding with treatment."),
          },
          {
            question: "Will Emis Dental help organise my treatment trip to Vietnam?",
            answer:
              "Absolutely. We understand that travelling overseas for dental treatment can feel overwhelming, which is why Emis Dental offers personalised travel assistance from start to finish. From your initial consultation, our team helps coordinate treatment schedules, travel preparation, airport transfers, accommodation next to our city-centre clinic, daily treatment appointments, meals during recovery, medication guidance, and post-treatment support. You will have a dedicated point of contact throughout your journey, ensuring a smooth and comfortable experience while receiving high-quality dental care in Vietnam. This allows you to enjoy significant savings without sacrificing convenience, safety, or peace of mind.",
          },
          {
            question: "What should I prepare before visiting Emis Dental?",
            answer:
              "To help us plan your treatment efficiently, we recommend providing a recent CBCT scan (if available), recent blood test results, and your medical information including conditions, allergies, current medications, and previous dental treatments or implants. If you do not have these documents, our team can arrange the necessary assessments upon arrival and guide you through every step. For international patients, we also recommend booking flights only after treatment dates are confirmed, allowing sufficient recovery time before returning home, bringing a list of current medications, and having travel insurance where applicable.",
          },
        ],
        cta: "View More FAQs",
      },
      finalCta: {
        title: "Tell us what is happening with your teeth",
        description:
          "Describe the problem and when you can visit. If you prefer to speak Chinese, ask for Dr. Long in your message.",
        importantNote:
          "A preliminary assessment helps us better understand your situation. A final treatment recommendation requires an in-person examination and diagnostic imaging.",
      },
    },
    locationTitle: "Our Location",
    address: "62B Phạm Ngọc Thạch, Xuân Hòa ward, Ho Chi Minh City",
    metaTitle: "Premium Dental Care in Ho Chi Minh City | General & Cosmetic Dentistry",
    metaDescription: "Expert dental services including implants, crowns, Invisalign in Ho Chi Minh City. Book your appointment today for quality dental care.",
    homepageV2Legacy: {
      metaTitle: "Advanced Implant & Full-Mouth Rehabilitation Care | Emis Dental",
      metaDescription: "Helping overseas Vietnamese and international patients restore comfort, function, and confidence through implant and full-mouth rehabilitation care.",
      hero: {
        title: "Advanced Implant & Full-Mouth Rehabilitation Care",
        subtitle: "Helping overseas Vietnamese and international patients restore comfort, function, and confidence through implant and full-mouth rehabilitation care.",
        description: "Whether you are missing a single tooth, multiple teeth, or facing more complex restorative challenges, our goal is to help you better understand your situation before making treatment decisions.",
        highlights: [
          "Implant-Focused Care",
          "Full-Mouth Rehabilitation",
          "Personalized Treatment Planning",
          "International Patient Support"
        ],
        primaryCta: "Send Your X-ray",
        secondaryCta: "Talk With The Emis Dental Team",
        trustStatement: (SHOW_DR_TU ? "Led by an implant-focused team, including an Odonto-Maxillofacial Surgeon currently practicing at Ho Chi Minh City Odonto-Maxillofacial Hospital." : "Treatment planning considers your oral health, goals, and long-term care needs.")
      },
      confidence: {
        title: "Why Patients Feel More Confident With Emis Dental",
        intro: "Choosing implant treatment is often a significant decision.",
        cards: [
          {
            title: "Implant-Focused Care",
            text: "Focused on implant dentistry and full-mouth rehabilitation for patients seeking long-term function, stability, and quality of life."
          },
          {
            title: "Structured Treatment Planning",
            text: "Every treatment begins with careful assessment, imaging, and planning to create a clear and personalized treatment pathway."
          },
          {
            title: "International Patient Support",
            text: "Dedicated support before arrival, during treatment, and after returning home."
          },
          {
            title: "Clear Communication",
            text: "Helping patients understand their options, treatment journey, and expectations with greater clarity and confidence."
          }
        ]
      },
      doctors: {
        title: "Meet Our Doctors",
        intro: "Successful treatment often involves much more than a single procedure. It is a process that combines diagnosis, planning, surgical care, restorative expertise, and long-term follow-up.",
        cards: [
          {
            name: SHOW_DR_TU ? "Dr. Tran Minh Tu" : "Emis Dental Care Team",
            role: SHOW_DR_TU ? "Odonto-Maxillofacial Surgeon" : "Dental care team",
            focus: SHOW_DR_TU ? "Implant Surgery • Oral Surgery • Full-Mouth Rehabilitation" : "Implants • Restorative care • Treatment planning",
            summary: SHOW_DR_TU ? "Currently practicing at Ho Chi Minh City Odonto-Maxillofacial Hospital and Emis Dental." : "Care begins with an assessment of each patient's needs and treatment options.",
            languages: "Vietnamese • English"
          }
        ],
      },
      situations: {
        title: "Do You See Yourself Here?",
        intro: "Many patients spend years adapting to missing teeth, uncomfortable dentures, or ongoing dental problems before seeking treatment. Over time, these challenges can affect much more than oral health. They can influence how you eat, speak, smile, and feel in everyday life.",
        cards: [
          {
            title: "Missing One Or More Teeth",
            text: "You may find yourself avoiding certain foods, chewing on one side, or feeling less confident when smiling."
          },
          {
            title: "Struggling With Loose Dentures",
            text: "You may be constantly adjusting your dentures or worrying about them moving unexpectedly."
          },
          {
            title: "Multiple Failing Teeth",
            text: "Years of dental problems, broken restorations, or advanced gum disease can make it difficult to know where to begin."
          },
          {
            title: "Looking For A Long-Term Solution",
            text: "Many patients simply want to eat comfortably, smile naturally, and stop worrying about their teeth every day."
          }
        ],
        cta: "Explore Your Treatment Options"
      },
      pathways: {
        title: "Finding The Right Treatment Pathway",
        intro: "No two patients arrive with exactly the same concerns, goals, or treatment needs. Our role is to understand your situation before recommending a treatment pathway.",
        cards: [
          {
            title: "Restore Missing Teeth",
            subtitle: "For patients missing one or several teeth.",
            text: "Restore function, preserve surrounding structures, and regain confidence with implant-supported tooth replacement."
          },
          {
            title: "Fixed Teeth Rehabilitation",
            subtitle: "For patients seeking a stable alternative to removable dentures.",
            text: "Including All-on-4 and All-on-6 treatment approaches designed to improve comfort, function, and everyday quality of life."
          },
          {
            title: "Rebuild Function & Quality Of Life",
            subtitle: "For patients facing complex restorative challenges.",
            text: "A comprehensive rehabilitation approach focused on long-term stability, comfort, and quality of life."
          }
        ]
      },
      journey: {
        title: "What Your Journey May Look Like",
        intro: "Every treatment plan is personalized. However, many patients follow a similar path from consultation to long-term care.",
        steps: [
          {
            step: "Step 1",
            title: "Before You Arrive",
            text: "Share your concerns, dental history, and available X-rays for an initial review."
          },
          {
            step: "Step 2",
            title: "Assessment & Treatment Planning",
            text: "Detailed examination, imaging, and treatment planning."
          },
          {
            step: "Step 3",
            title: "Treatment In Vietnam",
            text: "Treatment carried out according to your personalized plan."
          },
          {
            step: "Step 4",
            title: "Healing & Follow-Up Support",
            text: "Guidance and communication throughout recovery."
          },
          {
            step: "Step 5",
            title: "Long-Term Maintenance",
            text: "Supporting long-term treatment outcomes and oral health."
          }
        ],
        cta: "Send Your X-ray For A Preliminary Assessment"
      },
      patientJourneys: {
        title: "Real Patient Journeys",
        intro: "Behind every restored smile is a unique story and a different starting point. These featured journeys illustrate how careful planning, treatment, and long-term care come together to help restore comfort, confidence, and quality of life.",
        featured: {
          tag: "Featured Journey",
          title: "Returning Home With Confidence",
          subtitle: "Full-Mouth Rehabilitation",
          country: "United States"
        },
        supporting: [
          {
            title: "Replacing Years Of Denture Frustration",
            subtitle: "All-on-4 Rehabilitation",
            country: "Canada"
          },
          {
            title: "Restoring A Missing Tooth Before Returning To Work",
            subtitle: "Single Implant",
            country: "China"
          }
        ],
        cta: "Explore Patient Journeys",
        privacyNote: "Patient journeys are shared with consent and may be anonymized to help protect patient privacy."
      },
      international: {
        title: "For Overseas Vietnamese & International Patients",
        intro: "Receiving treatment away from home can feel overwhelming. Our goal is to make the process more organized, predictable, and manageable through personalized planning, clear communication, and ongoing support.",
        points: [
          {
            title: "Before You Travel",
            text: "Online consultation and preliminary assessment."
          },
          {
            title: "Personalized Travel & Treatment Planning",
            text: "Designed around your available time, treatment goals, and clinical requirements."
          },
          {
            title: "During Treatment",
            text: "Coordinated scheduling and support throughout your stay."
          },
          {
            title: "After Returning Home",
            text: "Follow-up communication and recovery guidance."
          },
          {
            title: "Language & Communication Support",
            text: "Patients may request communication support in their preferred language whenever possible."
          }
        ],
        cta: "Explore International Patient Support"
      },
      faq: {
        title: "Questions Patients Often Ask",
        items: [
          {
            question: "Is implant treatment painful?",
            answer: "Local anesthesia, treatment planning, and post-treatment guidance are used to help make treatment as comfortable as possible."
          },
          {
            question: "How long does implant treatment take?",
            answer: "Treatment timelines vary depending on your situation, treatment goals, and healing requirements."
          },
          {
            question: "How long should I stay in Vietnam?",
            answer: "The recommended stay depends on your case complexity, treatment plan, and recovery considerations."
          },
          {
            question: "Can I begin the process before traveling to Vietnam?",
            answer: "Yes. Initial consultation and preliminary planning can often begin remotely using your available records and X-rays."
          },
          {
            question: "What happens after I return home?",
            answer: "Our team provides ongoing communication and guidance throughout healing and maintenance."
          },
          {
            question: "What if I do not speak English or Vietnamese?",
            answer: "Communication support may be available through multilingual staff, interpreters, and translation tools depending on your needs."
          }
        ],
        cta: "View More FAQs"
      },
      finalCta: {
        title: "Start With Understanding Your Situation",
        description: "You do not need to make treatment decisions immediately. The first step is understanding your situation and discussing what options may be appropriate for your goals.",
        primaryCta: "Send Your X-ray",
        secondaryCta: "Talk With The Emis Dental Team",
        supportTitle: "You may also share:",
        supportItems: [
          "Country of Residence",
          "Available Treatment Timeframe",
          "Preferred Communication Method",
          "Preferred Language"
        ],
        importantNote: "A preliminary assessment helps us better understand your situation. A final treatment recommendation requires an in-person examination and diagnostic imaging."
      }
    }
  },

  vietnamese: {
    heroTitle: "Dịch Vụ Nha Khoa Chất Lượng Cao",
    heroHighlight: "Nha Khoa",
    heroSubtitle: "Trải nghiệm dịch vụ nha khoa toàn diện với đội ngũ chuyên gia của chúng tôi.",
    servicesTitle: "DỊCH VỤ CHĂM SÓC RĂNG MIỆNG",
    faqTitle: "Câu Hỏi Thường Gặp",
    faqDescription: "Những câu trả lời hữu ích về phòng khám, dịch vụ điều trị và hỗ trợ giao tiếp.",
    faqItems: [
      {
        question: "Tôi có thể xác minh bằng cấp và giấy phép hành nghề của bác sĩ điều trị không?",
        answer: (SHOW_DR_TU ? "Hoàn toàn có. Emis Dental đề cao sự minh bạch. Bác sĩ của chúng tôi có giấy phép hành nghề hợp lệ, được đào tạo từ các cơ sở uy tín tại Hoa Kỳ và trường đại học y khoa hàng đầu Việt Nam. Bệnh nhân có thể yêu cầu xác minh giấy phép hành nghề, bằng cấp chuyên môn và năng lực lâm sàng trước khi điều trị." : "Có. Bạn có thể yêu cầu xác minh giấy phép hành nghề, bằng cấp chuyên môn và năng lực lâm sàng của bác sĩ điều trị trước khi bắt đầu.")
      },
      {
        question: "Emis Dental có hỗ trợ sắp xếp chuyến đi điều trị tại Việt Nam không?",
        answer: "Có. Chúng tôi hiểu điều trị nha khoa ở nước ngoài có thể khiến bạn áp lực, vì vậy Emis Dental cung cấp hỗ trợ cá nhân hóa từ đầu đến cuối. Từ tư vấn ban đầu, đội ngũ sẽ hỗ trợ điều phối lịch điều trị, chuẩn bị chuyến đi, đón sân bay, chỗ ở gần phòng khám trung tâm, lịch hẹn hằng ngày, bữa ăn trong giai đoạn hồi phục, hướng dẫn dùng thuốc và hỗ trợ sau điều trị."
      },
      {
        question: "Tôi cần chuẩn bị gì trước khi đến Emis Dental?",
        answer: "Để lập kế hoạch điều trị hiệu quả, bạn nên chuẩn bị phim CBCT gần nhất (nếu có), kết quả xét nghiệm máu gần đây và thông tin y khoa gồm bệnh nền, dị ứng, thuốc đang dùng, điều trị nha khoa hoặc implant trước đó. Nếu chưa có hồ sơ, đội ngũ của chúng tôi sẽ hỗ trợ thực hiện các đánh giá cần thiết khi bạn đến. Với bệnh nhân quốc tế, nên đặt vé sau khi xác nhận lịch điều trị, dự trù thời gian hồi phục phù hợp, mang theo danh sách thuốc đang dùng và có bảo hiểm du lịch khi cần."
      },
    ],
    serviceSupportTitle: "Hỗ Trợ & Giao Tiếp",
    serviceSupportIntro: "Giao tiếp dễ dàng và hướng dẫn rõ ràng trong suốt hành trình điều trị của bạn.",
    serviceSupportItems: [
      "Tư Vấn Trực Tuyến",
      "Gửi X-quang Của Bạn",
      "Hỗ Trợ WhatsApp",
      "Hỗ Trợ Email",
      "Lộ Trình Điều Trị",
      "Hỗ Trợ Theo Dõi"
    ],
    serviceSupportDescriptions: [
      "Kết nối nhanh với đội ngũ của chúng tôi để được tư vấn và hướng dẫn.",
      "Gửi phim chụp của bạn trực tuyến để được đánh giá nhanh hơn.",
      "Nhận phản hồi nhanh và cập nhật lịch hẹn qua WhatsApp.",
      "Liên hệ đội ngũ qua email để trao đổi hồ sơ và câu hỏi theo dõi.",
      "Hiểu rõ các giai đoạn điều trị, số lần hẹn và tiến trình dự kiến.",
      "Nhận hỗ trợ thân thiện trước, trong và sau quá trình điều trị."
    ],
    serviceSupportNote: "Bệnh nhân có thể yêu cầu hỗ trợ giao tiếp bằng ngôn ngữ ưa thích khi có thể.",
    bookButton: "Đặt Lịch Khám",
    findout: "Tìm hiểu thêm",
    practiceTitle: "Phòng Khám Của Chúng Tôi",
    papersTitle: "Nha Khoa Tiêu Chuẩn Chất Lượng",
    introTitle: "Chào Mừng Đến Với Emis Dental",
    shorts: [
      {
        name: "Mẹo Chăm Sóc Implant",
        service: "Nha Khoa Implant",
        text: "Học cách chăm sóc implant để sử dụng lâu dài.",
        thumbnail: "/shorts/implant_tips_thumbnail.jpg",
        videoUrl: "https://www.youtube.com/embed/l8EngnXRACI"
      }
    ],
    implantBrandsSectionTitle: "Thương Hiệu Implant Của Chúng Tôi",
    implantBrandsTitles: ["Hiossen Implants", "Osstem Implants", "Straumann Implants", "Implant Biotem", "Implant ETK"],
    implantBrandsDescriptions: [
      "Implant chất lượng cao, đáng tin cậy với tích hợp xương tuyệt vời cho phục hình lâu dài.",
      "Thiết kế sáng tạo, ổn định cho răng bền đẹp tự nhiên.",
      "Được công nhận toàn cầu về độ chính xác, thẩm mỹ và kết quả lâm sàng vượt trội.",
      "Công nghệ Hàn Quốc với bảo hành 7 năm, tích hợp xương nhanh và tương thích sinh học tối ưu.",
      "Chất lượng Pháp với bảo hành 15 năm, nổi tiếng về độ bền vượt trội và bảo tồn xương hàm."
    ],
    services: [
      {
        name: "Nha Khoa Tổng Quát",
        brief: "Khám tổng quát và làm sạch răng chuyên nghiệp để duy trì sức khỏe răng miệng.",
        desc: "Khám và làm sạch răng định kỳ",
        details: "Khám răng định kỳ giúp phát hiện sớm các vấn đề về sâu răng, nứt gãy hoặc nhiễm trùng trước khi trở nặng."
      },
      {
        name: "Cấy Ghép Implant",
        brief: "Giải pháp vĩnh viễn cho răng mất với chức năng và thẩm mỹ như răng thật.",
        desc: "Giải pháp cho răng bị mất",
        details: "Implant titan thay thế chân răng đã mất, ngăn tiêu xương đồng thời phục hồi chức năng nhai và thẩm mỹ."
      },
      {
        name: "Răng Sứ Thẩm Mỹ",
        brief: "Mão sứ cao cấp vừa bảo vệ răng hư tổn vừa mang lại nụ cười đẹp tự nhiên.",
        desc: "Bọc răng sứ thẩm mỹ",
        details: "Mão sứ của chúng tôi không chỉ bảo vệ răng yếu mà còn mang lại vẻ đẹp tự nhiên, hài hòa với nụ cười của bạn."
      },
      {
        name: "Invisalign",
        brief: "Khay niềng trong suốt chỉnh nha hiệu quả mà không cần mắc cài kim loại.",
        desc: "Khay niềng răng trong suốt",
        details: "Khay niềng tháo lắp dễ dàng, thoải mái hơn mắc cài truyền thống và thuận tiện cho ăn uống, vệ sinh."
      },
      {
        name: "All‑on‑4 Implant",
        brief: "Phục hình toàn hàm chỉ với 4 implant đặt ở vị trí tối ưu.",
        desc: "Hàm giả toàn hàm với 4 implant",
        details: "4 implant nâng đỡ cả hàm răng, phù hợp cho bệnh nhân tiêu xương mà không cần ghép xương."
      },
      {
        name: "Nhổ Răng Khôn",
        brief: "Nhổ răng khôn an toàn, không đau để ngăn ngừa biến chứng về sau.",
        desc: "Nhổ răng khôn an toàn",
        details: "Nhổ răng khôn mọc lệch hoặc gây vấn đề để tránh đau nhức, nhiễm trùng và hư hại răng kế cận."
      },
      {
        name: "Tẩy Trắng Răng",
        brief: "Điều trị chuyên nghiệp giúp răng trắng sáng hơn nhiều tông màu.",
        desc: "Làm sáng nụ cười của bạn",
        details: "Tẩy trắng an toàn giúp loại bỏ vết ố, mang lại nụ cười trắng sáng tự tin."
      },
      {
        name: "Điều Trị Tủy Răng",
        brief: "Giải pháp giảm đau và bảo tồn răng bị nhiễm trùng.",
        desc: "Điều trị nội nha cho răng bị nhiễm trùng",
        details: "Lấy tủy viêm nhiễm để bảo tồn răng thật, thường kết hợp bọc mão để bảo vệ lâu dài."
      }
    ],
    homepageV2: {
      metaTitle: "Emis Dental | Nha khoa Implant tại Quận 3, TP.HCM",
      metaDescription:
        "Emis Dental tại 62B Phạm Ngọc Thạch, Quận 3, TP.HCM. Thăm khám Implant, phục hồi răng và tư vấn nha khoa bằng tiếng Trung cùng BS.CKI Đỗ Thái Long.",
      hero: {
        title: "Implant và phục hồi răng tại Quận 3",
        subtitle:
          "Giúp Việt kiều và bệnh nhân quốc tế khôi phục khả năng ăn nhai, sự tự tin và chất lượng cuộc sống thông qua các giải pháp Implant và phục hồi toàn hàm.",
        description:
          "Emis Dental tại 62B Phạm Ngọc Thạch, khu vực Quận 3, TP.HCM. Nếu bạn mất một răng, nhiều răng hoặc cần phục hồi phức tạp, chúng tôi giúp bạn hiểu rõ tình trạng trước khi quyết định điều trị.",
        highlights: [
          "Chuyên sâu Implant",
          "Phục hồi toàn hàm",
          "Đánh giá và lập kế hoạch điều trị cẩn thận",
          "Hỗ trợ bệnh nhân quốc tế",
        ],
        primaryCta: "Gửi X-ray của bạn",
        secondaryCta: "Kết nối với đội ngũ Emis Dental",
        trustStatement:
          (SHOW_DR_TU ? "Đội ngũ chuyên sâu Implant, trong đó có bác sĩ phẫu thuật Răng Hàm Mặt hiện đang công tác tại Bệnh viện Răng Hàm Mặt TP.HCM." : "Kế hoạch điều trị cân nhắc sức khỏe răng miệng, nhu cầu và mục tiêu lâu dài của từng bệnh nhân."),
      },
      implantIntro: {
        label: "Cấy Ghép Implant",
        title: "Chuyên Sâu Implant, Vững Vàng Bằng Kinh Nghiệm",
        intro:
          "Emis Dental cung cấp điều trị Implant cùng các dịch vụ phục hồi và nha khoa tổng quát. Bác sĩ trao đổi về sức khỏe răng miệng, phương án, chi phí và thời gian dự kiến trước khi lập kế hoạch điều trị.",
        principles: [
          { title: "Quy Trình Y Khoa Nghiêm Ngặt" },
          { title: "Kế Hoạch & Chi Phí Minh Bạch" },
          { title: "Bác Sĩ Được Cấp Phép & Chứng Nhận" },
          { title: "Hỗ Trợ Bệnh Nhân Quốc Tế" },
        ],
        cta: "Xem thêm",
      },
      confidence: {
        label: "Tại Sao Emis Dental",
        title: "Vì Sao Nhiều Bệnh Nhân Chọn Emis Dental?",
        intro:
          "Điều trị Implant thường là một quyết định lớn. Nhiều người dành nhiều tháng để tìm hiểu, so sánh và cân nhắc trước khi bắt đầu.",
        cards: [
          {
            title: "Chuyên Sâu Implant & Phục Hồi Toàn Hàm",
            text: "Tập trung vào các giải pháp giúp khôi phục khả năng ăn nhai, sự ổn định và chất lượng cuộc sống lâu dài.",
          },
          {
            title: "Kế Hoạch Điều Trị Rõ Ràng",
            text: "Mỗi trường hợp đều được đánh giá kỹ lưỡng trước khi xây dựng kế hoạch điều trị phù hợp.",
          },
          {
            title: "Hỗ Trợ Bệnh Nhân Quốc Tế",
            text: "Đồng hành từ giai đoạn tư vấn ban đầu cho đến sau khi bệnh nhân trở về nước.",
          },
          {
            title: "Giao Tiếp Minh Bạch",
            text: "Giúp bệnh nhân hiểu rõ các lựa chọn điều trị và hành trình phía trước.",
          },
        ],
      },
      implantSpecialist: {
        eyebrow: "Chuyên Sâu Implant",
        title: "Chuyên Môn Trọng Tâm: Implant & Phục Hồi Toàn Hàm",
        intro:
          "Emis Dental cung cấp giải pháp thay thế răng mất bằng Implant và phục hồi toàn hàm. Hướng điều trị phù hợp cần dựa trên thăm khám, chẩn đoán hình ảnh và mục tiêu của từng bệnh nhân.",
        slides: [
          {
            tag: "Implant Đơn & Nhiều Răng",
            title: "Cấy Ghép Implant Đơn & Nhiều Răng",
            subtitle: "Thay thế một hoặc nhiều răng đã mất",
            text: "Implant titan tích hợp với xương hàm tạo nền tảng vững chắc cho mão sứ hoặc cầu răng. Lựa chọn phục hồi tự nhiên nhất hiện nay.",
            cta: "Tìm Hiểu Implant",
            href: "/implant",
          },
          {
            tag: "All-on-4",
            title: "Implant All-on-4",
            subtitle: "Phục hình toàn hàm với 4 implant",
            text: "Phục hồi toàn bộ hàm trên hoặc hàm dưới chỉ với 4 implant đặt ở vị trí tối ưu. Phù hợp cho bệnh nhân tiêu xương vừa phải muốn thay thế hàm giả tháo lắp bằng giải pháp cố định.",
            cta: "Tìm Hiểu All-on-4",
            href: "/fixed-teeth",
          },
          {
            tag: "All-on-6",
            title: "Implant All-on-6",
            subtitle: "Tăng cường ổn định với 6 implant",
            text: "Sáu implant phân tán lực đều hơn, mang lại sự ổn định vượt trội cho toàn hàm. Thường được khuyến nghị cho bệnh nhân cần độ bền cao và chức năng ăn nhai tự nhiên tối đa.",
            cta: "Tìm Hiểu All-on-6",
            href: "/fixed-teeth",
          },
        ],
      },
      doctors: {
        label: "Đội Ngũ",
        title: "Đội Ngũ Bác Sĩ Emis Dental",
        intro:
          "Một ca Implant hay phục hồi toàn hàm thành công không chỉ là một thủ thuật đơn lẻ. Đó là cả một quá trình từ chẩn đoán, lập kế hoạch đến theo dõi lâu dài.",
      },
      situations: {
        title: "Những Điều Này Có Quen Thuộc Với Bạn?",
        intro:
          "Nhiều người đã quen với tình trạng mất răng hoặc hàm giả không còn thoải mái trong nhiều năm. Cho đến khi việc ăn uống, giao tiếp và sinh hoạt hàng ngày bắt đầu trở nên khó khăn hơn. Bạn không cần phải quyết định ngay hôm nay. Điều quan trọng trước tiên là hiểu rõ tình trạng hiện tại của mình.",
        cards: [
          {
            title: "Mất Một Hoặc Nhiều Răng",
            text: "Có những thay đổi diễn ra dần dần đến mức bạn không còn để ý, như nhai một bên hoặc ít cười hơn trước.",
          },
          {
            title: "Hàm Giả Không Còn Thoải Mái",
            text: "Bạn có thể luôn phải để ý đến hàm giả mỗi khi ăn uống hoặc trò chuyện.",
          },
          {
            title: "Nhiều Răng Đang Dần Mất Chức Năng",
            text: "Những vấn đề tích lũy qua nhiều năm có thể khiến bạn không biết nên bắt đầu từ đâu.",
          },
          {
            title: "Mong Muốn Một Giải Pháp Lâu Dài",
            text: "Ăn uống thoải mái hơn. Cười tự nhiên hơn. Và bớt lo lắng về răng mỗi ngày.",
          },
        ],
        cta: "Khám Phá Các Lựa Chọn Điều Trị",
      },
      pathways: {
        title: "Hướng Đi Điều Trị Phù Hợp Với Bạn",
        intro:
          "Không có một hướng điều trị phù hợp cho tất cả mọi người. Mỗi bệnh nhân đều có tình trạng, nhu cầu và mục tiêu khác nhau.",
        cards: [
          {
            title: "Phục Hồi Răng Mất",
            subtitle: "Dành cho trường hợp mất một hoặc nhiều răng",
            text: "Khôi phục chức năng ăn nhai, bảo tồn cấu trúc răng xung quanh và lấy lại sự tự tin bằng giải pháp nâng đỡ trên Implant.",
          },
          {
            title: "Phục Hồi Răng Cố Định",
            subtitle: "Dành cho bệnh nhân muốn thay thế hàm giả tháo lắp",
            text: "Bao gồm các hướng điều trị như All-on-4 và All-on-6 nhằm cải thiện sự ổn định, thoải mái và chất lượng cuộc sống hằng ngày.",
          },
          {
            title: "Phục Hồi Toàn Diện Chức Năng",
            subtitle: "Dành cho ca phức tạp",
            text: "Tiếp cận phục hồi toàn diện cho các trường hợp mất răng nhiều, hư hỏng nặng hoặc sai khớp cắn kéo dài.",
          },
        ],
      },
      journey: {
        title: "Hành Trình Điều Trị Thường Diễn Ra Như Thế Nào?",
        intro:
          "Mỗi bệnh nhân sẽ có một kế hoạch điều trị riêng. Tuy vậy, phần lớn hành trình điều trị thường bắt đầu từ những bước tương tự.",
        steps: [
          {
            step: "Bước 1",
            title: "Trước Khi Đến Việt Nam",
            text: "Gửi thông tin ban đầu, tiền sử răng miệng và X-ray hiện có để được đánh giá sơ bộ.",
          },
          {
            step: "Bước 2",
            title: "Thăm Khám & Lập Kế Hoạch",
            text: "Thăm khám chi tiết, chụp phim và xây dựng kế hoạch điều trị cá nhân hóa.",
          },
          {
            step: "Bước 3",
            title: "Điều Trị Tại Việt Nam",
            text: "Thực hiện điều trị theo đúng kế hoạch đã thống nhất.",
          },
          {
            step: "Bước 4",
            title: "Hồi Phục & Theo Dõi",
            text: "Được hướng dẫn chăm sóc và hỗ trợ trong suốt quá trình hồi phục.",
          },
          {
            step: "Bước 5",
            title: "Duy Trì Lâu Dài",
            text: "Đồng hành để duy trì kết quả điều trị và sức khỏe răng miệng lâu dài.",
          },
        ],
        cta: "Gửi X-ray Để Được Đánh Giá Ban Đầu",
      },
      patientJourneys: {
        title: "Những Ca Điều Trị Tiêu Biểu",
        intro:
          "Mỗi bệnh nhân đều có một câu chuyện riêng. Những ca điều trị dưới đây cho thấy sự khác biệt mà một kế hoạch điều trị phù hợp có thể mang lại.",
        featured: {
          tag: "Ca nổi bật",
          title: "Trở Về Cuộc Sống Tự Tin",
          subtitle: "Phục hồi toàn hàm",
          country: "Hoa Kỳ",
        },
        supporting: [
          {
            title: "Thoát Khỏi Nỗi Lo Hàm Giả Nhiều Năm",
            subtitle: "Phục hồi All-on-4",
            country: "Canada",
          },
          {
            title: "Phục Hồi Răng Mất Trước Khi Quay Lại Công Việc",
            subtitle: "Implant đơn lẻ",
            country: "Trung Quốc",
          },
        ],
        cta: "Xem Các Hành Trình Điều Trị",
        privacyNote:
          "Các hành trình điều trị được chia sẻ khi có sự đồng ý và có thể ẩn danh để bảo vệ quyền riêng tư.",
      },
      realJourneys: {
        label: "Hành Trình Thực Tế",
        heading: "Hành Trình Của Bạn Cùng Emis Dental Sẽ Như Thế Nào",
        subheading: "Từ tin nhắn đầu tiên đến chăm sóc lâu dài, đây là cách bệnh nhân trải nghiệm Emis Dental.",
        pic: [
          { title: "Tư Vấn Trực Tuyến", description: "Bạn chia sẻ tình trạng, ảnh hoặc X-ray. Chúng tôi thảo luận về mục tiêu và đưa ra kế hoạch trung thực, trước khi bạn đặt lịch hẹn." },
          { title: "Đánh Giá Y Tế & Lập Kế Hoạch", description: "Đội ngũ xem xét toàn bộ hồ sơ và xây dựng lịch trình phù hợp để tận dụng tối đa thời gian của bạn tại Việt Nam." },
          { title: "Chào Mừng Đến Sài Gòn", description: "Đón sân bay, hỗ trợ khách sạn và định hướng. Chúng tôi đảm bảo chuyến đến của bạn diễn ra suôn sẻ và thoải mái." },
          { title: "Điều Trị & Chăm Sóc Sau Điều Trị", description: "Quy trình được thực hiện chính xác. Chúng tôi theo dõi qua chat và phối hợp với nha sĩ địa phương của bạn tại quê nhà." },
        ],
      },
      international: {
        title: "Dành Cho Việt Kiều & Bệnh Nhân Quốc Tế",
        intro:
          "Điều trị xa nơi sinh sống có thể khiến bạn thấy nhiều băn khoăn. Chúng tôi giúp quy trình trở nên rõ ràng, dễ dự đoán và dễ sắp xếp hơn.",
        points: [
          {
            title: "Trước Khi Di Chuyển",
            text: "Tư vấn trực tuyến và đánh giá sơ bộ trước chuyến đi.",
          },
          {
            title: "Lập Kế Hoạch Cá Nhân Hóa",
            text: "Xây dựng theo quỹ thời gian lưu trú, mục tiêu điều trị và yêu cầu lâm sàng.",
          },
          {
            title: "Trong Quá Trình Điều Trị",
            text: "Sắp xếp lịch hẹn và hỗ trợ xuyên suốt thời gian bạn ở Việt Nam.",
          },
          {
            title: "Sau Khi Trở Về Nước",
            text: "Theo dõi và hướng dẫn hồi phục từ xa.",
          },
          {
            title: "Hỗ Trợ Giao Tiếp",
            text: "Bệnh nhân có thể yêu cầu hỗ trợ giao tiếp bằng ngôn ngữ phù hợp khi có thể.",
          },
        ],
        cta: "Tìm Hiểu Về Hỗ Trợ Bệnh Nhân Quốc Tế",
      },
      faq: {
        title: "Những Câu Hỏi Bệnh Nhân Thường Quan Tâm",
        items: [
          {
            question: "Tôi có thể xác minh bằng cấp và giấy phép hành nghề của bác sĩ điều trị không?",
            answer:
              (SHOW_DR_TU ? "Hoàn toàn có. Emis Dental đề cao sự minh bạch. Bác sĩ của chúng tôi có giấy phép hành nghề hợp lệ, được đào tạo từ các cơ sở uy tín tại Hoa Kỳ và trường đại học y khoa hàng đầu Việt Nam. Bệnh nhân có thể yêu cầu xác minh giấy phép hành nghề, bằng cấp chuyên môn và năng lực lâm sàng trước khi điều trị." : "Có. Bạn có thể yêu cầu xác minh giấy phép hành nghề, bằng cấp chuyên môn và năng lực lâm sàng của bác sĩ điều trị trước khi bắt đầu."),
          },
          {
            question: "Emis Dental có hỗ trợ sắp xếp chuyến đi điều trị tại Việt Nam không?",
            answer:
              "Có. Chúng tôi hiểu việc đi nước ngoài để điều trị có thể khiến bạn áp lực, vì vậy Emis Dental cung cấp hỗ trợ cá nhân hóa từ đầu đến cuối. Từ tư vấn ban đầu, đội ngũ sẽ hỗ trợ điều phối lịch điều trị, chuẩn bị chuyến đi, đón sân bay, chỗ ở gần phòng khám trung tâm, lịch hẹn hằng ngày, bữa ăn trong giai đoạn hồi phục, hướng dẫn dùng thuốc và hỗ trợ sau điều trị. Bạn sẽ có một đầu mối liên hệ xuyên suốt hành trình để đảm bảo trải nghiệm thuận lợi, an tâm và thoải mái.",
          },
          {
            question: "Tôi cần chuẩn bị gì trước khi đến Emis Dental?",
            answer:
              "Để lập kế hoạch điều trị hiệu quả, bạn nên chuẩn bị phim CBCT gần nhất (nếu có), kết quả xét nghiệm máu gần đây và thông tin y khoa gồm bệnh nền, dị ứng, thuốc đang dùng, điều trị nha khoa hoặc implant trước đó. Nếu chưa có hồ sơ, đội ngũ của chúng tôi sẽ hỗ trợ thực hiện các đánh giá cần thiết khi bạn đến và hướng dẫn từng bước. Với bệnh nhân quốc tế, nên đặt vé sau khi xác nhận lịch điều trị, dự trù thời gian hồi phục phù hợp, mang theo danh sách thuốc đang dùng và có bảo hiểm du lịch khi cần.",
          },
        ],
        cta: "Xem Thêm Câu Hỏi Thường Gặp",
      },
      finalCta: {
        title: "Cho chúng tôi biết tình trạng răng của bạn",
        description:
          "Mô tả vấn đề bạn đang gặp và thời gian có thể đến khám. Nếu muốn trao đổi bằng tiếng Trung, hãy nhắn để gặp BS Long.",
        importantNote:
          "Đánh giá sơ bộ giúp chúng tôi hiểu rõ hơn về tình trạng của bạn. Kế hoạch điều trị cuối cùng cần được xác nhận qua thăm khám trực tiếp và chẩn đoán hình ảnh đầy đủ.",
      },
    },
    locationTitle: "Vị Trí Của Chúng Tôi",
    address: "62B Phạm Ngọc Thạch, Phường Xuân Hòa, Thành phố Hồ Chí Minh",
    metaTitle: "Dịch Vụ Nha Khoa Chất Lượng Tại TP.HCM | Nha Khoa Tổng Quát & Thẩm Mỹ",
    metaDescription: "Dịch vụ nha khoa chuyên nghiệp bao gồm cấy ghép implant, mão sứ, Invisalign tại TP.HCM. Đặt lịch hẹn ngay hôm nay.",
    homepageV2Legacy: {
      metaTitle: "Chuyên Sâu Implant & Phục Hồi Toàn Hàm | Emis Dental",
      metaDescription: "Giúp Việt kiều và bệnh nhân quốc tế khôi phục khả năng ăn nhai, sự tự tin và chất lượng cuộc sống thông qua implant và phục hồi toàn hàm.",
      hero: {
        title: "Chuyên Sâu Implant & Phục Hồi Toàn Hàm",
        subtitle: "Giúp Việt kiều và bệnh nhân quốc tế khôi phục khả năng ăn nhai, sự tự tin và chất lượng cuộc sống thông qua các giải pháp Implant và phục hồi toàn hàm được xây dựng riêng cho từng bệnh nhân.",
        description: "Dù bạn đang mất một răng, nhiều răng hay gặp những vấn đề phức tạp hơn, chúng tôi muốn giúp bạn hiểu rõ tình trạng của mình trước khi đưa ra quyết định điều trị.",
        highlights: [
          "Chuyên sâu Implant",
          "Phục hồi toàn hàm",
          "Đánh giá và lập kế hoạch điều trị cẩn thận",
          "Hỗ trợ bệnh nhân quốc tế"
        ],
        primaryCta: "Gửi X-ray của bạn",
        secondaryCta: "Kết nối với đội ngũ Emis Dental",
        trustStatement: (SHOW_DR_TU ? "Đội ngũ chuyên sâu Implant của Emis Dental có bác sĩ phẫu thuật Răng Hàm Mặt hiện đang công tác tại Bệnh viện Răng Hàm Mặt TP.HCM." : "Kế hoạch điều trị cân nhắc sức khỏe răng miệng, nhu cầu và mục tiêu lâu dài của từng bệnh nhân.")
      },
      confidence: {
        title: "Vì Sao Nhiều Bệnh Nhân Chọn Emis Dental?",
        intro: "Điều trị Implant thường là một quyết định lớn.",
        cards: [
          {
            title: "Chuyên Sâu Implant & Phục Hồi Toàn Hàm",
            text: "Tập trung vào các giải pháp giúp khôi phục khả năng ăn nhai, sự ổn định và chất lượng cuộc sống lâu dài."
          },
          {
            title: "Kế Hoạch Điều Trị Rõ Ràng",
            text: "Mỗi trường hợp đều được đánh giá kỹ lưỡng trước khi xây dựng kế hoạch điều trị phù hợp."
          },
          {
            title: "Hỗ Trợ Bệnh Nhân Quốc Tế",
            text: "Đồng hành từ giai đoạn tư vấn ban đầu cho đến sau khi bệnh nhân trở về nước."
          },
          {
            title: "Giao Tiếp Minh Bạch",
            text: "Giúp bệnh nhân hiểu rõ các lựa chọn điều trị và hành trình phía trước."
          }
        ]
      },
      doctors: {
        title: "Đội Ngũ Bác Sĩ Emis Dental",
        intro: "Một ca Implant hay phục hồi toàn hàm thành công không chỉ là một thủ thuật đơn lẻ. Đó là cả một quá trình từ chẩn đoán, lập kế hoạch đến theo dõi lâu dài.",
        cards: [
          {
            name: SHOW_DR_TU ? "BS. CKI Trần Minh Tú" : "Đội ngũ Emis Dental",
            role: SHOW_DR_TU ? "Phẫu thuật viên Răng Hàm Mặt" : "Đội ngũ chăm sóc nha khoa",
            focus: SHOW_DR_TU ? "Phẫu thuật Implant • Tiểu phẫu Răng Hàm Mặt • Phục hồi toàn hàm" : "Implant • Phục hồi răng • Lập kế hoạch điều trị",
            summary: SHOW_DR_TU ? "Hiện đang công tác tại Bệnh viện Răng Hàm Mặt TP.HCM và Emis Dental." : "Việc chăm sóc bắt đầu bằng đánh giá nhu cầu và các phương án điều trị của từng bệnh nhân.",
            languages: "Tiếng Việt • Tiếng Anh"
          }
        ],
      },
      situations: {
        title: "Những Điều Này Có Quen Thuộc Với Bạn?",
        intro: "Nhiều người đã quen với tình trạng mất răng hoặc hàm giả không còn thoải mái trong nhiều năm. Cho đến khi việc ăn uống, giao tiếp và sinh hoạt hàng ngày bắt đầu trở nên khó khăn hơn. Bạn không cần phải quyết định ngay hôm nay. Điều quan trọng trước tiên là hiểu rõ tình trạng hiện tại của mình.",
        cards: [
          {
            title: "Mất Một Hoặc Nhiều Răng",
            text: "Có những thay đổi diễn ra dần dần đến mức bạn không còn để ý, như nhai một bên hoặc ít cười hơn trước."
          },
          {
            title: "Hàm Giả Không Còn Thoải Mái",
            text: "Bạn có thể luôn phải để ý đến hàm giả mỗi khi ăn uống hoặc trò chuyện."
          },
          {
            title: "Nhiều Răng Đang Dần Mất Chức Năng",
            text: "Những vấn đề tích lũy qua nhiều năm có thể khiến bạn không biết nên bắt đầu từ đâu."
          },
          {
            title: "Mong Muốn Một Giải Pháp Lâu Dài",
            text: "Ăn uống thoải mái hơn. Cười tự nhiên hơn. Và bớt lo lắng về răng mỗi ngày."
          }
        ],
        cta: "Khám Phá Các Lựa Chọn Điều Trị"
      },
      pathways: {
        title: "Hướng Đi Điều Trị Phù Hợp Với Bạn",
        intro: "Không có một hướng điều trị phù hợp cho tất cả mọi người. Mỗi bệnh nhân đều có tình trạng, nhu cầu và mục tiêu khác nhau.",
        cards: [
          {
            title: "Phục Hồi Răng Mất",
            subtitle: "Dành cho trường hợp mất một hoặc nhiều răng.",
            text: "Khôi phục chức năng ăn nhai, bảo tồn cấu trúc nâng đỡ và lấy lại sự tự tin với giải pháp phục hồi trên Implant."
          },
          {
            title: "Phục Hồi Răng Cố Định",
            subtitle: "Dành cho bệnh nhân muốn thay thế hàm giả tháo lắp.",
            text: "Bao gồm các hướng điều trị như All-on-4 và All-on-6 để cải thiện độ ổn định, sự thoải mái và chất lượng sống hằng ngày."
          },
          {
            title: "Phục Hồi Toàn Diện Chức Năng",
            subtitle: "Dành cho các trường hợp phức tạp.",
            text: "Hướng phục hồi toàn diện tập trung vào độ ổn định lâu dài, sự thoải mái và chất lượng cuộc sống."
          }
        ]
      },
      journey: {
        title: "Hành Trình Điều Trị Có Thể Diễn Ra Như Thế Nào?",
        intro: "Mỗi bệnh nhân sẽ có một kế hoạch riêng, nhưng phần lớn hành trình thường bắt đầu từ những bước tương tự.",
        steps: [
          {
            step: "Bước 1",
            title: "Trước Khi Đến Việt Nam",
            text: "Chia sẻ vấn đề bạn đang gặp, tiền sử điều trị và các phim X-ray hiện có để được đánh giá ban đầu."
          },
          {
            step: "Bước 2",
            title: "Thăm Khám & Lập Kế Hoạch",
            text: "Thăm khám chi tiết, chụp phim và xây dựng kế hoạch điều trị phù hợp."
          },
          {
            step: "Bước 3",
            title: "Điều Trị Tại Việt Nam",
            text: "Tiến hành điều trị theo kế hoạch đã cá nhân hóa cho bạn."
          },
          {
            step: "Bước 4",
            title: "Hồi Phục & Theo Dõi",
            text: "Hướng dẫn chăm sóc và duy trì liên lạc trong suốt giai đoạn hồi phục."
          },
          {
            step: "Bước 5",
            title: "Duy Trì Kết Quả Lâu Dài",
            text: "Đồng hành để duy trì kết quả điều trị và sức khỏe răng miệng về lâu dài."
          }
        ],
        cta: "Gửi X-ray Để Được Đánh Giá Ban Đầu"
      },
      patientJourneys: {
        title: "Những Hành Trình Điều Trị Thực Tế",
        intro: "Đằng sau mỗi nụ cười được phục hồi là một tình trạng ban đầu và một mục tiêu khác nhau. Những hành trình dưới đây cho thấy cách kế hoạch phù hợp và theo dõi lâu dài tạo nên khác biệt.",
        featured: {
          tag: "Ca tiêu biểu",
          title: "Trở Về Cuộc Sống Với Sự Tự Tin",
          subtitle: "Phục hồi toàn hàm",
          country: "Hoa Kỳ"
        },
        supporting: [
          {
            title: "Giải Quyết Nỗi Lo Hàm Giả Kéo Dài",
            subtitle: "Phục hồi All-on-4",
            country: "Canada"
          },
          {
            title: "Phục Hồi Răng Mất Trước Khi Trở Lại Công Việc",
            subtitle: "Implant đơn lẻ",
            country: "Trung Quốc"
          }
        ],
        cta: "Xem Các Hành Trình Điều Trị",
        privacyNote: "Các hành trình điều trị được chia sẻ khi có sự đồng thuận và có thể ẩn danh để bảo vệ quyền riêng tư của bệnh nhân."
      },
      international: {
        title: "Dành Cho Việt Kiều & Bệnh Nhân Quốc Tế",
        intro: "Điều trị xa nơi sinh sống có thể tạo ra nhiều băn khoăn. Chúng tôi cố gắng giúp quá trình này trở nên rõ ràng, dễ theo dõi và chủ động hơn nhờ kế hoạch cá nhân hóa và hỗ trợ liên tục.",
        points: [
          {
            title: "Trước Khi Di Chuyển",
            text: "Tư vấn trực tuyến và đánh giá sơ bộ hồ sơ."
          },
          {
            title: "Lập Kế Hoạch Theo Thời Gian Lưu Trú",
            text: "Xây dựng kế hoạch theo quỹ thời gian, mục tiêu điều trị và tình trạng lâm sàng của bạn."
          },
          {
            title: "Trong Quá Trình Điều Trị",
            text: "Điều phối lịch hẹn và hỗ trợ xuyên suốt thời gian bạn ở Việt Nam."
          },
          {
            title: "Sau Khi Trở Về Nước",
            text: "Duy trì trao đổi và hướng dẫn phục hồi sau điều trị."
          },
          {
            title: "Hỗ Trợ Giao Tiếp Đa Ngôn Ngữ",
            text: "Bệnh nhân có thể yêu cầu hỗ trợ giao tiếp bằng ngôn ngữ phù hợp trong khả năng của chúng tôi."
          }
        ],
        cta: "Tìm Hiểu Hỗ Trợ Bệnh Nhân Quốc Tế"
      },
      faq: {
        title: "Những Câu Hỏi Bệnh Nhân Thường Quan Tâm",
        items: [
          {
            question: "Điều trị Implant có đau không?",
            answer: "Quy trình được xây dựng với gây tê, kế hoạch điều trị rõ ràng và hướng dẫn sau điều trị để giảm khó chịu tối đa."
          },
          {
            question: "Thời gian điều trị Implant kéo dài bao lâu?",
            answer: "Thời gian điều trị phụ thuộc vào tình trạng răng hàm, mục tiêu phục hồi và đáp ứng lành thương của từng bệnh nhân."
          },
          {
            question: "Tôi cần ở Việt Nam bao lâu?",
            answer: "Thời gian lưu trú được đề xuất dựa trên mức độ phức tạp của ca điều trị và kế hoạch phục hồi cụ thể."
          },
          {
            question: "Tôi có thể bắt đầu từ khi còn ở nước ngoài không?",
            answer: "Có. Bạn có thể bắt đầu bằng tư vấn và đánh giá sơ bộ từ xa qua hồ sơ và X-ray hiện có."
          },
          {
            question: "Sau khi về nước thì sao?",
            answer: "Đội ngũ tiếp tục hỗ trợ theo dõi, hướng dẫn chăm sóc và duy trì liên lạc trong giai đoạn hồi phục."
          },
          {
            question: "Nếu tôi không nói tiếng Việt hoặc tiếng Anh thì sao?",
            answer: "Chúng tôi có thể hỗ trợ giao tiếp qua nhân sự đa ngôn ngữ, phiên dịch và công cụ dịch trong phạm vi phù hợp."
          }
        ],
        cta: "Xem Thêm Câu Hỏi"
      },
      finalCta: {
        title: "Bắt Đầu Bằng Việc Hiểu Rõ Tình Trạng Của Bạn",
        description: "Bạn không cần quyết định điều trị ngay hôm nay. Bước đầu tiên là hiểu rõ tình trạng hiện tại và các lựa chọn phù hợp với mục tiêu của bạn.",
        primaryCta: "Gửi X-ray của bạn",
        secondaryCta: "Kết nối với đội ngũ Emis Dental",
        supportTitle: "Bạn có thể chia sẻ thêm:",
        supportItems: [
          "Quốc gia đang sinh sống",
          "Khoảng thời gian có thể điều trị",
          "Kênh liên hệ ưu tiên",
          "Ngôn ngữ ưu tiên"
        ],
        importantNote: "Đánh giá sơ bộ giúp chúng tôi hiểu rõ hơn tình trạng của bạn. Kế hoạch điều trị cuối cùng cần được xác định sau khi thăm khám trực tiếp và chẩn đoán đầy đủ."
      }
    }
  },

  simplified: {
    heroTitle: "优质牙科护理服务",
    heroHighlight: "牙科",
    heroSubtitle: "体验我们专家团队提供的全面牙科服务。",
    implantIntro: {
      label: "种植牙",
      title: "种植牙是我们的核心专长，以经验为后盾",
      intro:
        "在 Emis Dental，种植牙是我们的核心专长之一，同时我们还提供全面的高级牙科治疗。我们的持证牙医团队，每位均拥有超过 10 年的临床经验，已成功完成数千例种植病例，从单颗种植到全口重建。",
      principles: [
        { title: "严格的医疗规范" },
        { title: "透明的方案与价格" },
        { title: "持证合规的牙医" },
        { title: "国际患者支持" },
      ],
      cta: "了解更多",
    },
    servicesTitle: "口腔健康服务",
    faqTitle: "常见问题",
    faqDescription: "关于诊所、治疗服务和沟通支持的实用解答。",
    faqItems: [
      {
        question: "我可以核实主治牙医的执照与资质吗？",
        answer: "当然可以。Emis Dental 坚持透明沟通。我们的牙医均持有合法执照，并接受过美国知名院校及越南顶尖医科大学的专业培训。患者可在治疗前申请核验执业许可、学历资质与临床资格。"
      },
      {
        question: "Emis Dental 会协助安排我到越南治疗的行程吗？",
        answer: "会。我们理解赴海外就诊可能让人紧张，因此 Emis Dental 提供从前期到后期的一站式个性化行程支持，包括治疗排期、行前准备、机场接送、临近市中心诊所的住宿、每日就诊安排、恢复期餐食、用药指导及术后支持。"
      },
      {
        question: "到访 Emis Dental 前我需要准备什么？",
        answer: "建议准备近期 CBCT（如有）、近期血液检查报告，以及病史信息（慢性病、过敏史、当前用药、既往牙科治疗或种植史）。若资料暂时不全，我们可在到院后协助完成所需检查。国际患者建议在确认治疗日期后再订机票，预留恢复时间，携带用药清单，并视情况准备旅行保险。"
      }
    ],
    serviceSupportTitle: "支持与沟通",
    serviceSupportIntro: "在整个治疗过程中保持顺畅沟通并获得清晰指导。",
    serviceSupportItems: [
      "在线咨询",
      "发送您的 X 光片",
      "WhatsApp 支持",
      "电子邮件支持",
      "治疗时间表",
      "随访支持"
    ],
    serviceSupportDescriptions: [
      "快速联系我们的团队，获取建议与指导。",
      "在线发送影像资料，便于更快评估。",
      "通过 WhatsApp 获取快速答复与预约更新。",
      "通过电子邮件联系团队，进行资料与后续沟通。",
      "清楚了解治疗阶段、复诊次数与预期进展。",
      "在治疗前、中、后都能获得友善支持。"
    ],
    serviceSupportNote: "患者如有需要，可尽量以其 preferred language 获取沟通支持。",
    bookButton: "预约咨询",
    findout: "Find Out More",
    practiceTitle: "我们的诊所实况",
    papersTitle: "标准高质量牙科诊所",
    introTitle: "欢迎来到 Emis Dental",
    shorts: [
      {
        name: "种植牙护理技巧",
        service: "种植牙科",
        text: "学习如何终生维护您的牙科种植体。",
        thumbnail: "/shorts/implant_tips_thumbnail.jpg",
        videoUrl: "https://www.youtube.com/embed/l8EngnXRACI"
      }
    ],
    implantBrandsSectionTitle: "我们的种植体品牌",
    implantBrandsTitles: ["Hiossen Implants", "Osstem Implants", "Straumann Implants", "Implant Biotem", "Implant ETK"],
    implantBrandsDescriptions: [
      "可靠高品质的种植体，骨结合性能出色，修复持久。",
      "创新设计与稳定性，打造耐用自然的牙齿。",
      "全球公认，精确、美观，临床效果优异。",
      "韩国精密工艺，7年质保，具有最佳生物相容性和快速愈合特性。",
      "法国牙科卓越品质，15年质保，以卓越耐用性和骨保存闻名。"
    ],
    services: [
      {
        name: "普通牙科",
        brief: "全面的口腔检查和专业清洁，维护牙齿和牙龈健康。",
        desc: "常规检查和清洁",
        details: "定期检查可早期发现蛀牙、牙裂或感染问题，预防口腔疾病恶化。"
      },
      {
        name: "牙科种植",
        brief: "缺失牙齿的永久解决方案，外观和功能如同天然牙。",
        desc: "缺失牙齿解决方案",
        details: "钛种植体替代缺失牙根，防止骨质流失，同时恢复咀嚼功能和美观笑容。"
      },
      {
        name: "美容牙冠",
        brief: "定制美容牙冠既保护修复受损牙齿，又能提升笑容魅力。",
        desc: "瓷牙覆盖",
        details: "我们的美容牙冠在保护牙齿的同时，能为您打造自然完美的微笑曲线。"
      },
      {
        name: "隐适美",
        brief: "近乎隐形的矫正器，无需金属牙套即可逐渐矫正牙齿。",
        desc: "透明牙齿矫正器",
        details: "可摘戴的透明矫正器舒适美观，不影响正常饮食和口腔清洁。"
      },
      {
        name: "全口4颗种植牙",
        brief: "仅用4颗种植体实现全口牙齿修复，稳定性最佳。",
        desc: "用4颗种植体固定全口义齿",
        details: "四颗种植体支撑整排牙齿，特别适合骨量不足无需植骨的患者。"
      },
      {
        name: "智齿拔除",
        brief: "安全无痛拔除问题智齿，预防未来并发症。",
        desc: "安全拔除智齿",
        details: "专业拔除阻生或问题智齿，避免疼痛感染和邻牙损伤。"
      },
      {
        name: "牙齿美白",
        brief: "专业治疗去除牙渍，让笑容亮白数度。",
        desc: "焕亮您的笑容",
        details: "安全有效的美白治疗显著去除牙渍，展现更明亮的自信笑容。"
      },
      {
        name: "根管治疗",
        brief: "缓解疼痛的治疗方案，挽救感染牙齿免于拔除。",
        desc: "牙髓感染的内科治疗",
        details: "清除感染牙髓保留天然牙，通常后续安装牙冠提供长期保护。"
      }
    ],
    locationTitle: "我们的位置",
    address: "越南胡志明市第三郡第六坊范玉石街62B号",
    metaTitle: "胡志明市优质牙科服务 | 普通牙科与美容牙科",
    metaDescription: "专业牙科服务包括种植牙、牙冠、隐适美矫正等。立即预约，享受优质牙科护理。"
  },
  korean: {
    heroTitle: "프리미엄 치과 진료",
    heroHighlight: "치과",
    heroSubtitle: "전문가 팀과 함께하는 종합 치과 서비스를 경험해보세요.",
    implantIntro: {
      label: "치과 임플란트",
      title: "경험으로 덻받침되는 핵심 임플란트 전문성",
      intro:
        "Emis Dental에서 치과 임플란트는 다양한 첨단 치과 치료와 더불어 저희의 핵심 전문 분야 중 하나입니다. 각각 10년 이상의 경력을 갖춘 인증 치과의사 팀이 단일 임플란트부터 전악 재건까지 수천 건의 임플란트 사례를 성공적으로 치료해 왔습니다.",
      principles: [
        { title: "엄격한 의료 프로토콜" },
        { title: "투명한 치료 계획과 비용" },
        { title: "정식 면허 및 인증 치과의사" },
        { title: "국제 환자 지원" },
      ],
      cta: "더 보기",
    },
    servicesTitle: "구강 건강 서비스",
    faqTitle: "자주 묻는 질문",
    faqDescription: "클리닉, 치료 서비스, 소통 지원에 대한 실질적인 답변입니다.",
    faqItems: [
      {
        question: "담당 치과의사의 면허와 자격을 확인할 수 있나요?",
        answer: "물론입니다. Emis Dental은 투명한 진료를 중요하게 생각합니다. 저희 의료진은 정식 면허를 보유하고 있으며 미국의 주요 교육기관과 베트남 최고 수준의 의과대학에서 교육을 받았습니다. 치료 전 면허, 학력, 임상 자격 확인을 요청하실 수 있습니다."
      },
      {
        question: "Emis Dental이 베트남 치료 여행 일정도 도와주나요?",
        answer: "네. 해외 치료가 부담스럽게 느껴질 수 있다는 점을 잘 알기 때문에, Emis Dental은 처음부터 끝까지 맞춤형 여행/치료 지원을 제공합니다. 치료 일정 조율, 출국 준비, 공항 이동, 도심 클리닉 인근 숙소, 일일 진료 일정, 회복기 식사, 복약 안내, 치료 후 지원까지 도와드립니다."
      },
      {
        question: "Emis Dental 방문 전에 무엇을 준비해야 하나요?",
        answer: "가능하다면 최근 CBCT, 최근 혈액검사 결과, 그리고 기저질환, 알레르기, 복용 약물, 과거 치과 치료/임플란트 이력을 준비해 주세요. 자료가 없어도 도착 후 필요한 검사를 도와드립니다. 해외 환자는 치료 일정 확정 후 항공권 예약, 충분한 회복 기간 확보, 복용약 목록 지참, 필요 시 여행자 보험 준비를 권장합니다."
      }
    ],
    serviceSupportTitle: "지원 및 소통",
    serviceSupportIntro: "치료 과정 전반에 걸쳐 쉬운 소통과 명확한 안내를 제공합니다.",
    serviceSupportItems: [
      "온라인 상담",
      "X-ray 보내기",
      "WhatsApp 지원",
      "이메일 지원",
      "치료 일정",
      "추후 관리 지원"
    ],
    serviceSupportDescriptions: [
      "빠르게 팀과 연결해 상담과 안내를 받아보세요.",
      "X-ray를 온라인으로 보내 더 빠른 평가를 받으세요.",
      "WhatsApp으로 빠른 답변과 예약 업데이트를 받아보세요.",
      "이메일로 문의 및 서류 공유, 사후 질문을 진행할 수 있습니다.",
      "치료 단계, 방문 일정, 예상 진행을 명확히 확인하세요.",
      "치료 전, 중, 후에 친절한 지원을 받으실 수 있습니다."
    ],
    serviceSupportNote: "환자는 가능한 경우 선호 언어로 의사소통 지원을 요청할 수 있습니다.",
    bookButton: "상담 예약",
    findout: "자세히 보기",
    practiceTitle: "우리의 진료 현장",
    papersTitle: "표준 품질 치과",
    introTitle: "Emis Dental에 오신 것을 환영합니다",
    shorts: [
      {
        name: "임플란트 관리 팁",
        service: "임플란트 치과",
        text: "임플란트를 평생 유지하는 방법을 배워보세요.",
        thumbnail: "/shorts/implant_tips_thumbnail.jpg",
        videoUrl: "https://www.youtube.com/embed/l8EngnXRACI"
      }
    ],
    implantBrandsSectionTitle: "우리의 임플란트 브랜드",
    implantBrandsTitles: ["Hiossen Implants", "Osstem Implants", "Straumann Implants", "Implant Biotem", "Implant ETK"],
    implantBrandsDescriptions: [
      "신뢰할 수 있고 고품질의 임플란트로 뛰어난 골융합과 장기적인 치아 복원을 제공합니다.",
      "혁신적인 설계와 안정성으로 자연스럽고 내구성 있는 치아를 제공합니다.",
      "정밀함, 심미성, 뛰어난 임상 결과로 전 세계적으로 인정받았습니다.",
      "7년 보증의 한국 정밀 공학, 최적의 생체 적합성과 빠른 치유 기능을 갖췄습니다.",
      "15년 보증의 프랑스 치과 기술, 뛰어난 내구성과 골 보존으로 유명합니다."
    ],
    services: [
      {
        name: "일반 치과",
        brief: "정기 구강 검사와 전문적인 세척으로 치아와 잇몸 건강을 유지합니다.",
        desc: "정기적인 검사 및 세척",
        details: "정기 검진은 충치, 균열, 감염을 조기에 발견하여 심각해지기 전에 예방할 수 있습니다."
      },
      {
        name: "치과 임플란트",
        brief: "자연 치아처럼 보이고 기능하는 영구적인 결손 치아 해결책입니다.",
        desc: "결손 치아 해결책",
        details: "티타늄 임플란트는 치아 뿌리를 대체하여 뼈 손실을 방지하고 외모와 씹는 기능을 복원합니다."
      },
      {
        name: "심미용 치관",
        brief: "손상된 치아를 보호하고 복원하며, 미소를 아름답게 해주는 맞춤형 도재 크라운.",
        desc: "자연스러운 도재 크라운",
        details: "치아를 강화하면서 자연스럽고 매력적인 외모를 제공합니다. 미소와 완벽하게 어울리도록 설계됩니다."
      },
      {
        name: "인비절라인",
        brief: "금속 교정기 없이 점진적으로 치아를 교정하는 거의 보이지 않는 투명 교정기.",
        desc: "투명 치아 교정기",
        details: "탈부착이 가능한 투명 교정기는 기존 교정기보다 더 편안하며 식사 및 양치도 용이합니다."
      },
      {
        name: "올온포 임플란트",
        brief: "4개의 전략적인 임플란트만으로 전체 치열 복원이 가능합니다.",
        desc: "4개의 임플란트로 전체 틀니 고정",
        details: "4개의 임플란트가 전체 치아를 지지하여 뼈 손실이 있는 환자에게도 안전하고 영구적인 해결책을 제공합니다."
      },
      {
        name: "사랑니 발치",
        brief: "미래 합병증을 예방하기 위한 안전하고 편안한 사랑니 발치.",
        desc: "사랑니 안전 발치",
        details: "문제성 사랑니를 조심스럽게 발치하여 통증, 감염, 인접 치아 손상을 예방합니다."
      },
      {
        name: "치아 미백",
        brief: "전문적인 치료로 착색을 제거하고 여러 단계 더 밝은 미소를 만들어줍니다.",
        desc: "미소를 밝게",
        details: "안전한 미백 치료로 눈에 띄게 더 밝고 자신감 있는 미소를 선사합니다."
      },
      {
        name: "신경 치료",
        brief: "감염된 치아를 발치하지 않고 살리는 통증 완화 치료입니다.",
        desc: "감염 치아를 위한 근관 치료",
        details: "감염된 치수 조직을 제거하여 자연 치아를 보존하며, 일반적으로 보호용 크라운을 씌워줍니다."
      }
    ],
    locationTitle: "우리의 위치",
    address: "62B Phạm Ngọc Thạch, Xuân Hòa 동, 호치민시",
    metaTitle: "호치민시 프리미엄 치과 진료 | 일반 및 심미 치과",
    metaDescription: "임플란트, 치관, 인비절라인 등 전문 치과 서비스. 지금 예약하고 프리미엄 치과 진료를 받아보세요."
  },


  traditional: {
    heroTitle: "優質牙科護理服務",
    heroHighlight: "牙科",
    heroSubtitle: "體驗我們專家團隊提供的全面牙科服務。",
    implantIntro: {
      label: "植牙",
      title: "植牙是我們的核心專長，以經驗為後盾",
      intro:
        "在 Emis Dental，植牙是我們的核心專長之一，同時我們也提供全面的進階牙科治療。我們的持證牙醫團隊，每位皆擁有超過 10 年的臨床經驗，已成功完成數千例植牙病例，從單顆植牙到全口重建。",
      principles: [
        { title: "嚴格的醫療規範" },
        { title: "透明的方案與價格" },
        { title: "持證合規的牙醫" },
        { title: "國際患者支援" },
      ],
      cta: "了解更多",
    },
    servicesTitle: "口腔健康服務",
    faqTitle: "常見問題",
    faqDescription: "關於診所、治療服務和溝通支援的實用解答。",
    faqItems: [
      {
        question: "我可以查核主治牙醫的執照與專業資格嗎？",
        answer: "當然可以。Emis Dental 重視透明溝通。我們的牙醫皆具合法執照，並受訓於美國知名院校與越南頂尖醫學大學。患者可於治療前要求查核執業執照、學歷資格與臨床專業證明。"
      },
      {
        question: "Emis Dental 會協助安排我前往越南治療的行程嗎？",
        answer: "會。我們理解跨國就醫可能令人有壓力，因此 Emis Dental 提供從前到後的一站式個人化協助，包含療程排程、行前準備、機場接送、鄰近市中心診所住宿、每日療程安排、恢復期飲食、用藥指引與術後支持。"
      },
      {
        question: "前往 Emis Dental 前我應該準備什麼？",
        answer: "建議準備近期 CBCT（如有）、近期血液檢查報告，以及病史資訊（慢性病、過敏、目前用藥、過往牙科治療或植牙紀錄）。若資料不足，我們可於到院後安排必要檢查。國際患者建議於確認療程日期後再訂機票、預留恢復時間、攜帶用藥清單，並視需要準備旅遊保險。"
      }
    ],
    serviceSupportTitle: "支援與溝通",
    serviceSupportIntro: "在整個治療過程中保持順暢溝通並獲得清晰指導。",
    serviceSupportItems: [
      "線上諮詢",
      "傳送您的 X 光片",
      "WhatsApp 支援",
      "電子郵件支援",
      "治療時間表",
      "追蹤支持"
    ],
    serviceSupportDescriptions: [
      "快速聯繫我們的團隊，獲得建議與指導。",
      "線上傳送影像資料，以便更快完成評估。",
      "透過 WhatsApp 獲得快速回覆與預約更新。",
      "透過電子郵件聯繫團隊，進行資料與後續溝通。",
      "清楚了解治療階段、回診次數與預期進展。",
      "在治療前、中、後皆可獲得貼心支援。"
    ],
    serviceSupportNote: "患者如有需要，可盡量以其偏好的語言獲得溝通支援。",
    bookButton: "預約諮詢",
    findout: "Find Out More",
    practiceTitle: "我們的診所實況",
    papersTitle: "標準高品質牙科診所",
    introTitle: "歡迎來到 Emis Dental",
    shorts: [
      {
        name: "植牙護理技巧",
        service: "植牙牙科",
        text: "學習如何終生維護您的牙科植牙。",
        thumbnail: "/shorts/implant_tips_thumbnail.jpg",
        videoUrl: "https://www.youtube.com/embed/l8EngnXRACI"
      }
    ],
    implantBrandsSectionTitle: "我們的植牙品牌",
    implantBrandsTitles: ["Hiossen Implants", "Osstem Implants", "Straumann Implants", "Implant Biotem", "Implant ETK"],
    implantBrandsDescriptions: [
      "可靠高品質的植牙，骨整合效果出色，修復持久。",
      "創新設計與穩定性，打造耐用自然的牙齒。",
      "全球公認，精準、美觀，臨床效果優異。",
      "韓國精密工藝，7年保固，具有最佳生物相容性和快速癒合特性。",
      "法國牙科卓越品質，15年保固，以卓越耐用性和骨保存聞名。"
    ],
    services: [
      {
        name: "普通牙科",
        brief: "全面口腔檢查和專業清潔，維護牙齒和牙齦健康。",
        desc: "常規檢查和清潔",
        details: "定期檢查可早期發現蛀牙、牙裂或感染問題，預防口腔疾病惡化。"
      },
      {
        name: "牙科種植",
        brief: "缺失牙齒的永久解決方案，外觀和功能如同天然牙。",
        desc: "缺失牙齒解決方案",
        details: "鈦種植體替代缺失牙根，防止骨質流失，同時恢復咀嚼功能和美觀笑容。"
      },
      {
        name: "美容牙冠",
        brief: "定制美容牙冠既保護修復受損牙齒，又能提升笑容魅力。",
        desc: "瓷牙覆蓋",
        details: "我們的美容牙冠在保護牙齒的同時，能為您打造自然完美的微笑曲線。"
      },
      {
        name: "隱適美",
        brief: "近乎隱形的矯正器，無需金屬牙套即可逐漸矯正牙齒。",
        desc: "透明牙齒矯正器",
        details: "可摘戴的透明矯正器舒適美觀，不影響正常飲食和口腔清潔。"
      },
      {
        name: "全口4顆種植牙",
        brief: "僅用4顆種植體實現全口牙齒修復，穩定性最佳。",
        desc: "用4顆種植體固定全口義齒",
        details: "四顆種植體支撐整排牙齒，特別適合骨量不足無需植骨的患者。"
      },
      {
        name: "智齒拔除",
        brief: "安全無痛拔除問題智齒，預防未來併發症。",
        desc: "安全拔除智齒",
        details: "專業拔除阻生或問題智齒，避免疼痛感染和鄰牙損傷。"
      },
      {
        name: "牙齒美白",
        brief: "專業治療去除牙漬，讓笑容亮白數度。",
        desc: "煥亮您的笑容",
        details: "安全有效的美白治療顯著去除牙漬，展現更明亮的自信笑容。"
      },
      {
        name: "根管治療",
        brief: "緩解疼痛的治療方案，挽救感染牙齒免於拔除。",
        desc: "牙髓感染的內科治療",
        details: "清除感染牙髓保留天然牙，通常後續安裝牙冠提供長期保護。"
      }
    ],
    locationTitle: "我們的位置",
    address: "越南胡志明市第三郡第六坊范玉石街62B號",
    metaTitle: "胡志明市優質牙科服務 | 普通牙科與美容牙科",
    metaDescription: "專業牙科服務包括種植牙、牙冠、隱適美矯正等。立即預約，享受優質牙科護理。"
  },

  french: {
    heroTitle: "Soins Dentaires Premium",
    heroHighlight: "Dentaires",
    heroSubtitle: "Découvrez des services dentaires complets avec notre équipe d'experts.",
    implantIntro: {
      label: "Implant dentaire",
      title: "Une spécialité implantaire centrale, fondée sur l'expérience",
      intro:
        "Chez Emis Dental, les implants dentaires constituent l'une de nos spécialités centrales, aux côtés d'une gamme complète de traitements dentaires avancés. Notre équipe de dentistes certifiés, chacun comptant plus de 10 ans d'expérience, a traité avec succès des milliers de cas d'implants, de l'implant unitaire à la réhabilitation complète.",
      principles: [
        { title: "Protocoles médicaux stricts" },
        { title: "Plans et tarifs transparents" },
        { title: "Dentistes licenciés et certifiés" },
        { title: "Soutien aux patients internationaux" },
      ],
      cta: "Voir plus",
    },
    servicesTitle: "SERVICES DE SANTÉ BUCCO-DENTAIRE",
    faqTitle: "Questions Fréquemment Posées",
    faqDescription: "Des réponses utiles sur notre clinique, nos traitements et notre accompagnement de communication.",
    faqItems: [
      {
        question: "Puis-je vérifier les diplômes et autorisations d'exercice de mon dentiste traitant ?",
        answer: (SHOW_DR_TU ? "Absolument. Emis Dental privilégie la transparence. Nos dentistes sont des praticiens autorisés, formés dans des institutions de référence aux États-Unis et dans l'université de médecine la mieux classée du Vietnam. Les patients peuvent demander la vérification des licences, qualifications et compétences cliniques avant de commencer le traitement." : "Oui. Vous pouvez demander à vérifier l’autorisation d’exercer, les qualifications et les compétences cliniques du dentiste traitant avant de commencer les soins.")
      },
      {
        question: "Emis Dental peut-il m'aider à organiser mon voyage de traitement au Vietnam ?",
        answer: "Oui. Nous savons qu'un traitement dentaire à l'étranger peut être stressant. Emis Dental propose donc un accompagnement personnalisé de bout en bout: planification des soins, préparation du voyage, transferts aéroport, hébergement proche de la clinique, rendez-vous quotidiens, repas pendant la récupération, conseils médicamenteux et suivi post-traitement."
      },
      {
        question: "Que dois-je préparer avant de venir chez Emis Dental ?",
        answer: "Pour planifier votre traitement efficacement, nous recommandons un CBCT récent (si disponible), des analyses sanguines récentes et vos informations médicales (antécédents, allergies, traitements en cours, soins dentaires ou implants antérieurs). Si vous n'avez pas ces documents, notre équipe peut organiser les examens nécessaires à votre arrivée. Pour les patients internationaux, il est conseillé de réserver les vols après confirmation des dates, de prévoir un temps de récupération suffisant, d'apporter la liste des médicaments et de disposer d'une assurance voyage si nécessaire."
      }
    ],
    serviceSupportTitle: "Support & Communication",
    serviceSupportIntro: "Une communication fluide et des conseils clairs tout au long de votre parcours de soins.",
    serviceSupportItems: [
      "Consultation en ligne",
      "Envoyez votre radiographie",
      "Support WhatsApp",
      "Support par e-mail",
      "Déroulé du traitement",
      "Accompagnement de suivi"
    ],
    serviceSupportDescriptions: [
      "Contactez rapidement notre équipe pour des conseils et une orientation.",
      "Partagez votre radiographie en ligne pour une évaluation plus rapide.",
      "Recevez des réponses rapides et des mises à jour de rendez-vous via WhatsApp.",
      "Échangez avec notre équipe par e-mail pour le suivi et les documents.",
      "Comprenez les étapes, les visites prévues et la progression attendue de vos soins.",
      "Bénéficiez d'un accompagnement attentionné avant, pendant et après le traitement."
    ],
    serviceSupportNote: "Les patients peuvent demander un soutien de communication dans leur langue préférée si possible.",
    bookButton: "Prendre Rendez-vous",
    findout: "Find Out More",
    practiceTitle: "Notre Pratique en Action",
    papersTitle: "Clinique Dentaire de Qualité Standard",
    introTitle: "Bienvenue chez Emis Dental",
    shorts: [
      {
        name: "Conseils pour les Implants",
        service: "Dentisterie Implant",
        text: "Apprenez à entretenir vos implants dentaires toute votre vie.",
        thumbnail: "/shorts/implant_tips_thumbnail.jpg",
        videoUrl: "https://www.youtube.com/embed/l8EngnXRACI"
      }
    ],
    implantBrandsSectionTitle: "Nos Marques d'Implants",
    implantBrandsTitles: ["Hiossen Implants", "Osstem Implants", "Straumann Implants", "Implant Biotem", "Implant ETK"],
    implantBrandsDescriptions: [
      "Implants fiables et de haute qualité avec une excellente intégration pour des restaurations durables.",
      "Design innovant et stabilité pour des dents durables et naturelles.",
      "Reconnu mondialement pour sa précision, son esthétique et ses résultats cliniques supérieurs.",
      "Ingénierie coréenne de précision avec garantie de 7 ans, biocompatibilité optimale et cicatrisation rapide.",
      "Excellence dentaire française avec garantie de 15 ans, réputée pour sa durabilité exceptionnelle et préservation osseuse."
    ],
    services: [
      {
        name: "Dentisterie Générale",
        brief: "Examens complets et nettoyages professionnels pour une bouche saine.",
        desc: "Examens et nettoyages de routine",
        details: "Des contrôles réguliers permettent de détecter et prévenir les problèmes dentaires avant qu'ils ne s'aggravent."
      },
      {
        name: "Implants Dentaires",
        brief: "Solution permanente pour dents manquantes, naturelles en apparence et fonction.",
        desc: "Solution pour dents manquantes",
        details: "Les implants en titane remplacent les racines dentaires perdues, prévenant la perte osseuse tout en restaurant fonction et esthétique."
      },
      {
        name: "Couronnes Dentaires Esthétiques",
        brief: "Coiffes sur mesure qui protègent les dents tout en embellissant votre sourire.",
        desc: "Revêtements en porcelaine",
        details: "Nos couronnes allient fonctionnalité et esthétique pour un résultat naturel et harmonieux."
      },
      {
        name: "Invisalign",
        brief: "Aligneurs transparents pour redresser les dents discrètement sans bagues métalliques.",
        desc: "Aligneurs dentaires transparents",
        details: "Des gouttières amovibles confortables qui s'adaptent à votre mode de vie tout en alignant vos dents."
      },
      {
        name: "All‑on‑4 Implants Dentaires",
        brief: "Prothèse complète fixée sur seulement 4 implants stratégiquement placés.",
        desc: "Prothèse complète sur 4 implants",
        details: "Solution stable idéale pour les patients avec perte osseuse, sans nécessiter de greffe."
      },
      {
        name: "Extraction de Dent de Sagesse",
        brief: "Extraction sans douleur des dents de sagesse problématiques.",
        desc: "Extraction sécurisée des dents de sagesse",
        details: "Retrait des dents de sagesse incluses pour prévenir douleur, infection et dommages aux dents voisines."
      },
      {
        name: "Blanchiment des Dents",
        brief: "Traitement professionnel pour éliminer les taches et éclaircir le sourire.",
        desc: "Éclaircissez votre sourire",
        details: "Un blanchiment sûr et efficace pour des dents visiblement plus blanches et un sourire éclatant."
      },
      {
        name: "Traitement de Canal",
        brief: "Traitement soulageant la douleur et sauvant les dents infectées.",
        desc: "Traitement endodontique pour dents infectées",
        details: "Élimine l'infection tout en préservant la dent naturelle, souvent complété par une couronne."
      }
    ],
    locationTitle: "Notre Emplacement",
    address: "62B Phạm Ngọc Thạch, Ward Xuân Hòa, Ho Chi Minh Ville",
    metaTitle: "Soins Dentaires Premium à Ho Chi Minh Ville | Dentisterie Générale & Esthétique",
    metaDescription: "Services dentaires experts incluant implants, couronnes, Invisalign à Ho Chi Minh Ville. Réservez votre rendez-vous aujourd'hui."
  }
};

for (const [language, strings] of Object.entries(homeV2Translations)) {
  homeContent[language].homepageV2 = translateLongForm(homeContent.english.homepageV2, strings, `homeV2/${language}`);
}

export default homeContent;
