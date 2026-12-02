
import { Link } from "react-router-dom";
import {
  GraduationCap, Target, Eye, BookOpen,
  HeartHandshake, Lightbulb, Users, ArrowRight
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "./About.css";

const img = {
  school: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlEEeKrUduWinrnJ3Opgfzj_wYSxaXMCU9nkvL3YohtLMxv0tDHkT5HSri&s=10",
  kids: "https://images.pexels.com/photos/16850890/pexels-photo-16850890.jpeg",
  learning: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
  class: "https://images.pexels.com/photos/31864404/pexels-photo-31864404.jpeg",
  campus: "https://images.unsplash.com/photo-1562774053-701939374585?w=800",
  intro: "https://images.pexels.com/photos/5636692/pexels-photo-5636692.jpeg"
};

function About() {
  const { t } = useLanguage();

  const vision = [
    {
      icon: Eye,
      title: t("ourVision"),
      image: "https://images.pexels.com/photos/39190798/pexels-photo-39190798.jpeg",
      text: t("visionDescription")
    },
    {
      icon: Target,
      title: t("ourMission"),
      image: "https://images.pexels.com/photos/10638068/pexels-photo-10638068.jpeg",
      text: t("missionDescription")
    }
  ];

  const features = [
    {
      icon: BookOpen,
      title: t("learningFocus"),
      text: t("learningFocusDescription"),
      image: "https://images.pexels.com/photos/7031298/pexels-photo-7031298.jpeg"
    },
    {
      icon: Users,
      title: t("studentParticipation"),
      text: t("participationDescription"),
      image: "https://images.pexels.com/photos/8422249/pexels-photo-8422249.jpeg"
    },
    {
      icon: Lightbulb,
      title: t("creativeThinking"),
      text: t("creativeThinkingDescription"),
      image: "https://images.pexels.com/photos/8471840/pexels-photo-8471840.jpeg"
    },
    {
      icon: HeartHandshake,
      title: t("supportiveEnvironment"),
      text: t("supportiveValuesDescription"),
      image: "https://images.pexels.com/photos/16850736/pexels-photo-16850736.jpeg"
    }
  ];

  const gallery = [
    {
      image: "https://images.pexels.com/photos/27907317/pexels-photo-27907317.jpeg",
      title: t("schoolCampus")
    },
    {
      image: "https://images.pexels.com/photos/31864391/pexels-photo-31864391.jpeg",
      title: t("classroom")
    },
    {
      image: "https://images.pexels.com/photos/40286202/pexels-photo-40286202.jpeg",
      title: t("studentActivities")
    }
  ];

  const approachPoints = [
    [t("strongFoundations"), BookOpen],
    [t("curiosityCreativity"), Lightbulb],
    [t("participationTeamwork"), Users],
    [t("positiveValues"), HeartHandshake]
  ];

  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div>
          <span>{t("getToKnowUs")}</span>

          <h1 className="animated-heading">
            <span className="english-text">
              {t("aboutAtulya")}
            </span>
          </h1>

          <div className="animated-description">
            <p>{t("aboutHeroDescription")}</p>
          </div>

          <Link to="/" className="about-home-link">
            {t("home")} <ArrowRight size={16} /> {t("aboutUs")}
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img src={img.intro} alt="Learning environment" />
        </div>

        <div className="about-intro-content">
          <span className="about-label">{t("welcomeAtulya")}</span>
          <h2>{t("educationInspires")}</h2>

          <p>{t("aboutIntro1")}</p>
          <p>{t("aboutIntro2")}</p>
          <p>{t("aboutIntro3")}</p>

          <div className="about-school-info">
            <div><GraduationCap /> {t("playToEight")}</div>
            <div><BookOpen /> {t("hindiEnglish")}</div>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="about-journey">
        <div className="journey-content">
          <span className="about-label">{t("ourJourney")}</span>
          <h2>{t("journeyTitle")}</h2>

          <p>{t("journeyDescription1")}</p>
          <p>{t("journeyDescription2")}</p>
        </div>

        <div className="journey-year">
          <img src={img.kids} alt="Children learning" />
          <strong>2023</strong>
          <span>{t("established")}</span>
          <p>{t("journeyBegan")}</p>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="vision-mission">
        <div className="section-heading">
          <span>{t("ourPurpose")}</span>
          <h2>{t("visionMissionTitle")}</h2>
          <p>{t("visionMissionSubtitle")}</p>
        </div>

        <div className="vision-cards">
          {vision.map(({ icon: Icon, title, text, image }) => (
            <div className="vision-card" key={title}>
              <img src={image} alt={title} />

              <div className="vision-icon">
                <Icon size={32} />
              </div>

              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION APPROACH */}
      <section className="education-approach">
        <div className="approach-image">
          <img src={img.class} alt="Classroom learning" />
        </div>

        <div className="approach-content">
          <span className="about-label">{t("ourApproach")}</span>
          <h2>{t("learningBeyondBooks")}</h2>

          <p>{t("approachDescription1")}</p>
          <p>{t("approachDescription2")}</p>

          <div className="approach-points">
            {approachPoints.map(([text, Icon]) => (
              <div key={text}>
                <Icon size={20} /> {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why">
        <div className="section-heading">
          <span>{t("whyAtulya")}</span>
          <h2>{t("positivePlace")}</h2>
          <p>{t("positivePlaceDescription")}</p>
        </div>

        <div className="about-why-grid">
          {features.map(({ icon: Icon, title, text, image }) => (
            <div className="about-why-card" key={title}>
              <img src={image} alt={title} />
              <Icon size={32} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="about-gallery">
        <div className="section-heading">
          <span>{t("ourSchool")}</span>
          <h2>{t("learningEnvironment")}</h2>
          <p>{t("exploreLearningSpaces")}</p>
        </div>

        <div className="about-gallery-grid">
          {gallery.map(({ image, title }) => (
            <div className="about-gallery-item" key={title}>
              <img src={image} alt={title} />
            </div>
          ))}
        </div>
      </section>

      {/* SCHOOL DETAILS */}
      <section className="school-overview">

        <div className="overview-left">
          <span className="about-label">{t("knowOurSchool")}</span>

          <h2>
            {t("growingTogether")}
            <span> {t("learningForever")}</span>
          </h2>

          <p>{t("overviewDescription")}</p>

          <div className="overview-highlight">
            <strong>2023</strong>
            <span>{t("journeyBegan")}</span>
          </div>
        </div>

        <div className="overview-right">
          <h3>{t("schoolAtGlance")}</h3>

          <div className="overview-info-grid">
            <div className="overview-info">
              <span>01</span>
              <h4>{t("established")}</h4>
              <p>2023</p>
            </div>

            <div className="overview-info">
              <span>02</span>
              <h4>{t("classes")}</h4>
              <p>Play Group – Class 8</p>
            </div>

            <div className="overview-info">
              <span>03</span>
              <h4>{t("medium")}</h4>
              <p>{t("hindiEnglish")}</p>
            </div>

            <div className="overview-info">
              <span>04</span>
              <h4>{t("board")}</h4>
              <p>{t("stateBoard")}</p>
            </div>
          </div>

          <div className="overview-location">
            <span>{t("ourLocation")}</span>
            <p>📍 Bajrangpur Road, Mela Ground, Gogawa, District Khargone, MP</p>
          </div>
        </div>

      </section>

    </main>
  );
}

export default About;
