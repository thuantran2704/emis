import React from "react";
import aboutContent from "../Translations/aboutContent";
import patientWithTu from "../pics/patient1.jpg";
import receptionTeam from "../pics/consulting-team.jpg";
import { SHOW_DR_TU } from '../config/featureFlags.js';
import patient2 from "../pics/patient2.jpg";
import seal from "../pics/sealer.jpg";
import phongkham from "../pics/phong-kham.jpg";
import reception from "../pics/reception.jpg";
import { useSelector } from 'react-redux';
const About = () => {
  const language = useSelector((state) => state.language.language);
  const content = aboutContent[language];

  return (
    <div
      className="pt-28 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto text-gray-800"
    >
      <h1 className="text-5xl font-extrabold text-center mb-14 tracking-tight leading-tight">
        <span className="underline decoration-yellow-300 decoration-[3px] underline-offset-[10px]">
          {content.title}
        </span>
      </h1>

      {/* Section 1: Introduction */}
      <p className="text-lg md:text-xl leading-relaxed text-justify whitespace-pre-line mb-10 text-gray-700">
        {content.introParagraph}
      </p>

      <div className="my-12">
        <img
          src={reception}
          alt="Modern dental reception area at Emis Dental clinic"
          className="rounded-2xl shadow-lg mx-auto max-w-full h-auto transition-transform duration-300 hover:scale-[1.02]"
        />
        <h2 className="text-xl md:text-2xl font-semibold text-center mt-4 text-gray-600">
          {content.receptionSubtitle}
        </h2>
      </div>

      {/* Section 2: Philosophy */}
      <p className="text-lg md:text-xl leading-relaxed text-justify whitespace-pre-line mb-10 text-gray-700">
        {content.philosophy}
      </p>

      <div className="my-12">
        <img
          src={phongkham}
          alt="Dental treatment room at Emis Dental clinic with modern equipment"
          className="rounded-2xl shadow-lg mx-auto max-w-full h-auto transition-transform duration-300 hover:scale-[1.02]"
        />
        <h2 className="text-xl md:text-2xl font-semibold text-center mt-4 text-gray-600">
          {content.clinicSubtitle}
        </h2>
      </div>

      {/* Section 3: Care & Comfort */}
      <p className="text-lg md:text-xl leading-relaxed text-justify whitespace-pre-line mb-10 text-gray-700">
        {content.careSection}
      </p>

      <div className="my-12">
        <img
          src={SHOW_DR_TU ? patientWithTu : receptionTeam}
          alt={SHOW_DR_TU ? 'Dentist consulting a patient during a dental visit' : 'Emis Dental patient support team at the clinic reception'}
          className="rounded-2xl shadow-lg mx-auto max-w-full h-auto transition-transform duration-300 hover:scale-[1.02]"
        />
        <h2 className="text-xl md:text-2xl font-semibold text-center mt-4 text-gray-600">
          {content.patientSubtitle1}
        </h2>
      </div>

      {/* Section 4: Modern Treatment */}
      <p className="text-lg md:text-xl leading-relaxed text-justify whitespace-pre-line mb-10 text-gray-700">
        {content.techSection}
      </p>

      <div className="my-12">
        <img
          src={seal}
          alt="Dental sealant and equipment used for modern tooth restoration"
          className="rounded-2xl shadow-lg mx-auto max-w-full h-auto transition-transform duration-300 hover:scale-[1.02]"
        />
        <h2 className="text-xl md:text-2xl font-semibold text-center mt-4 text-gray-600">
          {content.techSubtitle}
        </h2>
      </div>

      {/* Section 5: Patient Experience */}
      <p className="text-lg md:text-xl leading-relaxed text-justify whitespace-pre-line mb-10 text-gray-700">
        {content.experienceSection}
      </p>

      <div className="my-12">
        <img
          src={patient2}
          alt="Satisfied patient smiling after successful dental treatment"
          className="rounded-2xl shadow-lg mx-auto max-w-full h-auto transition-transform duration-300 hover:scale-[1.02]"
        />
        <h2 className="text-xl md:text-2xl font-semibold text-center mt-4 text-gray-600">
          {content.patientSubtitle2}
        </h2>
      </div>
      {/* Mission Section */}
      {content.mission && (
        <div className="bg-yellow-50 border border-yellow-200 px-8 py-8 rounded-2xl shadow-sm mb-12">
          <h2 className="text-2xl font-bold mb-4 text-yellow-700 tracking-wide">
            {content.missionTitle}
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-gray-700 whitespace-pre-line">
            {content.mission}
          </p>
        </div>
      )}
    </div>
  );
};

export default About;
