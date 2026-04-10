import React from "react";
import Photo from "./Photo";
import Infos from "./Infos";
import Competences from "./Competences";
import styles from "./Eleve.module.css";

const Eleve = ({ eleve }) => {
  return (
    <div className={styles.eleveCard}>
      <Photo pathPhoto={eleve.pathPhoto} />
      <Infos
        nom={eleve.nom}
        prenom={eleve.prenom}
        dateDeNaissance={eleve.dateDeNaissance}
      />
      <Competences competences={eleve.competences} />
    </div>
  );
};

export default Eleve;
