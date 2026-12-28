import "./home.css";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/saurabh-lomte-188a68216/",
    src: "./linked-in.png",
    name: "Linked-In",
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
  { href: "#", src: "./facebook.png", name: "Facebook" },
];

function Home() {
  return (
    <div className="home">
      <div className="my-info flex flex-col lg:flex-row items-center">
        <div className="flex flex-col items-center w-full lg:w-1/2">
          <h2 className="font-bold text-center">Saurabh Lomte</h2>
          <span className="profession font-bold">
            ( Java Full-Stack Developer )
          </span>
          <p className="about-me">
            Software Developer with 3+ years of experience in developing
            scalable and high-performance full-stack web applications using
            Java, Spring Boot, SQL, Angular, TypeScript, and JavaScript.
            Experienced in building RESTful APIs, implementing backend business
            logic, database integration, and developing responsive user
            interfaces. Skilled in Spring Boot, Hibernate/JPA, MySQL, Angular
            and reusable component architecture.
          </p>
          <div className="socail-links flex flex-wrap justify-center">
            {socialLinks.map(({ href, src, name }) => (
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
        </div>
        <div className="w-full lg:w-1/2">
          <img
            src="./my-photo.png"
            alt="Saurabh Lomte"
            className="my-photo"
            decoding="async"
          />
        </div>
      </div>

      <h2 className="what-i-do-heading font-bold text-center">What I Do ?</h2>

      <div className="what-i-do flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2">
          <img className="work-img" src="./my-work.jpg" alt="my work" />
        </div>
        <div className="w-full lg:w-1/2">
          <h2 className="text-center font-bold">Frontend Development</h2>
          <div className="coding flex justify-center">
            <img className="tech-stack" src="./html-5.png" alt="HTML" />
            <img className="tech-stack" src="./css.png" alt="CSS" />
            <img
              className="tech-stack"
              src="./java-script.png"
              alt="JavaScript"
            />
            <img className="tech-stack" src="./react.png" alt="React" />
            <img className="tech-stack" src="./angular.png" alt="Angular" />
          </div>
          <ul className="about-tech-stack">
            <li>
              ⚡ Build responsive and modern user interfaces using HTML, CSS,
              and JavaScript.
            </li>
            <li>
              ⚡ Using modern frameworks / libraries to build dynamic and
              scalable web applications (Angular & React).
            </li>
            <li>
              ⚡ Optimize performance and improve user experience across
              devices.
            </li>
          </ul>
        </div>
      </div>

      <div className="what-i-do flex flex-col-reverse lg:flex-row items-center">
        <div className="w-full lg:w-1/2">
          <h2 className="text-center font-bold">Backend Development</h2>
          <div className="coding flex justify-center">
            <img className="tech-stack" src="./java.png" alt="Java" />
            <img className="tech-stack" src="./mysql.png" alt="MySQL" />
            <img
              className="tech-stack"
              src="./springboot.png"
              alt="Spring Boot"
            />
          </div>
          <ul className="about-tech-stack">
            <li>
              ⚡ Design and implement secure, RESTful APIs using Java, Spring
              Boot, and Spring Web.
            </li>
            <li>
              ⚡ Build scalable endpoints with secure authentication, request
              validation, and optimized JSON data handling.
            </li>
            <li>
              ⚡ Integrate seamless CRUD operations with MySQL databases using
              Hibernate / Spring Data JPA.
            </li>
          </ul>
        </div>
        <div className="w-full lg:w-1/2">
          <img
            className="work-img"
            src="./backend_tech.png"
            alt="backend tech"
          />
        </div>
      </div>

      <h2 className="footer text-center font-bold">
        Made with ❤️ by Saurabh Kishor Lomte
      </h2>
    </div>
  );
}

export default Home;
