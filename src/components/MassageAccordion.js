import React from "react";

import { SERVICES } from "../data/services";
import { useServiceModal } from "./ServiceModal";
import styles from "./MassageAccordion.module.css";

export default function MassageAccordion() {
  const { openService } = useServiceModal();

  return (
    <section className={styles.section} id="main">
      <div className={styles.intro}>
        <h2 className={styles.intro_title}>Masažo paslaugos</h2>
        <p className={styles.intro_sub}>
          Paslaugos teikiamos profilaktiniais, išvaizdos koregavimo, kosmetiniais,
          celiulito gydymo, skausmų mažinimo ir antistresiniais tikslais.
        </p>
        <div className={styles.intro_details}>
          <p>
            Masažo metu naudojami įvairūs efektyvūs šiuolaikinio masažo prietaisai, skirti tiksliau
            dozuoti procedūros intensyvumą kliento patogumui.
          </p>
          <p>
            Siūlau pasirinkimą iš įvairių masažo technikų, bei galiu padėti išsirinkti tinkamą
            procedūrą pagal asmeninius poreikius.
          </p>
          <p>Taip pat teikiu rekomendacijas masažo ilgalaikiams kursams.</p>
        </div>
      </div>

      <div className={styles.cards_wrap}>
        <div className={styles.cards}>
          {SERVICES.map(({ name, popular }) => (
            <button
              key={name}
              className={`${styles.card} ${popular ? styles.card_popular : ""}`}
              onClick={() => openService(name)}
              aria-haspopup="dialog"
            >
              {popular && <span className={styles.badge}>Populiarus</span>}
              <span className={styles.card_name}>{name}</span>
              <span className={styles.card_cta}>Sužinoti daugiau →</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
