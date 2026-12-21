import React from "react";

import styles from "./Starvac.module.css";

export default function Starvac() {
  return (
    <section className={styles.starvac} id="starvac" aria-labelledby="starvac-title">
      <div className={styles.container}>
        <div className={styles.text}>
          <h2 className={styles.title} id="starvac-title">Vakuuminis masažas Starvac SP2</h2>
          <p>
            Kabinete dabar atliekamas vakuuminis masažas profesionaliu prancūzišku aparatu
            Starvac SP2. Aparatas turi 21 programą, todėl procedūrą galima pritaikyti pagal
            kiekvieno kliento poreikius.
          </p>
          <p>Vakuuminis masažas taikomas:</p>
          <ul className={styles.list}>
            <li>celiulitui ir limfodrenažui;</li>
            <li>atpalaiduojamajam masažui ir „sunkių kojų“ programai;</li>
            <li>veidui;</li>
            <li>terapiniams tikslams – nugarai, rankoms ir kojoms;</li>
            <li>sportuojantiems – raumenų atsigavimui po krūvio.</li>
          </ul>
          <p>
            Masažas gerina kraujotaką ir limfotaką, padeda odai tapti stangresnei ir
            atpalaiduoja. Darbo su Starvac aparatu esu mokiusis STARVAC SP2 kursuose (2009 m.).
          </p>
          <p className={styles.note}>Kainos – skiltyje „Kainos“.</p>
        </div>
        <div className={styles.images}>
          <img
            src="/images/starvac-sp2-vakuuminio-masazo-aparatas.jpg"
            alt="Vakuuminio masažo aparatas Starvac SP2 masažo kabinete Kaune, Gričiupyje"
            loading="lazy"
            width="1200"
            height="1600"
          />
          <img
            src="/images/masazo-kabinetas-griciupis.jpg"
            alt="Masažo kabinetas Gričiupyje, Kaune – masažo stalas ir Starvac aparatas"
            loading="lazy"
            width="1600"
            height="1200"
          />
        </div>
      </div>
    </section>
  );
}
