import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import "./Loader.css";

function Page({ children }) {
  const ref = useRef(null);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    // lazy images ka wait nahi karte, wo scroll karne par load hoti hain
    const pending = [...ref.current.querySelectorAll("img")].filter(
      (img) => img.loading !== "lazy" && !img.complete
    );

    if (pending.length === 0) {
      setLoading(false);
      return;
    }

    let left = pending.length;
    const done = () => {
      left -= 1;
      if (left === 0) setLoading(false);
    };

    pending.forEach((img) => {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    });

    // slow network par bhi spinner 5 sec se zyada nahi rahega
    const timer = setTimeout(() => setLoading(false), 5000);

    return () => {
      clearTimeout(timer);
      pending.forEach((img) => {
        img.removeEventListener("load", done);
        img.removeEventListener("error", done);
      });
    };
  }, []);

  return (
    <div className="page-wrap">
      {loading && <div className="spinner" role="status" aria-label="Loading" />}
      <div ref={ref} className={loading ? "page-hidden" : ""}>
        {children}
      </div>
    </div>
  );
}

function PageLoader({ children }) {
  const { pathname } = useLocation();
  // key badalne se har naye page par loader dobara chalta hai
  return <Page key={pathname}>{children}</Page>;
}

export default PageLoader;