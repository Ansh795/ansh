
import { useState, type FormEvent } from "react";

import {
  Mail,
  MessageCircle,
  Send,
  Trophy,
  User,
  MapPin,
  Star,
  Camera,
  CheckCircle,
} from "lucide-react";

import PageHero from "../Components/PageHero";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return;
    }

    setSubmitted(true);
  }

  function resetForm() {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
  }

  return (
    <main className="kohli-contact-page">

      {/* PAGE HERO */}

      <PageHero
        subtitle="THE KING OF CRICKET"
        title="Virat Kohli – The Legend"
        description="Passion. Discipline. Determination. Celebrate the mindset of a legend who inspires millions."
      />

      {/* CONTACT SECTION */}

      <section className="kohli-contact-section">

        <div className="kohli-contact-heading">

          <span className="kohli-eyebrow">
            <Trophy size={16} />
            CONNECT WITH THE LEGACY
          </span>

          <h2>
            Greatness is built
            <br />
            <span>one day at a time.</span>
          </h2>

          <p>
            Have a question, suggestion, or message?
            Get in touch with our website team.
          </p>

        </div>

        <div className="kohli-contact-grid">

          {/* LEFT INFORMATION PANEL */}

          <div className="kohli-info-panel">

            {/* QUOTE CARD */}

            <div className="kohli-quote-card">

              <Star size={25} />

              <h3>THE MINDSET OF A CHAMPION</h3>

              <p>
                Believe in yourself, work hard, stay focused,
                and keep improving every single day.
              </p>

              <span>THE SPIRIT OF CRICKET</span>

            </div>

            {/* EMAIL */}

            <div className="kohli-info-card">

              <div className="kohli-info-icon">
                <Mail size={21} />
              </div>

              <div>
                <h4>Email</h4>
                <p>hello@synthcity.example</p>
              </div>

            </div>

            {/* SUPPORT */}

            <div className="kohli-info-card">

              <div className="kohli-info-icon">
                <MessageCircle size={21} />
              </div>

              <div>
                <h4>Website Support</h4>
                <p>Send us your questions and feedback.</p>
              </div>

            </div>

            {/* PLATFORM */}

            <div className="kohli-info-card">

              <div className="kohli-info-icon">
                <MapPin size={21} />
              </div>

              <div>
                <h4>Our Platform</h4>
                <p>VIRAT KOHLI — THE LEGACY</p>
              </div>

            </div>

            {/* SOCIAL LINKS */}

            <div className="kohli-social">

              <h4>FOLLOW THE CRICKET JOURNEY</h4>

              <a
                href="https://www.instagram.com/virat.kohli/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Camera size={21} />
                Instagram
              </a>

              <a
                href="https://www.bcci.tv/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Trophy size={21} />
                BCCI
              </a>

            </div>

          </div>

          {/* RIGHT CONTACT FORM */}

          <div className="kohli-form-panel">

            {!submitted ? (

              <>

                <div className="kohli-form-heading">

                  <span>LET'S CONNECT</span>

                  <h3>Send a Message</h3>

                  <p>We would love to hear from you.</p>

                </div>

                <form onSubmit={handleSubmit}>

                  {/* NAME */}

                  <div className="kohli-form-group">

                    <label htmlFor="kohli-name">
                      Your Name
                    </label>

                    <div className="kohli-input-wrap">

                      <User size={18} />

                      <input
                        id="kohli-name"
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />

                    </div>

                  </div>

                  {/* EMAIL */}

                  <div className="kohli-form-group">

                    <label htmlFor="kohli-email">
                      Email Address
                    </label>

                    <div className="kohli-input-wrap">

                      <Mail size={18} />

                      <input
                        id="kohli-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />

                    </div>

                  </div>

                  {/* SUBJECT */}

                  <div className="kohli-form-group">

                    <label htmlFor="kohli-subject">
                      Subject
                    </label>

                    <div className="kohli-input-wrap">

                      <Star size={18} />

                      <input
                        id="kohli-subject"
                        type="text"
                        placeholder="Enter subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                      />

                    </div>

                  </div>

                  {/* MESSAGE */}

                  <div className="kohli-form-group">

                    <label htmlFor="kohli-message">
                      Your Message
                    </label>

                    <textarea
                      id="kohli-message"
                      rows={5}
                      placeholder="Write your message here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />

                  </div>

                  {/* SUBMIT */}

                  <button
                    className="kohli-submit-btn"
                    type="submit"
                  >
                    Send Message
                    <Send size={18} />
                  </button>

                </form>

              </>

            ) : (

              /* SUCCESS SCREEN */

              <div className="kohli-success">

                <div className="kohli-success-icon">
                  <CheckCircle size={35} />
                </div>

                <span>MESSAGE RECEIVED</span>

                <h3>Thank You, {name}!</h3>

                <p>
                  Your message has been recorded successfully
                  in this demo. It has not been sent to an
                  email server.
                </p>

                <button
                  className="kohli-submit-btn"
                  onClick={resetForm}
                  type="button"
                >
                  Send Another Message
                </button>

              </div>

            )}

          </div>

        </div>

      </section>

      {/* BOTTOM BANNER */}

      <section className="kohli-bottom-banner">

        <div className="kohli-banner-content">

          <span>
            THE KING. THE LEGACY. THE INSPIRATION.
          </span>

          <h2>NEVER STOP BELIEVING.</h2>

          <p>
            Keep chasing excellence. Keep making history.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Contact;
