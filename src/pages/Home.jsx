import { imageAlt } from '../Translations/imageAlt';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useSelector } from 'react-redux';
import homeContent from '../Translations/homeContent';
import { homeRefresh } from '../data/homeRefresh';
import { careGuides } from '../data/careGuides';
import { homeSeoMeta } from '../data/seoMeta';
import { googleReviewsUrl } from '../data/contactChannels';
import realCasesContent from '../Translations/realCasesContent';
import { realCaseIds } from '../data/realCaseAssets';
import RealCasePreviewMedia from '../components/RealCasePreviewMedia';
import heroBackgroundMobileWithTu from '../pics/doctor-nurse-mid-surgery-no-patient-mouth-visible.jpg';
import heroBackgroundLandscapeWithTu from '../pics/doctor-analyzing-implant.jpg';
import heroBackgroundMobileWithoutTu from '../pics/phong-kham.jpg';
import heroBackgroundLandscapeWithoutTu from '../pics/Phong-cho-waiting-room-Emis.jpg';
import confidencePortrait from '../pics/csuong-home.jpeg';
import implantIntroImage from '../pics/all-on-4-implant.jpg';
import allon6Image from '../pics/allon6.jpeg';
import cbctReview from '../pics/measuring-result-cbct-x-ray-patient-smiling.jpg';
import onlineConsultation from '../pics/consulting-team.jpg';
import smileMirrorPhoto from '../pics/ctuyen-home.jpeg';
import confidentSmile from '../pics/confident-smile-social.jpeg';
import elderSocializing from '../pics/elder-person-socializing.jpeg';
import pathwayConsultWithTu from '../pics/doctor-explaining-procedure-to-patient.jpg';
import treatmentImageWithTu from '../pics/dr-at-work-with-nurse.jpg';
import followupImageWithTu from '../pics/doctor-explaining-treatment-x-ray-angle-3.jpg';
import pathwayConsultWithoutTu from '../pics/consulting-team.jpg';
import treatmentImageWithoutTu from '../pics/implant-surgery-kit.jpg';
import followupImageWithoutTu from '../pics/phong-kham.jpg';
import longTermCare from '../pics/khach_cuoi_chup_hinh_voi_bs.jpg';
import internationalSupport from '../pics/phong-kham.jpg';
import ContactForm from '../components/ContactForm';
import ImplantPlannerBanner from '../components/implants_banner';
import serviceImplant from '../pics/implant-illustration.jpg';
import chatPreTrip from '../pics/journey-online-consultation.png';
import chatMedHistory from '../pics/journey-planning.png';
import chatAirport from '../pics/journey-welcome-saigon.png';
import chatAftercare from '../pics/journey-treatment-aftercare.png';
import PicSlider from '../components/PicSlider';
import Text from '../components/Text';
import CtaButton from '../components/CtaButton';
import Section from '../components/Section';
import { SHOW_DR_TU } from '../config/featureFlags.js';

const heroBackgroundMobile = SHOW_DR_TU ? heroBackgroundMobileWithTu : heroBackgroundMobileWithoutTu;
const heroBackgroundLandscape = SHOW_DR_TU ? heroBackgroundLandscapeWithTu : heroBackgroundLandscapeWithoutTu;
const pathwayConsult = SHOW_DR_TU ? pathwayConsultWithTu : pathwayConsultWithoutTu;
const treatmentImage = SHOW_DR_TU ? treatmentImageWithTu : treatmentImageWithoutTu;
const followupImage = SHOW_DR_TU ? followupImageWithTu : followupImageWithoutTu;

const locales = {
  vietnamese: 'vi_VN',
  french: 'fr_FR',
  korean: 'ko_KR',
  simplified: 'zh_CN',
  traditional: 'zh_TW',
};
const reviewLabels = {
  english: 'Read Google reviews', vietnamese: 'Xem đánh giá Google', french: 'Lire les avis Google',
  korean: 'Google 리뷰 보기', simplified: '查看 Google 评价', traditional: '查看 Google 評價',
};

