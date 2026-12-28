import "./education.css";

const profiles = [
  {
    href: "https://leetcode.com/u/sauarbhlom/",
    src: "./leet-code.png",
    name: "LeetCode",
  },
  {
    href: "https://www.hackerrank.com/profile/saurabhlom1998",
    src: "./hackerrank.png",
    name: "HackerRank",
  },
  {
    href: "https://www.kaggle.com/saurabhlomte",
    src: "./kaggle.png",
    name: "Kaggle",
  },
];

const education = [
  {
    title: "AI First Software Engineering Course",
    course: "Java, Spring Boot, MySQL",
    years: "2026",
    logo: "./Airtribe_logo.jpg",
    points: [
      "Started an intensive software engineering program focused on Data Structures & Algorithms, System Design, and Full-Stack Development with AI.",
      "Built end-to-end web applications using Angular, Java, MySQL, and Spring Boot, following industry best practices.",
      "Solved algorithmic problems covering arrays, linked lists, stacks, queues, graphs, dynamic programming, and greedy techniques.",
      "Developed RESTful APIs and implemented authentication, authorization, and secure backend architecture.",
    ],
  },
  {
    title: "Dr. Babasaheb Ambedkar Technological University",
    course: "B.Tech. in Computer Engineering",
    years: "2016 - 2021",
    logo: "./batu-logo.png",
    points: [
      "⚡ I have studied basic software engineering subjects like DS, Algorithms, DBMS, OS, CA, AI etc.",
      "⚡ Apart from this, I have done courses on Deep Learning, Data Science, Cloud Computing and Full Stack Development.",
      "⚡ I was selected for Merit cum Means Scholarship which is given to top 10% of students in college.",
    ],
  },
  {
    title: "Jawahar Navodaya Vidyalaya",
    course: "11 - 12th PCM Group",
    years: "2014 - 2016",
    logo: "./jnv-logo.png",
    points: [
      "⚡ I have studied subjects Maths, Physics and Chemistry.",
      "⚡ Also I have studied basic coding.",
    ],
  },
];

function Education() {
  return (
    <div className="education">
      <div className="top-content flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2">
          <img
            className="hero-img"
            src="./education.avif"
            alt="education"
            decoding="async"
          />
        </div>
        <div className="w-full lg:w-1/2 flex flex-col items-center text-center">
          <h2 className="main-title font-bold">Education</h2>
          <p className="subtitle">Basic Qualification and Certifications</p>
          <div className="education-links flex flex-wrap items-center justify-center">
            {profiles.map(({ href, src, name }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  className="education-link"
                  src={src}
                  alt={name}
                  title={name}
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="eduaction-chart">
        {education.map((item) => (
          <div className="card" key={item.title}>
            <div className="card-heading">
              <h2 className="font-bold">{item.title}</h2>
              <div className="card-meta flex flex-wrap items-center justify-between">
                <p className="font-bold">{item.course}</p>
                <span className="font-bold">{item.years}</span>
              </div>
            </div>
            <div className="card-content flex flex-col md:flex-row items-center">
              <img
                className="education-logo"
                src={item.logo}
                alt={item.title}
                loading="lazy"
              />
              <ul className="card-paragraph">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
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

export default Education;
