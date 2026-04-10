import React from "react";
import styles from "./Photo.module.css";

const Photo = ({ pathPhoto }) => {
  return (
    <div className={styles.photoContainer}>
      <img src={pathPhoto} alt="photo" className={styles.photo} />
    </div>
  );
};

export default Photo;
