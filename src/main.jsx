import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

/* Lightweight scroll-reveal: adds .is-visible to any .reveal element when it enters the viewport */
if (typeof window !== "undefined" && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-reveal");

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
  );

  const reveal = () => {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    els.forEach((el) => io.observe(el));
  };

  // run after initial paint
  window.requestAnimationFrame(() => setTimeout(reveal, 100));
  window.addEventListener("load", reveal);

  // Use MutationObserver to watch for dynamically added reveal elements (e.g. inside tab switches)
  const observer = new MutationObserver((mutations) => {
    let shouldCheck = false;
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node;
          if (el.classList?.contains("reveal") || el.querySelector?.(".reveal")) {
            shouldCheck = true;
            break;
          }
        }
      }
      if (shouldCheck) break;
    }
    if (shouldCheck) {
      reveal();
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

