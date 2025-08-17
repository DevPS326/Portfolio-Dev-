import React from "react";
import "./Footer.css";
import { Github, Mail, Linkedin } from "lucide-react";

const Footer = () => {
  const openGmailCompose = (e) => {
    e.preventDefault();
    const to = "devpratapsingh8902@gmail.com";
    const subject = ""; // optional default subject
    const body = ""; // optional default body
    const url = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${encodeURIComponent(
      to
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const left = Math.round((window.screen.width - 800) / 2);
    const top = Math.round((window.screen.height - 600) / 2);
    const features = `toolbar=0,menubar=0,width=800,height=600,left=${left},top=${top},resizable=yes,scrollbars=yes`;

    const popup = window.open(url, "gmailCompose", features);

    if (!popup) {
      window.open(url, "_blank", "noopener");
    } else {
      popup.focus();
    }
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Dev Portfolio</h3>
          <p className="footer-tag">Building thoughtful web experiences</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <a href="#contact">Contact</a>
          <a href="#about">About</a>
        </nav>

        <div className="footer-social" aria-label="Social links">
          <a
            href="#"
            onClick={openGmailCompose}
            onKeyDown={(e) => {
              if (e.key === "Enter") openGmailCompose(e);
            }}
            title="Email"
            aria-label="Email"
            role="button"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://github.com/DevPS326"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/devpratapsingh300/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Dev Pratap Singh. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;