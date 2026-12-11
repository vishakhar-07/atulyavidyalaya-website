import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  Users,
  Lightbulb,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Quote,
  CalendarDays,
  School,
  Languages,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./Home.css";

function Home() {
  const { t, language } = useLanguage();

  const [activeMessage, setActiveMessage] = useState(0);

  const messages = [
    {
      name: "Mr. Nilesh Rathod",
      role: language === "en" ? "Director" : "निदेशक",
      initials: "NR",
      message:
        language === "en"
          ? "Dear Students, always believe in yourself, keep learning and work towards your dreams. Your dedication today will shape your successful tomorrow."
          : "प्रिय विद्यार्थियों, हमेशा खुद पर विश्वास रखें, सीखते रहें और अपने सपनों की ओर आगे बढ़ें। आज आपकी मेहनत ही आपके सफल कल का निर्माण करेगी।",
    },
    {
      name: "Mrs. Roshani Rathod",
      role: language === "en" ? "Principal" : "प्रधानाचार्य",
      initials: "RR",
      message:
        language === "en"
          ? "Dear Students, be kind, be curious and be disciplined. Education is not just about marks, it is about becoming a responsible and good human being."
          : "प्रिय विद्यार्थियों, दयालु बनें, जिज्ञासु रहें और अनुशासन का पालन करें। शिक्षा केवल अंकों के बारे में नहीं, बल्कि एक अच्छा और जिम्मेदार इंसान बनने के बारे में है।",
    },
    {
      name: "Mr. Santosh Soni",
      role: language === "en" ? "Academic Head" : "शैक्षणिक प्रमुख",
      initials: "SS",
      message:
        language === "en"
          ? "Dear Students, hard work, consistency and a positive mindset can help you achieve your goals. Never stop learning and growing."
          : "प्रिय विद्यार्थियों, मेहनत, निरंतरता और सकारात्मक सोच आपको अपने लक्ष्य तक पहुँचा सकती है। सीखना और आगे बढ़ना कभी बंद न करें।",
    },
  ];

  const showNext = () => {
    setActiveMessage((current) => (current + 1) % messages.length);
  };

  const showPrevious = () => {
    setActiveMessage(
      (current) => (current - 1 + messages.length) % messages.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMessage((current) => (current + 1) % messages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-layout">

          <div className="hero-content">
            <span className="hero-tag">
              <GraduationCap size={18} />
              {t("welcome")}
            </span>

            <h1>
              {t("heroTitle")}
              <span>{t("heroTitleHighlight")}</span>
            </h1>

            <p>{t("heroDescription")}</p>

            <div className="hero-buttons">
              <Link to="/contact" className="hero-primary-btn">
                {t("admissionEnquiry")} <ArrowRight size={18} />
              </Link>

              <Link to="/about" className="hero-secondary-btn">
                {t("discoverSchool")}
              </Link>
            </div>
          </div>

          {/* Leadership Message Slider */}
          <div className="leadership-message-card">

            <div className="message-card-heading">
              <Quote size={32} />
              <div>
                <span>
                  {language === "en"
                    ? "MESSAGE FROM OUR LEADERSHIP"
                    : "हमारे नेतृत्व का संदेश"}
                </span>
              </div>
            </div>

            <div className="message-slider-window">
              <div className="message-slide" key={activeMessage}>

                <div className="message-profile">
                  <div className="message-avatar">
                    {messages[activeMessage].initials}
                  </div>

                  <div className="message-person">
                    <h3>{messages[activeMessage].name}</h3>
                    <span>{messages[activeMessage].role}</span>
                  </div>

                  <div className="message-number">
                    <strong>0{activeMessage + 1}</strong>
                    <span> / 0{messages.length}</span>
                  </div>
                </div>

                <p className="message-text">
                  {messages[activeMessage].message}
                </p>

              </div>
            </div>

            <div className="message-card-footer">

              <div className="message-dots">
                {messages.map((message, index) => (
                  <button
                    key={message.name}
                    className={activeMessage === index ? "active" : ""}
                    onClick={() => setActiveMessage(index)}
                    aria-label={`Show message ${index + 1}`}
                  />
                ))}
              </div>

              <div className="message-arrows">
                <button
                  onClick={showPrevious}
                  aria-label="Previous message"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={showNext}
                  aria-label="Next message"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

            </div>

            <div className="message-school-name">
              ATULYA VIDYALAYA GOGAWA
            </div>

          </div>

        </div>
      </section>

      {/* Hero Stats Strip (image ke upar se hata kar alag band me) */}
      <section className="hero-stats">
        <div className="hero-stats-inner">
          <div className="hero-stat">
            <div className="hero-stat-icon"><CalendarDays size={24} /></div>
            <div>
              <h3>2023</h3>
              <span>{t("established")}</span>
            </div>
          </div>

          <div className="hero-stat">
            <div className="hero-stat-icon"><School size={24} /></div>
            <div>
              <h3>Play Group - 8</h3>
              <span>{t("classes")}</span>
            </div>
          </div>

          <div className="hero-stat">
            <div className="hero-stat-icon"><Languages size={24} /></div>
            <div>
              <h3>Hindi + English</h3>
              <span>{t("medium")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="section-heading">
          <span>{t("whyChooseUs")}</span>
          <h2>{t("betterPlace")}</h2>
          <p>{t("whyDescription")}</p>
        </div>

        <div className="why-cards">
          <div className="why-card">
            <div className="why-icon"><BookOpen size={30} /></div>
            <h3>{t("qualityEducation")}</h3>
            <p>{t("qualityDescription")}</p>
          </div>

          <div className="why-card">
            <div className="why-icon"><Users size={30} /></div>
            <h3>{t("personalAttention")}</h3>
            <p>{t("personalDescription")}</p>
          </div>

          <div className="why-card">
            <div className="why-icon"><Lightbulb size={30} /></div>
            <h3>{t("creativeLearning")}</h3>
            <p>{t("creativeDescription")}</p>
          </div>

          <div className="why-card">
            <div className="why-icon"><HeartHandshake size={30} /></div>
            <h3>{t("supportiveEnvironment")}</h3>
            <p>{t("supportiveDescription")}</p>
          </div>
        </div>
      </section>

      {/* About School */}
      <section className="about-home">
        <div className="about-container">
          <div className="about-content">
            <span className="about-tag">{t("aboutOurSchool")}</span>

            <h2>
              {t("welcomeTo")} <span>Atulya Vidyalaya Gogawa</span>
            </h2>

            <p>{t("aboutDescription1")}</p>
            <p>{t("aboutDescription2")}</p>

            <div className="about-highlights">
              <div>
                <GraduationCap size={22} />
                <span>{t("playToEight")}</span>
              </div>

              <div>
                <BookOpen size={22} />
                <span>{t("hindiEnglish")}</span>
              </div>
            </div>

            <Link to="/about" className="about-read-btn">
              {t("readMore")} <ArrowRight size={17} />
            </Link>
          </div>

          <div className="about-visual">
            <div className="about-visual-icon">
              <GraduationCap size={85} />
              <h3>{t("learningToday")}</h3>
              <p>ATULYA VIDYALAYA GOGAWA</p>
            </div>
            <div className="about-year">
              <strong>2023</strong>
              <span>{t("established")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="leadership-section">
        <div className="section-heading">
          <span>{t("ourLeadership")}</span>
          <h2>{t("peopleBehindVision")}</h2>
          <p>{t("leadershipDescription")}</p>
        </div>

        <div className="leadership-cards">
          <div className="leader-card">
            <div className="leader-avatar">SS</div>
            <span className="leader-role">{t("director")}</span>
            <h3>Santosh Soni</h3>
            <p className="leader-description">{t("santoshDescription")}</p>
          </div>

          <div className="leader-card">
            <div className="leader-avatar">NR</div>
            <span className="leader-role">{t("director")}</span>
            <h3>Nilesh Rathod</h3>
            <p className="leader-description">{t("nileshDescription")}</p>
          </div>

          <div className="leader-card">
            <div className="leader-avatar">RR</div>
            <span className="leader-role">{t("principal")}</span>
            <h3>Roshani Rathod</h3>
            <p className="leader-description">{t("roshaniDescription")}</p>
          </div>
        </div>
      </section>

      {/* Academics */}
      <section className="academics-section">
        <div className="section-heading">
          <span>{t("ourAcademics")}</span>
          <h2>{t("learningEveryStage")}</h2>
          <p>{t("academicsDescription")}</p>
        </div>

        <div className="academic-cards">
          <div className="academic-card">
            <img
              src="https://images.pexels.com/photos/31864447/pexels-photo-31864447.jpeg"
              alt="Pre-primary students"
              className="academic-image"
            />
            <div className="academic-number">01</div>
            <div className="academic-icon"><GraduationCap size={30} /></div>
            <h3>{t("prePrimary")}</h3>
            <span>Play Group - UKG</span>
            <p>{t("prePrimaryDescription")}</p>
          </div>

          <div className="academic-card">
            <img
              src="https://images.pexels.com/photos/31864397/pexels-photo-31864397.jpeg"
              alt="Primary students"
              className="academic-image"
            />
            <div className="academic-number">02</div>
            <div className="academic-icon"><BookOpen size={30} /></div>
            <h3>{t("primary")}</h3>
            <span>Class 1 - 5</span>
            <p>{t("primaryDescription")}</p>
          </div>

          <div className="academic-card">
            <img
              src="https://images.pexels.com/photos/10637644/pexels-photo-10637644.jpeg"
              alt="Middle school students"
              className="academic-image"
            />
            <div className="academic-number">03</div>
            <div className="academic-icon"><Lightbulb size={30} /></div>
            <h3>{t("middleSchool")}</h3>
            <span>Class 6 - 8</span>
            <p>{t("middleDescription")}</p>
          </div>
        </div>

        <div className="academics-action">
          <Link to="/academics" className="about-read-btn">
            {t("exploreAcademics")} <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
