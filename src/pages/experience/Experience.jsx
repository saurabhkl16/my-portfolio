import "./experience.css";

const jobs = [
  {
    title: "Frontend Developer",
    company: "Husys Consulting LTD 2.O",
    dates: "May 2023 - Dec 2024",
    place: "Hyderabad / WFH",
    logo: "./husys-logo.png",
    text: "I worked as a front-end developer for more than one year with the loan management system team. I am looking for a front-end or full-stack developer role. I have experience with the Angular framework, JavaScript, TypeScript, Java, and Bootstrap.",
  },
  {
    title: "SDE-1",
    company: "Novopay / Trustt",
    dates: "Jan 2022 - Mar 2023",
    place: "Bangalore",
    logo: "./trustt.png",
    text: "Worked as a software developer with the Loan Management system team. Collaborated with HDFC Bank to develop and optimize loan products, ensuring seamless functionality and alignment with client requirements. Designed web applications using Angular 8 & 13, TypeScript, JavaScript, and Bootstrap with API integration. Before starting development, multiple collaborations with the graphic designer and cooperation with the back-end developer were needed to build RESTful APIs. Updated the Novopay web app and website with the latest technologies.",
  },
  {
    title: "Full Stack Development Bootcamp",
    company: "Newton School",
    dates: "July 2021 - Jan 2022",
    place: "Bangalore",
    logo: "./neton-school-logo.png",
    text: "Completed an intensive Full Stack Web Development program from Newton School, where I gained strong foundations in modern web technologies including HTML, CSS, JavaScript, React, Node.js, and databases. Built multiple real-world projects focusing on frontend development, REST APIs, and scalable application architecture. Developed problem-solving skills through data structures and algorithms, and collaborated on projects using Git and modern development workflows.",
  },
];

function Experience() {
  return (
    <div className="experience">
      <div className="top-content flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2">
          <img className="hero-img" src="./Experience.avif" alt="experience" decoding="async" />
        </div>
        <div className="w-full lg:w-1/2 text-center">
          <h2 className="main-title font-bold">Experience</h2>
          <p className="subtitle">Work, Internship and Volunteership</p>
          <p className="intro">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod
            aliquid accusantium voluptatem fuga nulla unde!
          </p>
        </div>
      </div>

      <div className="experience-section">
        {jobs.map((job) => (
          <div className="job flex flex-col md:flex-row" key={job.company}>
            <div className="card-logo">
              <img className="company-logo" src={job.logo} alt={job.company} loading="lazy" />
            </div>
            <div className="job-info">
              <div className="card-top-section flex flex-wrap justify-between">
                <div>
                  <h3 className="font-bold">{job.title}</h3>
                  <p className="company">{job.company}</p>
                </div>
                <div>
                  <p className="font-bold">{job.dates}</p>
                  <p>{job.place}</p>
                </div>
              </div>
              <p className="description">{job.text}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="footer text-center font-bold">
        Made with ❤️ by Saurabh Kishor Lomte
      </h2>
    </div>
  );
}

export default Experience;