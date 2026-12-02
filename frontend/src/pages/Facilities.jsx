
import {
  BookOpen,
  Bus,
  Monitor,
  Dumbbell,
  Palette,
  Users,
  ShieldCheck,
  Leaf,
  ArrowRight,
  Sun,
  PartyPopper
} from "lucide-react";

import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./Facilities.css";

function Facilities() {
  const { t } = useLanguage();

  const facilities = [
    {
      icon: Sun,
      title: t("morningPrayer"),
      description: t("morningPrayerDesc"),
      image: "https://dlisedu.com/sites/default/files/inline-images/assembly.jpg"
    },
    {
      icon: BookOpen,
      title: t("libraryReading"),
      description: t("libraryReadingDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQutffGKvpn3Hn36XZM57bViPUoS1ZbvUGAof9W3dWYg&s=10"
    },
    {
      icon: Monitor,
      title: t("digitalLearning"),
      description: t("digitalLearningDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs67wvl9XKAvi3mGFtBDKf36auFp24Re9W0d7cvJWlDw&s=10"
    },
    {
      icon: Palette,
      title: t("creativeActivities"),
      description: t("creativeActivitiesDesc"),
      image: "https://www.shutterstock.com/image-photo/vapi-gujarat-india-november-21-260nw-2714615055.jpg"
    },
    {
      icon: Dumbbell,
      title: t("sportsGames"),
      description: t("sportsGamesDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCoeg3UMfccR5soBX-K2mlKQEhtvi3We-j7XjaX2rjOg&s=10"
    },
    {
      icon: Users,
      title: t("activityLearning"),
      description: t("activityLearningDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZX0xL2BDvE1n0Q50qs9hS5f_55-OzIFTcDKcnlGOkKg&s=10"
    },
    {
      icon: Leaf,
      title: t("greenEnvironment"),
      description: t("greenEnvironmentDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTItBZGx5W3fSpPqD-T7QM9D5-Lblqd93ulDf8I4OEKug&s=100"
    },
    {
      icon: PartyPopper,
      title: t("celebrations"),
      description: t("celebrationsDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD3vpsXe4tx-fGjPsZqbjQqLHyW1UaTMSdnXNgOqt0ew&s=10"
    },
    {
      icon: Dumbbell,
      title: t("yogaActivities"),
      description: t("yogaActivitiesDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-5aSX5--BZOEC7GQwGYxZKELdwXiZcIEuxCwEAxTnNw&s=10"
    },
    {
      icon: Bus,
      title: t("transport"),
      description: t("transportDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA82YIz2OHgDTOCDoCs5gqSjCvwW6jGGmJR2bMIkUxRQ&s=10"
    },
    {
      icon: Monitor,
      title: t("computerLab"),
      description: t("computerLabDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuGaKTYr6yAu9wlmwrXC8tTjo5hHdSBe2VqTQIEtVdDg&s=10"
    },
    {
      icon: Dumbbell,
      title: t("playground"),
      description: t("playgroundDesc"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgZKNWxoZjDApGFj5sp7C5eHCtZLzVUKx1ATolzHRweg&s=10"
    }
  ];

  return (
    <main className="facilities-page">

      {/* INTRO */}
      <section className="facilities-intro">
        <span>{t("learningEnvironment")}</span>
        <h2>{t("everythingSupportsLearning")}</h2>
        <p>{t("facilitiesIntroDescription")}</p>
      </section>

      {/* FACILITIES GRID */}
      <section className="facilities-grid">
        {facilities.map(({ icon: Icon, title, description, image }, index) => (
          <div className="facility-card" key={index}>
            <div className="facility-image">
              <img src={image} alt={title} loading="lazy" />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>

            <div className="facility-content">
              <div className="facility-icon">
                <Icon size={25} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </section>

      {/* BOTTOM SECTION */}
      <section className="facilities-bottom">
        <ShieldCheck size={42} />
        <h2>{t("supportivePlace")}</h2>
        <p>{t("supportivePlaceDesc")}</p>
        <Link to="/contact" className="facilities-btn">
          {t("contactOurSchool")} <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Facilities;
