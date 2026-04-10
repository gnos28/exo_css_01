import React from "react";

const Infos = ({ nom, prenom, dateDeNaissance }) => {
  const today = new Date();
  const age = Math.floor(
    (today.getTime() - new Date(dateDeNaissance).getTime()) /
      (1000 * 3600 * 24 * 365.25),
  );

  return (
    <div>
      <p>Nom: {nom}</p>
      <p>Prénom: {prenom}</p>
      <p>Âge: {age} ans</p>
    </div>
  );
};

export default Infos;
