
import { useState } from "react";
import { X, Camera } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "./Gallery.css";

function Gallery() {
  const { t } = useLanguage();

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const photos = [
    {
      image: "/school1.jpeg",
      title: t("learningTogether"),
      category: "Classroom"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBB1yEl0hgG9UakOe2PJX8f7lOD5V8WvfuSOymMkMvSQ&s=10",
      title: t("morningAssembly"),
      category: "Prayer"
    },
    {
      image: "https://npshsr.com/images/2024-2025/gmc-events/kg-diwali-2024/kg-diwali-2024-5.jpg",
      title: t("creativeLearning"),
      category: "Activities"
    },
    {
      image: "/school3.jpeg",
      title: t("schoolCelebration"),
      category: "Events"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLLcDrtoENA0X0g2XNpAcKxvUpSLSsnGq63hbOjpQ5TA&s=10",
      title: t("funActivities"),
      category: "Activities"
    },
    {
      image: "/school2.jpeg",
      title: t("schoolMemories"),
      category: "Classroom"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJBAKWBt8J1sIihXU2Wm17xCC8M76OnxKbiEouB-YSQQ&s=10",
      title: t("learningMoments"),
      category: "Classroom"
    },
    {
      image: "https://media.easy-peasy.ai/27feb2bb-aeb4-4a83-9fb6-8f3f2a15885e/c0f8086a-9923-436a-8c46-966dc7135e29_thumb.webp",
      title: t("outdoorActivities"),
      category: "Activities"
    }
  ];

  const categories = [
    { value: "All", label: t("allPhotos") },
    { value: "Prayer", label: t("prayer") },
    { value: "Classroom", label: t("classroom") },
    { value: "Activities", label: t("activities") },
    { value: "Events", label: t("events") }
  ];

  const categoryLabel = (category) =>
    categories.find((item) => item.value === category)?.label || category;

  const filteredPhotos = activeCategory === "All"
    ? photos
    : photos.filter(photo => photo.category === activeCategory);

  return (
    <main className="gallery-page">

      {/* HEADING */}
      <section className="gallery-heading">
        <span>{t("glimpsesSchool")}</span>
        <h1>
          {t("ourSchool")} <strong>{t("ourMemories")}</strong>
        </h1>
        <p>{t("galleryHeroDescription")}</p>
      </section>

      {/* FEATURED IMAGE */}
      <section className="gallery-feature">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvKYt9vw8MRR87qWmhfIivPu7lq89_tLp1c3-pCUhqMw&s=10"
          alt={t("schoolLearningMoments")}
        />

        <div className="feature-overlay">
          <span>{t("capturingLittleMoments")}</span>
          <h2>{t("beautifulMemories")}<br />{t("brightFutures")}</h2>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="gallery-section">

        <div className="gallery-title">
          <div>
            <span>{t("photoCollection")}</span>
            <h2>{t("momentsMatter")}</h2>
          </div>
          <Camera size={35} />
        </div>

        {/* FILTERS */}
        <div className="gallery-filters">
          {categories.map(category => (
            <button
              key={category.value}
              className={activeCategory === category.value ? "active" : ""}
              onClick={() => setActiveCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* GALLERY GRID */}
        <div className="gallery-grid">
          {filteredPhotos.map((photo, index) => (
            <div
              className={`gallery-item item-${index % 4}`}
              key={photo.title}
              onClick={() => setSelectedPhoto(photo)}
            >
              <img src={photo.image} alt={photo.title} />

              <div className="gallery-overlay">
                <span>{categoryLabel(photo.category)}</span>
                <h3>{photo.title}</h3>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* BOTTOM SECTION */}
      <section className="gallery-bottom">
        <span>ATULYA VIDYALAYA GOGAWA</span>
        <h2>{t("everyPictureStory")}</h2>
        <p>{t("galleryBottomDescription")}</p>
      </section>

      {/* IMAGE PREVIEW */}
      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label={t("closeImage")}
          >
            <X size={27} />
          </button>

          <div
            className="lightbox-content"
            onClick={e => e.stopPropagation()}
          >
            <img src={selectedPhoto.image} alt={selectedPhoto.title} />
            <h3>{selectedPhoto.title}</h3>
            <p>{categoryLabel(selectedPhoto.category)}</p>
          </div>
        </div>
      )}

    </main>
  );
}

export default Gallery;
