import React from "react";
import styles from "./Competences.module.css";

const Competences = ({ competences }) => {
  return (
    <div className={styles.competencesContainer}>
      <h3 className={styles.competencesTitle}>Compétences</h3>
      <ul className={styles.competencesList}>
        {competences.map((competence, index) => (
          <li className={styles.competence} key={index}>
            {competence}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Competences;
