import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { SERVICES } from "../data/services";
import styles from "./MassageAccordion.module.css";
import mdStyles from "./markdown.module.css";

const ServiceModalContext = createContext({ openService: () => {}, closeService: () => {} });

export function useServiceModal() {
  return useContext(ServiceModalContext);
}

/** Holds which service modal is open; any component can call openService(name). */
export function ServiceModalProvider({ children }) {
  const [openName, setOpenName] = useState(null);
  const openService = useCallback((name) => setOpenName(name), []);
  const closeService = useCallback(() => setOpenName(null), []);
  const service = SERVICES.find((s) => s.name === openName) || null;

  useEffect(() => {
    if (!service) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenName(null);
    };
    document.addEventListener("keydown", onKey);
    // Lock background scroll (position:fixed also works on iOS Safari) and restore on close.
    const scrollY = window.scrollY;
    const body = document.body.style;
    const prev = { overflow: body.overflow, position: body.position, top: body.top, width: body.width };
    body.overflow = "hidden";
    body.position = "fixed";
    body.top = "-" + scrollY + "px";
    body.width = "100%";
    return () => {
      document.removeEventListener("keydown", onKey);
      Object.assign(body, prev);
      window.scrollTo(0, scrollY);
    };
  }, [service]);

  return (
    <ServiceModalContext.Provider value={{ openService, closeService }}>
      {children}
      {service && (
        <div
          className={styles.overlay}
          onClick={closeService}
          role="dialog"
          aria-modal="true"
          aria-label={service.name}
        >
          <div className={styles.lightbox} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightbox_header}>
              <div>
                <h3 className={styles.lightbox_title}>{service.name}</h3>
                <div className={styles.lightbox_pricing}>
                  <span className={styles.price}>{service.price}€</span>
                  <span className={styles.duration}>{service.duration} min</span>
                </div>
              </div>
              <button className={styles.lightbox_close} onClick={closeService} aria-label="Uždaryti" autoFocus>
                ×
              </button>
            </div>
            <div className={styles.lightbox_body}>
              {service.image && <img src={service.image.src} alt={service.image.alt} />}
              <ReactMarkdown
                className={mdStyles.reactMarkDown}
                children={service.description}
                remarkPlugins={[remarkGfm]}
              />
            </div>
          </div>
        </div>
      )}
    </ServiceModalContext.Provider>
  );
}
