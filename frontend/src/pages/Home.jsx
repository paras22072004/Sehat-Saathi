import { Link } from "react-router-dom";
import Slider from "react-slick";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Home.css";
import SymptomChecker from "./SymptomChecker.jsx";
import myVideo from "../myVideo.mp4";
import doctorimg from  "../assets/img1.jpeg";
import ashaimg from  "../assets/img2.jpeg";
import {
  FaUserMd,
  FaHospital,
  FaHandsHelping,
  FaHeartbeat,
  FaUsers,
  FaShieldAlt,
  FaStethoscope,
} from "react-icons/fa";

const placeholderImage = "https://via.placeholder.com/1200x600";
const placeholderCardImage = "https://via.placeholder.com/400x500";

const LandingPage = () => {
  const heroSlides = [
    {
      headline: "Connecting Villages to Quality Healthcare",
      subheadline: "SehatSathi bridges rural communities with doctors and hospitals through technology.",
      ctaText: "Join as Doctor",
      ctaLink: "/login/doctor",
      imageUrl: doctorimg,
    },
    {
      headline: "Empowering ASHA Workers",
      subheadline: "Training and digital tools to support every health mission worker.",
      ctaText: "Join as ASHA Worker",
      ctaLink: "/login/asha",
      imageUrl: placeholderImage,
    },
    {
      headline: "Digitizing Rural Health",
      subheadline: "Hospitals can now reach rural patients faster with our connected platform.",
      ctaText: "Register Hospital",
      ctaLink: "/login/hospital",
      imageUrl: placeholderImage,
    },
  ];

  const roles = [
    {
      title: "Doctor",
      desc: "Provide online consultations, prescriptions, and health advice to remote patients.",
      img: doctorimg,
      icon: <FaUserMd size={40} />,
      link: "/login/doctor",
    },
    {
      title: "ASHA Worker",
      desc: "Connect patients to doctors, record symptoms, and assist in awareness programs.",
      img: ashaimg,
      icon: <FaHandsHelping size={40} />,
      link: "/login/volunteer",
    },

  ];

  const features = [
    { icon: <FaHeartbeat />, title: "Instant Consultations", text: "Get help from verified doctors quickly." },
    { icon: <FaUsers />, title: "Community Support", text: "ASHA workers bridge healthcare gaps locally." },
    { icon: <FaShieldAlt />, title: "Safe & Secure", text: "Your medical data is private and encrypted." },
    { icon: <FaStethoscope />, title: "Accurate Diagnosis", text: "Doctors access digital records and symptoms." },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const whySettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }],
  };

  return (
    <div className="landing-page__container">

      <section className="landing-page__intro-section">
        <div className="landing-page__intro-container">
          <div className="landing-page__intro-left">
            <h1>Welcome to SehatSathi</h1>
            <p>
              Bridging the gap between rural communities and quality healthcare through digital connectivity and ASHA empowerment.
            </p>
            <p>
              Check your symptoms below and get instant guidance from certified doctors.
            </p>
          </div>

          <div className="landing-page__intro-right">
            <SymptomChecker />
          </div>
        </div>
      </section>

 {/* Video */}
        <section className="video-sectionhome">
          <div className="site-inner">
            <div className="video-containerhome">
              {/* no controls attribute -> hides pause/play UI & progress in normal usage */}
              <video className="custom-videohome" autoPlay loop muted playsInline>
                <source src={myVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </section>


      <section className="landing-page__banner-section">
        {/* <img
          src="/path-to-your-banner-image.png"
          alt="SehatSathi Banner"
          className="landing-page__banner-img"
        /> */}
      </section>




      
      <section className="landing-page__roles-section">
        <h2>Join the SehatSathi Network</h2>
        <div className="landing-page__roles-grid">
          {roles.map((role, index) => (
            <Link to={role.link} key={index} className="landing-page__role-card" style={{ backgroundImage: `url(${role.img})` }}>
              <div className="landing-page__role-card-overlay"></div>
              <div className="landing-page__role-card-content">
                {role.icon}
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                <span className="landing-page__role-card-cta">Join Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="landing-page__why-section">
        <h2>Why Choose SehatSathi?</h2>
        <Slider {...whySettings}>
          {features.map((feature, index) => (
            <div key={index} className="landing-page__why-card">
              <div className="landing-page__why-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </Slider>
      </section>

      <section className="landing-page__impact-section">
        <div className="landing-page__impact-content">
          <h2>Impact So Far</h2>
          <p>Through digital health and local empowerment, SehatSathi has improved rural healthcare accessibility.</p>
          <div className="landing-page__impact-stats">
            <div><h3>500+</h3><p>Villages Connected</p></div>
            <div><h3>120+</h3><p>Active Doctors</p></div>
            <div><h3>250+</h3><p>ASHA Workers Onboarded</p></div>
          </div>
        </div>
      </section>

      <section className="landing-page__help-sectionh">
        <div className="landing-page__help-containerh">
          <div className="landing-page__help-texth">
            <h2>Need Help?</h2>
            <p>Submit your details and an ASHA worker or doctor will contact you soon.</p>
          </div>
          <form
            className="landing-page__help-formh"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Request submitted! Our health team will contact you soon.");
            }}
          >
            <input type="text" placeholder="Your Name" required />
            <input type="tel" placeholder="Phone Number" required />
            <input type="text" placeholder="Village / Pincode" required />
            <button type="submit" className="landing-page__btn-primary">Request Help</button>
          </form>
        </div>
      </section>



    </div>
  );
};

export default LandingPage;
