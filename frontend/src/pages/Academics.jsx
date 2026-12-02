
import {
  Baby,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Star
} from "lucide-react";

import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./Academics.css";

function Academics() {
  const { t } = useLanguage();

  const programs = [
    {
      icon: Baby,
      title: t("prePrimaryEducation"),
      classes: "Play Group – UKG",
      image: "https://images.pexels.com/photos/35545986/pexels-photo-35545986.jpeg?_gl=1*1nkbhu2*_ga*MjAwNTk4NzU4OS4xNzQ3MDU3ODk2*_ga_8JE65Q40S6*czE3OTUzNTU2NjAkbzI0JGcxJHQxNzk1MzU1NzMzJGo1OSRsMCRoMA..",
      description: t("prePrimaryAcademicDescription"),
      points: [
        t("learningThroughPlay"),
        t("creativeActivities"),
        t("languageDevelopment"),
        t("socialSkills")
      ]
    },
    {
      icon: BookOpen,
      title: t("primaryEducation"),
      classes: "Class 1 – 5",
      image: "https://images.pexels.com/photos/30889597/pexels-photo-30889597.jpeg?_gl=1*hq75ae*_ga*MjAwNTk4NzU4OS4xNzQ3MDU3ODk2*_ga_8JE65Q40S6*czE3OTUzNTU2NjAkbzI0JGcxJHQxNzk1MzU1Njk0JGoyNiRsMCRoMA..",
      description: t("primaryAcademicDescription"),
      points: [
        t("strongAcademicBasics"),
        t("readingWriting"),
        t("mathematicalSkills"),
        t("creativeThinking")
      ]
    },
    {
      icon: GraduationCap,
      title: t("middleSchoolEducation"),
      classes: "Class 6 – 8",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900",
      description: t("middleAcademicDescription"),
      points: [
        t("conceptBasedLearning"),
        t("problemSolvingSkills"),
        t("knowledgeDevelopment"),
        t("confidenceBuilding")
      ]
    }
  ];

  return (
    <main className="academics-page">

      {/* HERO */}
      <section className="academics-hero">
        <span>{t("learningForEveryStage")}</span>
        <h1>
          {t("discoverYour")}
          <strong>{t("learningJourney")}</strong>
        </h1>
        <p>{t("academicHeroDescription")}</p>
        <Link to="/contact" className="academics-btn">
          {t("admissionEnquiry")} <ArrowRight size={18} />
        </Link>
      </section>

      {/* INTRO */}
      <section className="academics-intro">
        <span>{t("ourAcademicPrograms")}</span>
        <h2>{t("educationGrowsWithChild")}</h2>
        <p>{t("academicIntroDescription")}</p>
      </section>

      {/* PROGRAMS */}
      <section className="academic-programs">
        {programs.map(({ icon: Icon, title, classes, image, description, points }, index) => (
          <div
            className={`program-card ${index % 2 ? "reverse" : ""}`}
            key={title}
          >
            <div className="program-image">
              <img src={image} alt={title} />
              <span>{classes}</span>
            </div>

            <div className="program-content">
              <div className="program-icon">
                <Icon size={30} />
              </div>

              <span className="program-label">
                {t("ourLearningApproach")}
              </span>

              <h2>{title}</h2>
              <p>{description}</p>

              <ul>
                {points.map((point) => (
                  <li key={point}>
                    <Star size={15} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* BOTTOM MESSAGE */}
      <section className="academics-bottom">
        <h2>{t("everyChildBrightBeginning")}</h2>
        <p>{t("meaningfulLearningMessage")}</p>
        <Link to="/contact" className="academics-btn">
          {t("contactOurSchool")} <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Academics;
