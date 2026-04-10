import React from "react";
import { eleves } from "../assets/listEleves";
import Eleve from "./eleve/Eleve";
import styles from "./ListEleves.module.css";

const ListEleves = () => {
  return (
    <div className={styles.listEleves}>
      {eleves.map((eleve) => (
        <Eleve key={eleve.id} eleve={eleve} />
      ))}
    </div>
  );
};

export default ListEleves;
