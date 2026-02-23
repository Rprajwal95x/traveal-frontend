import React from "react";


function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-wrapper">

        {/* LEFT SECTION */}
        <div className="contact-left">
          <h2>Contact Us</h2>

          <div className="contact-block">
            <h4>Address</h4>
            <p>
              Head Office: Suite 15, 17 Woodfield Road,  
              Fullerton QLD 4069 (By appointment only)
            </p>
          </div>

          <div className="contact-block">
            <h4>Support</h4>
            <p>
              Our Agnes Water office is the live chat and support hub
              and is open from 9am to 5pm, Monday to Friday.
            </p>
          </div>

          <div className="contact-block">
            <h4>Email</h4>
            <p className="email">support@travelworld.com</p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="contact-right">
          <h3>YES! Please send me your newsletter.</h3>
          <p>
            At Tourism Tribe, keeping you updated about opportunities
            to remain competitive and up to date with how to make the
            most of the tools is what we live for.
          </p>

          <p>
            Sign up below so you can get information that is relevant
            to your state (for grants etc) and your industry sector.
          </p>

          <button className="newsletter-btn">
            Subscribe Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Contact;
