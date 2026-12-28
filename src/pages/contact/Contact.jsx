import "./contact.css";

const links = [
  {
    href: "https://www.linkedin.com/in/saurabh-lomte-188a68216/",
    src: "./linked-in.png",
    name: "LinkedIn",
  },
  {
    href: "https://wa.me/919881597119",
    src: "./whatsapp.png",
    name: "WhatsApp",
  },
  {
    href: "https://github.com/saurabhkl16",
    src: "./github.png",
    name: "Github",
  },
  {
    href: "https://instagram.com/yourprofile",
    src: "./instagram.png",
    name: "Instagram",
  },
  {
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=saurabhlom1998@gmail.com",
    src: "./gmail.png",
    name: "Gmail",
  },
  { href: "#", src: "./facebook.png", name: "Facebook" },
];

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Barad+Mudkhed+Nanded+431745";

function Contact() {
  return (
    <div className="contact">
      <div className="top-content flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2">
          <img
            className="profile-img"
            src="./contact-me.avif"
            alt="contact me"
            decoding="async"
          />
        </div>
        <div className="w-full lg:w-1/2 flex flex-col items-center text-center">
          <h2 className="main-title font-bold">Contact Me</h2>
          <p className="info">
            I am available on almost every social media. You can message me, I
            will reply within 24 hours. I can help you with Angular, React and
            Front-end Development.
          </p>
          <div className="contact-links flex flex-wrap justify-center">
            {links.map(({ href, src, name }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={src} alt={name} title={name} />
              </a>
            ))}
          </div>
          <a
            className="action-button"
            href="/saurabh_lomte_resume_java_fullstack.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            See My Resume
          </a>
        </div>
      </div>

      <div className="address flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2 flex flex-col items-center text-center">
          <h2 className="main-title font-bold">My Address</h2>
          <p className="info font-bold">
            At Post Barad, TQ Mudkhed, Dist Nanded
          </p>
          <p className="info font-bold">Pin : 431745 ( Maharashtra )</p>
          <p className="info font-bold">
            <a href="tel:+919881597119">+91 9881597119</a>
          </p>
          <a
            className="action-button"
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            See My Location
          </a>
        </div>
        <div className="w-full lg:w-1/2">
          <img className="map-img" src="./map.png" alt="map" loading="lazy" />
        </div>
      </div>

      <h2 className="footer text-center font-bold">
        Made with ❤️ by Saurabh Kishor Lomte
      </h2>
    </div>
  );
}

export default Contact;
