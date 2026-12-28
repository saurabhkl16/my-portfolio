import "./project.css";

const projects = [
  {
    title: "Employee Management",
    desc: "Built using HTML, CSS, and JavaScript.",
    date: "Jan 2026",
    tech: ["/html-5.png", "/css.png", "/java-script.png"],
  },
  {
    title: "My Portfolio",
    desc: "Developed using React to create a Single Page Application (SPA).",
    date: "Feb 2026",
    tech: ["/html-5.png", "/css.png", "/java-script.png", "/react.png"],
  },
  {
    title: "Food Delivery App",
    desc: "Allows users to browse restaurants, place orders, and track deliveries in real time.",
    date: "March 2026",
    tech: ["/angular.png", "/java.png", "/mysql.png"],
  },
];

function Projects() {
  return (
    <div className="projects">
      <div className="top-content flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2">
          <img className="hero-img" src="./projects.avif" alt="projects" />
        </div>
        <div className="w-full lg:w-1/2 text-center">
          <h2 className="main-title font-bold">Projects</h2>
          <p className="intro">
            My projects make use of a wide variety of the latest technology
            tools. My best experience was creating an employee management system
            and connecting it with APIs.
          </p>
        </div>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h2 className="font-bold">{project.title}</h2>
            <p>{project.desc}</p>
            <p className="project-date">{project.date}</p>
            <div className="project-languages">
              {project.tech.map((img) => (
                <img key={img} src={img} alt={img.slice(1, -4)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
