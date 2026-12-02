
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";
import "./Contact.css";

function Contact() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  // FORM VALIDATION
  const validate = () => {
    const newErrors = {};

    // Name: Hindi + English letters and spaces
    const nameRegex = /^[\p{L}\s]+$/u;

    if (!formData.name.trim()) {
      newErrors.name = t("nameRequired");
    } else if (formData.name.trim().length < 3) {
      newErrors.name = t("nameTooShort");
    } else if (!nameRegex.test(formData.name.trim())) {
      newErrors.name = t("nameInvalid");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = t("validEmail");
    }

    // Indian mobile number validation
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = t("validPhone");
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = t("messageRequired");
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t("messageTooShort");
    } else if (formData.message.trim().length > 500) {
      newErrors.message = t("messageTooLong");
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // PHONE INPUT
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      phone: value,
    }));

    if (errors.phone) {
      setErrors((prev) => ({
        ...prev,
        phone: "",
      }));
    }
  };

  // FORM SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!validate()) return;

    try {
      const response = await fetch(
  `${import.meta.env.VITE_API_URL}/api/enquiries`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error");
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setErrors({});

    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <span>{t("weAreHereToHelp")}</span>

        <h1>
          {t("getIn")} <strong>{t("touch")}</strong>
        </h1>

        <p>{t("contactHeroDescription")}</p>
      </section>

      <section className="contact-section">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <span className="contact-label">
            {t("contactInformation")}
          </span>

          <h2>{t("letsConnect")}</h2>

          <p>{t("contactInfoDescription")}</p>

          <div className="contact-item">
            <MapPin />
            <div>
              <h3>{t("ourAddress")}</h3>
              <p>Bajrangpur Road, Mela Ground, Gogawa</p>
            </div>
          </div>

          <div className="contact-item">
            <Phone />
            <div>
              <h3>{t("phoneNumber")}</h3>
              <p>7747955938</p>
            </div>
          </div>

          <div className="contact-item">
            <Mail />
            <div>
              <h3>{t("emailAddress")}</h3>
              <p>atulyavidhalaya@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <Clock />
            <div>
              <h3>{t("schoolTiming")}</h3>
              <p>{t("schoolHours")}</p>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-box">
          <span className="contact-label">
            {t("sendUsMessage")}
          </span>

          <h2>{t("contactForm")}</h2>

          {status === "success" && (
            <p className="success-message">
              {t("messageSent")}
            </p>
          )}

          {status === "error" && (
            <p className="error-message">
              {t("messageFailed")}
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate>

            {/* NAME */}
            <label>{t("yourName")}</label>


<input
  type="text"
  name="name"
  value={formData.name}
  onChange={(e) => {
    const value = e.target.value.replace(/[^\p{L}\s]/gu, "");

    setFormData((prev) => ({
      ...prev,
      name: value,
    }));

    setErrors((prev) => ({
      ...prev,
      name: "",
    }));
  }}
  placeholder={t("enterName")}
  maxLength={60}
/>
{errors.name && <small>{errors.name}</small>}


            {/* EMAIL */}
            <label>{t("emailAddress")}</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  email: e.target.value.trimStart(),
                }));
              }}
              placeholder={t("enterEmail")}
              maxLength={100}
            />

            {errors.email && <small>{errors.email}</small>}

            {/* PHONE */}
            <label>{t("phoneNumber")}</label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handlePhoneChange}
              placeholder={t("enterPhone")}
              maxLength={10}
              inputMode="numeric"
            />

            {errors.phone && <small>{errors.phone}</small>}

            {/* MESSAGE */}
            <label>{t("yourMessage")}</label>

            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder={t("writeMessage")}
              maxLength={500}
            />

            <small className="character-count">
              {formData.message.length}/500 {t("characters")}
            </small>

            {errors.message && <small>{errors.message}</small>}

            {/* SUBMIT */}
            <button type="submit">
              {t("sendMessage")} <Send size={17} />
            </button>

          </form>
        </div>
      </section>

      {/* SOCIAL LINKS */}
      <section className="contact-social">
        <span>{t("stayConnected")}</span>

        <h2>{t("connectWithUs")}</h2>

        <p>{t("followSchool")}</p>

        <div className="social-links">

          <a
            href="https://wa.me/918839390321"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-link"
          >
            <FaWhatsapp size={22} />
            WhatsApp
          </a>

          <a
            href="https://www.instagram.com/shushila_devi_vidhyapith_gogaw?hvrq=MWV4M3ZucTUydjk3cQ=="
            target="_blank"
            rel="noreferrer"
            className="instagram-link"
          >
            <FaInstagram size={22} />
            Instagram
          </a>

        </div>
      </section>

    </main>
  );
}

export default Contact;
