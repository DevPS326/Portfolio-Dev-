import React, { useState } from "react";
import "./Contact.css";
import theme from "../../assets/theme.png";

import { Github, Mail,Linkedin } from "lucide-react";

const Contact = () => {
  const [result, setResult] = useState(""); 

     const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "71a215e4-023f-4bf5-b9bc-02efaa0b4496");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message || "Submission failed");
      }
    } catch (err) {
      console.error(err);
      setResult("Network error. Please try again.");
    }
  };



  return (
    <div id='contact' className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme} alt="theme" />
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I’m always excited to connect with like-minded people, whether it’s
            about tech, collaboration, or simply sharing ideas. If you have a
            project in mind, an opportunity to discuss, or even just a question,
            feel free to reach out — I’d love to hear from you!
          </p>

          <div className="contact-details">
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
            <label htmlFor="">Your Name</label>
            <input name="name" type="text" placeholder="Enter your name" required />
            <label htmlFor="">Your Email</label>
            <input name="email" type="email" placeholder="Enter your email" required />
            <label htmlFor="">Message</label>
            <label htmlFor="">Write your message here</label>
            <textarea name="message"  rows="8" placeholder="Enter your message"></textarea>
            <button className="contact-submit" type="submit">Submit now</button>

            {/* notification */}
            {result && (
              <p className="contact-result" aria-live="polite">
                {result}
              </p>
            )}
        </form>
      </div>
    </div>
  );
};

export default Contact;
