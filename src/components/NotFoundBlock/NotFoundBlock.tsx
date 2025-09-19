import React from "react";

import styles from "./NotFoundBlock.module.scss";

export function NotFoundBlock() {
  return (
    <div className={styles.root}>
      <h1>Ошибка 404</h1>
      <h2 className={styles.description}>Страницы не существует 👺</h2>
    </div>
  );
}