export default function Home() {
  const language = useSelector((state) => state.language.language);
  const localizedHome = homeContent[language] || homeContent.english;
  const page = localizedHome.homepageV2 || homeContent.english.homepageV2;
  const seo = homeSeoMeta[language] || homeSeoMeta.english;
  const refresh = homeRefresh[language] || homeRefresh.english;
  const guides = careGuides[language] || careGuides.english;
  const casesContent = realCasesContent[language] || realCasesContent.english;
  const [activeSlide, setActiveSlide] = useState(0);
  const journeyPics = [chatPreTrip, chatMedHistory, chatAirport, chatAftercare];
  const implantSlideImages = [serviceImplant, implantIntroImage, allon6Image];
  const heroDescription = page.hero.description;

  return (
    <main className="bg-[#faf9f6] text-[#20323e]">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.emisdental.com/og-image.jpg" />
        <meta property="og:locale" content={locales[language] || 'en_US'} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      {/* Main introduction */}
      <section className="relative mt-[72px] min-h-[min(760px,calc(100svh-72px))] w-full overflow-hidden">
        <img
          src={heroBackgroundMobile}
          alt={imageAlt(SHOW_DR_TU ? 'Emis Dental surgical team during a procedure' : 'Dental treatment room with chair and wall lighting at Emis Dental', language)}
          fetchPriority="high"
          className="absolute inset-0 hidden h-full w-full object-cover object-center max-lg:portrait:block"
        />
        <img
          src={heroBackgroundLandscape}
          alt={imageAlt(SHOW_DR_TU ? 'Emis Dental doctor analyzing a dental implant' : 'Waiting and reception area at Emis Dental', language)}
          fetchPriority="high"
          className="absolute inset-0 block h-full w-full object-cover object-center max-lg:portrait:hidden"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgba(13,24,30,.82) 0%, rgba(13,24,30,.6) 46%, rgba(13,24,30,.18) 100%)' }}
          aria-hidden="true"
        />
        {/* Hero Content - Left Aligned Overlay */}
        <div className="relative z-10 mx-auto flex min-h-[min(760px,calc(100svh-72px))] max-w-7xl flex-col items-start justify-center px-6 py-20 sm:px-10 lg:px-12">
          <div className="max-w-[42rem]">
            <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mb-4 inline-flex min-h-11 items-center text-xs font-semibold text-white underline underline-offset-4 hover:text-[#f5da8c] md:mb-6 md:text-sm">
              {reviewLabels[language]} ↗
            </a>

            {/* Main Heading */}
            <h1
              className="text-[clamp(2.35rem,5vw,4.75rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white"
              style={{
                lineHeight: '1.12',
              }}
            >
              {page.hero.title}
            </h1>

            {/* Description */}
            <p
              className="mt-5 max-w-[58ch] text-base font-normal leading-7 text-white md:text-lg md:leading-8"
              style={{
                color: 'rgba(255,255,255,.88)',
              }}
            >
              {heroDescription}
            </p>

            {/* CTA Buttons - Responsive Stacking */}
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
              {/* Primary Button */}
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#e2bd56] px-6 py-3 text-sm font-semibold text-[#202a30] transition-all duration-200 hover:bg-[#f0cf73] hover:shadow-lg w-full sm:w-auto"
                style={{ height: '44px', minHeight: '44px' }}
              >
                {page.hero.primaryCta}
                <svg className="h-3 w-3 md:h-4 md:w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>

              {/* Secondary Button */}
              <Link
                to="/restorative-dentistry"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-white bg-transparent px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 w-full sm:w-auto"
                style={{
                  height: '44px',
                  minHeight: '44px',
                  borderColor: 'rgba(255,255,255,.5)',
                }}
              >
                {page.hero.secondaryCta}
                <svg className="h-3 w-3 md:h-4 md:w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#faf9f6] px-6 py-16 md:py-20" aria-labelledby="home-about-heading">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[0.65fr_1fr] md:items-start md:gap-16">
          <p className="text-xs font-bold tracking-[0.2em] text-[#8f6b27]">{refresh.aboutLabel}</p>
          <div>
            <h2 id="home-about-heading" className="max-w-[22ch] text-3xl font-semibold leading-tight text-[#193543] sm:text-4xl">{refresh.aboutTitle}</h2>
            <p className="mt-5 max-w-[66ch] text-base leading-8 text-[#405363]">{refresh.aboutText}</p>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
              <Link to="/solutions" className="inline-flex min-h-11 items-center border-b border-[#bb984d] text-sm font-semibold text-[#193543] hover:text-[#8f6b27]">{refresh.servicesLink}</Link>
              <Link to="/dr-long" className="inline-flex min-h-11 items-center border-b border-[#bb984d] text-sm font-semibold text-[#193543] hover:text-[#8f6b27]">{refresh.chineseCareLink}</Link>
              {SHOW_DR_TU && <Link to="/dr-tu" className="inline-flex min-h-11 items-center border-b border-[#bb984d] text-sm font-semibold text-[#193543] hover:text-[#8f6b27]">{refresh.englishCareLink}</Link>}
              <Link to="/doctors" className="inline-flex min-h-11 items-center border-b border-[#bb984d] text-sm font-semibold text-[#193543] hover:text-[#8f6b27]">{refresh.doctorsLink}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Trust: Why Emis Dental over everyone else */}
      <Section tone="white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <Text variant="eyebrow" className="mb-4">{page.confidence.label}</Text>
            <Text variant="title" className="uppercase">{refresh.whyTitle}</Text>
            <Text variant="intro" className="mt-4">{refresh.whyIntro}</Text>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
            <div className="grid gap-3 sm:grid-cols-2 sm:auto-rows-fr">
              {page.confidence.cards.map((card) => (
                <article
                  key={card.title}
                  className="group flex flex-col rounded-2xl border border-[#e4ebf1] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C5AF73] hover:shadow-md"
                >
                  <span className="block h-1 w-8 rounded-full bg-[#C5AF73] transition-all group-hover:w-12" />
                  <Text variant="cardTitle" className="mt-4">{card === page.confidence.cards[0] ? refresh.careTitle : card.title}</Text>
                  <Text variant="description" className="mt-2">{card === page.confidence.cards[0] ? refresh.careText : card.text}</Text>
                </article>
              ))}
            </div>

            <div className="relative hidden overflow-hidden rounded-2xl shadow-sm lg:block">
              <img src={confidencePortrait} alt={imageAlt('Woman photographed at Emis Dental', language)} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" />
            </div>
          </div>
        </div>
      </Section>

      {/* 3 — Empathy: Mirror the visitor's pain back at them */}
      <Section tone="white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.1fr_1fr] md:items-stretch">
          <div className="hidden overflow-hidden rounded-3xl shadow-lg md:block">
            <img src={smileMirrorPhoto} alt={imageAlt('Woman checking her smile in a mirror at Emis Dental', language)} loading="lazy" decoding="async" className="h-full w-full object-cover object-[44%_center]" />
          </div>

          <div>
            <Text variant="title" tone="headingBlue" align="center">{page.situations.title}</Text>
            <Text variant="intro" align="center" className="mt-4">{page.situations.intro}</Text>

            <div className="mt-6 space-y-5 border-l-2 border-[#e5d6b0] pl-5">
              {page.situations.cards.map((item) => (
                <article key={item.title} className="pb-4 border-b border-[#e6edf3] last:border-b-0">
                  <Text variant="cardTitle" tone="headingSlate">{item.title}</Text>
                  <Text variant="description" tone="slate" className="mt-2">{item.text}</Text>
                </article>
              ))}
            </div>

            <CtaButton to="/restorative-dentistry" variant="outline" className="mt-6">
              {page.situations.cta}
            </CtaButton>
          </div>
        </div>
      </Section>

      {/* 5 — Decision: Help them match situation to treatment */}
      <Section tone="cream">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <Text variant="title" tone="headingBlue">{page.pathways.title}</Text>
            <Text variant="intro" className="mt-4">{page.pathways.intro}</Text>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[confidentSmile, elderSocializing, pathwayConsult].map((image, index) => {
              const card = page.pathways.cards[index];
              return (
                <article key={card.title} className="overflow-hidden rounded-2xl border border-[#d9e4ed] bg-white shadow-sm">
                  <img src={image} alt={card.title} loading="lazy" decoding="async" className="hidden h-44 w-full object-cover md:block" />
                  <div className="p-6">
                    <Text variant="cardTitle" size="lg" tone="headingSlate">{card.title}</Text>
                    <Text variant="cardSubtitle" tone="steel" className="mt-2">{card.subtitle}</Text>
                    <Text variant="description" tone="slate" className="mt-3">{card.text}</Text>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 6 — Solution: Implant specialist slider */}
      <Section tone="cream">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <Text variant="eyebrow" className="mb-4">{page.implantSpecialist.eyebrow}</Text>
            <Text variant="title">{page.implantSpecialist.title}</Text>
            <Text variant="intro" className="mt-4">{page.implantSpecialist.intro}</Text>
          </div>

          {/* Tab pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {page.implantSpecialist.slides.map((slide, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                  activeSlide === i
                    ? 'bg-[#2a3439] text-white shadow'
                    : 'border border-[#d0dce8] text-[#2a3439] hover:border-[#C5AF73] hover:text-[#C5AF73]'
                }`}
              >
                {slide.tag}
              </button>
            ))}
          </div>

          {/* Slides */}
          <div className="mt-10">
            {page.implantSpecialist.slides.map((slide, i) => (
              <div
                key={i}
                className={`grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center transition-all duration-300 ${activeSlide === i ? 'block' : 'hidden'}`}
              >
                <div>
                  <Text as="span" variant="eyebrow">{slide.tag}</Text>
                  <Text as="h3" variant="title" className="mt-2">{slide.title}</Text>
                  <Text variant="subtitle" className="mt-1">{slide.subtitle}</Text>
                  <Text variant="description" size="base" className="mt-4">{slide.text}</Text>
                  <CtaButton to={slide.href} variant="secondary" withArrow className="mt-7">
                    {slide.cta}
                  </CtaButton>
                </div>
                <div className="overflow-hidden rounded-3xl shadow-sm">
                  <img
                    src={implantSlideImages[i]}
                    alt={slide.title}
                    loading="lazy"
                    decoding="async"
                    className="h-72 w-full object-contain bg-white p-4 lg:h-96"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="mt-8 flex justify-center gap-2">
            {page.implantSpecialist.slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`h-2 rounded-full transition-all duration-200 ${activeSlide === i ? 'w-6 bg-[#C5AF73]' : 'w-2 bg-[#d0dce8]'}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </Section>

      <section className="bg-[#faf9f6] px-6 py-16 md:py-24" aria-labelledby="home-other-services-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#8f6b27]">{refresh.servicesLabel}</p>
            <h2 id="home-other-services-heading" className="mt-3 text-3xl font-semibold text-[#193543] sm:text-4xl">{refresh.servicesTitle}</h2>
            <p className="mt-4 text-base leading-7 text-[#405363]">{refresh.servicesIntro}</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {refresh.services.map(([title, description, href]) => (
              <Link key={href} to={href} className="group flex min-h-56 flex-col justify-between rounded-2xl border border-[#e4d9be] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#c5a059] hover:shadow-md focus-visible:outline-offset-4">
                <div>
                  <h3 className="text-xl font-semibold text-[#193543]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#405363]">{description}</p>
                </div>
                <span className="mt-6 text-sm font-semibold text-[#87651e] group-hover:underline">{refresh.serviceLink} &rarr;</span>
              </Link>
            ))}
          </div>
          <div className="mt-12 border-t border-[#e3d9c1] pt-8">
            <h3 className="text-xl font-semibold text-[#193543]">{guides.heading}</h3>
            <p className="mt-2 text-sm leading-6 text-[#405363]">{guides.intro}</p>
            <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {guides.items.map(([title, description, href]) => (
                <Link key={href} to={href} className="group border-l-2 border-[#c9a652] pl-4 focus-visible:outline-offset-4">
                  <span className="font-semibold text-[#193543] group-hover:underline">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-[#405363]">{description}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f2e7] px-6 py-14 sm:py-16" aria-labelledby="home-real-cases-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#97742d]">{casesContent.caseCount}</p>
              <h2 id="home-real-cases-heading" className="mt-2 text-3xl font-semibold text-[#20323e] sm:text-4xl">{casesContent.storiesHeading}</h2>
            </div>
            <Link to="/real-cases" className="inline-flex min-h-11 items-center border-b-2 border-[#c9a652] text-sm font-bold text-[#263744] hover:text-[#80611f]">
              {casesContent.back}
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {realCaseIds.map((id) => {
              const item = casesContent.cases[id];
              return (
                <article key={id} className="overflow-hidden rounded-3xl border border-[#e7ddc9] bg-white shadow-[0_18px_45px_rgba(27,40,50,0.07)]">
                  <Link to={`/real-cases/${id}`} aria-label={`${casesContent.readCase}: ${item.name}`} className="group block">
                    <RealCasePreviewMedia id={id} item={item} />
                    <div className="p-6 sm:p-7">
                      <p className="text-xs font-bold tracking-[0.17em] text-[#927028]">{item.category}</p>
                      <h3 className="mt-3 text-2xl font-semibold leading-tight text-[#24333e]">{item.title}</h3>
                      <span className="mt-5 inline-flex min-h-11 items-center border-b-2 border-[#c7a048] text-sm font-bold text-[#263745]">{casesContent.readCase}</span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>


      {/* 7 — Process: Reduce anxiety about what happens next */}
      <Section tone="white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <Text variant="title" tone="headingBlue">{page.journey.title}</Text>
            <Text variant="intro" className="mt-4">{page.journey.intro}</Text>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {[onlineConsultation, cbctReview, treatmentImage, followupImage, longTermCare].map((image, index) => {
              const step = page.journey.steps[index];
              return (
                <article key={step.title} className="rounded-2xl border border-[#dbe6ef] bg-[#f9fcff] p-3">
                  <img src={image} alt={step.title} loading="lazy" decoding="async" className="hidden h-28 w-full rounded-xl object-cover md:block" />
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7b95ab]">{step.step}</p>
                  <h3 className="mt-1 text-sm font-semibold text-[#1d3953]">{step.title}</h3>
                  <Text variant="description" tone="slate" className="mt-2">{step.text}</Text>
                </article>
              );
            })}
          </div>

          <CtaButton to="/contact" variant="primary" className="mt-8">
            {page.journey.cta}
          </CtaButton>
        </div>
      </Section>

      {/* 8 — Real Patient Journeys */}
      <PicSlider pics={journeyPics} content={{ ...page.realJourneys, notice: refresh.journeyNotice }} containedMedia className="bg-[#faf9f6] py-16 md:py-24" />

      {/* 9 — Logistics: Remove the overseas barrier */}
      <Section tone="cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:landscape:grid-cols-2 lg:landscape:items-stretch">
          <div className="mx-auto max-w-2xl text-center lg:landscape:mx-0 lg:landscape:text-left">
            <Text variant="title" tone="headingBlue">{page.international.title}</Text>
            <Text variant="intro" className="mt-4">{page.international.intro}</Text>
            <ul className="mt-6 space-y-2.5 text-left">
              {page.international.points.map((item) => (
                <li key={item.title} className="flex gap-3 border-l-2 border-[#d4af37] pl-4 py-1">
                  <div>
                    <h3 className="text-sm font-semibold text-[#16324a]">{item.title}</h3>
                    <Text variant="description" className="mt-0.5">{item.text}</Text>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/visitor-program" className="mt-7 inline-block rounded-full bg-[#15344f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#112c42]">
              {page.international.cta}
            </Link>
          </div>

          <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[#e8dcc2] bg-[#f7f2e7] shadow-lg lg:landscape:mx-0 lg:landscape:self-center">
            <img src={internationalSupport} alt={imageAlt('Dental treatment room with chair and wall lighting at Emis Dental', language)} loading="lazy" decoding="async" className="block aspect-[6/5] w-full object-cover object-[center_72%]" />
          </div>
        </div>
      </Section>

      <ImplantPlannerBanner />

      {/* 10 — Objections: FAQ */}
      <Section tone="white">
        <div className="mx-auto max-w-6xl px-6">
          <Text variant="title" tone="headingBlue" align="center">{page.faq.title}</Text>
          <div className="mt-8 space-y-4">
            {page.faq.items.map((item) => (
              <details key={item.question} className="rounded-2xl border border-[#dbe6ef] bg-white p-5 shadow-sm">
                <summary className="cursor-pointer list-none text-base font-semibold text-[#1d3953]">
                  {item.question}
                </summary>
                <Text variant="description" tone="slate" className="mt-3">{item.answer}</Text>
              </details>
            ))}
          </div>
          <CtaButton to="/faq" variant="outline" className="mt-8">
            {page.faq.cta}
          </CtaButton>
        </div>
      </Section>

      <section id="home-contact" className="bg-[#193543] py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:pt-6">
            <Text variant="title" tone="white" className="max-w-[15ch]">{page.finalCta.title}</Text>
            <Text variant="description" size="base" tone="invert" className="!mx-0 mt-6 max-w-[48ch]">{page.finalCta.description}</Text>
            <p className="mt-9 max-w-[48ch] border-l-2 border-[#d7bc7b] pl-5 text-sm leading-relaxed text-[#dce8e8]">
              {page.finalCta.importantNote}
            </p>
          </div>
          <ContactForm embedded />
        </div>
      </section>
    </main>
  );
}
