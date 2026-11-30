
import { Link } from "react-router-dom";
import { Activity, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link to="/" className="logo footer-logo">
            <Activity />
            <span>SYNTH<span className="logo-highlight">CITY</span></span>
          </Link>
          <p>
            Designing intelligent experiences for the next generation
            of connected living.
          </p>
        </div>

        <div className="footer-navigation">
          <strong>EXPLORE</strong>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/technology">Technology</Link>
        </div>

        <div className="footer-navigation">
          <strong>PLATFORM</strong>
          <Link to="/operations">Operations</Link>
          <Link to="/analytics">Analytics</Link>
          <Link to="/contact">Contact</Link>
          <a href="#top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SYNTHCITY. ALL RIGHTS RESERVED.</span>
        <span>FUTURE LIVING SYSTEM · FRONTEND DEMO</span>
      </div>
    </footer>
  );
}

export default Footer;
