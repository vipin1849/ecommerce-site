import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter, // ✅ replaced FaXTwitter with FaTwitter
  FaBriefcase,
  FaBullhorn,
  FaGift,
  FaQuestionCircle,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      {/* ====== Top Footer ====== */}
      <div className="footer-top">
        {/* ABOUT Section */}
        <div className="footer-section">
          <h4>ABOUT</h4>
          <ul>
            <li>Contact Us</li>
            <li>About Us</li>
            <li>Careers</li>
            <li>Flipkart Stories</li>
            <li>Press</li>
            <li>Corporate Information</li>
          </ul>
        </div>

        {/* GROUP COMPANIES */}
        <div className="footer-section">
          <h4>GROUP COMPANIES</h4>
          <ul>
            <li>Myntra</li>
            <li>Cleartrip</li>
            <li>Shopsy</li>
          </ul>
        </div>

        {/* HELP */}
        <div className="footer-section">
          <h4>HELP</h4>
          <ul>
            <li>Payments</li>
            <li>Shipping</li>
            <li>Cancellation & Returns</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* CONSUMER POLICY */}
        <div className="footer-section">
          <h4>CONSUMER POLICY</h4>
          <ul>
            <li>Cancellation & Returns</li>
            <li>Terms Of Use</li>
            <li>Security</li>
            <li>Privacy</li>
            <li>Sitemap</li>
            <li>Grievance Redressal</li>
            <li>EPR Compliance</li>
          </ul>
        </div>

        {/* MAIL US */}
        <div className="footer-section">
          <h4>Mail Us:</h4>
          <p>
            Flipkart Internet Private Limited,<br />
            Buildings Alyssa, Begonia & Clove Embassy Tech Village,<br />
            Outer Ring Road, Devarabeesanahalli Village,<br />
            Bengaluru, 560103, Karnataka, India
          </p>
          <div className="social-icons">
            <FaFacebookF />
            <FaTwitter />
            <FaYoutube />
            <FaInstagram />
          </div>
        </div>

        {/* REGISTERED OFFICE */}
        <div className="footer-section">
          <h4>Registered Office Address:</h4>
          <p>
            Flipkart Internet Private Limited,<br />
            Buildings Alyssa, Begonia & Clove Embassy Tech Village,<br />
            Outer Ring Road, Devarabeesanahalli Village,<br />
            Bengaluru, 560103, Karnataka, India
          </p>
          <p>
            CIN: U51109KA2012PTC066107<br />
            Telephone: <span className="phone">044-45614700 / 044-67415800</span>
          </p>
        </div>
      </div>

      {/* ====== Bottom Footer ====== */}
      <div className="footer-bottom">
        <div className="footer-links">
          <div><FaBriefcase /> Become a Seller</div>
          <div><FaBullhorn /> Advertise</div>
          <div><FaGift /> Gift Cards</div>
          <div><FaQuestionCircle /> Help Center</div>
        </div>

        <div className="copyright">
          © 2007–2025 Flipkart.com
        </div>

        <div className="payment-icons">
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/50/Rupay-Logo.png" alt="Rupay" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/16/Discover_Card_logo.svg" alt="Discover" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
