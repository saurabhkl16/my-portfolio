import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import Navbar from "./Components/Navbar/Navbar.jsx";
import PageLoader from "./Components/spinner/PageLoader.jsx";

const Home = lazy(() => import("./pages/home/Home.jsx"));
const Education = lazy(() => import("./pages/education/Education.jsx"));
const Experience = lazy(() => import("./pages/experience/Experience.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const Contact = lazy(() => import("./pages/contact/Contact.jsx"));

// import OpenSource from "./pages/open source/OpenSource.jsx";

// page ka code download hone tak ye spinner dikhega
const spinner = (
  <div className="page-wrap">
    <div className="spinner" role="status" aria-label="Loading" />
  </div>
);

function App() {
  return (
    <div>
      <Navbar />
      <div className="routes">
        <Suspense fallback={spinner}>
          {/* ye images load hone tak spinner dikhata hai */}
          <PageLoader>
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/home" element={<Home />} />
              <Route path="/education" element={<Education />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects" element={<Projects />} />
              {/* <Route path="/opensource" element={<OpenSource />} /> */}
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </PageLoader>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
