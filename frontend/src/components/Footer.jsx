
import { Link } from "react-router-dom";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  Heart
} from "lucide-react";
import "./Footer.css";

// Add your details here
const developerName = "Vishakha Rathod"
const developerEmail = "rvishakha901@gmail.com";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <Link to="/" className="footer-logo">
            <div className="footer-logo-icon">
              <GraduationCap size={30} />
            </div>
            <div>
              <h2>ATULYA</h2>
              <span>VIDYALAYA GOGAWA</span>
            </div>
          </Link>

          <p>
            Building bright futures through quality education,
            encouragement and opportunities to grow.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/academics">Academics</Link>
          <Link to="/facilities">Facilities</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <MapPin size={18} />
            Bajrangpur Road, Mela Ground, Gogawa
          </p>

          <p>
            <Phone size={18} />
            7747955938
          </p>

          <p>
            <Mail size={18} />
           atulyasevafoundation@gmail.com
          </p>

          <p>
            <Clock size={18} />
            9:30 AM - 3:00 PM
          </p>
        </div>

      </div>


<div className="footer-bottom">
  <p>
    © {new Date().getFullYear()} Atulya Vidyalay Gogawa.
    All Rights Reserved.
  </p>

  <div className="footer-made-by">
    <span>Made by <strong>Vishakha Rathod </strong></span>

    <a href="mailto:your-email@example.com">
      <Mail size={14} />
      rvishakha901@gmail.com    </a>

    
  </div>
</div>
</footer>
);
}
export default Footer;