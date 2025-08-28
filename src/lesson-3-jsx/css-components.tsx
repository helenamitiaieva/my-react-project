// css modules
// Щоб увімкнути CSS-модулі, достатньо зберігати стилі у файлах з розширенням .module.css. Наприклад:

// ==============================================

/* src/components/Alert.module.css */

// .alert {
//   padding: 12px 16px;
//   background-color: gray;
//   border-radius: 4px;
//   color: white;
// }

// ==============================================

// Це звичайний CSS, але збірник (Vite) перетворить клас .alert у щось на кшталт Alert_alert__a9e71, щоб зробити його унікальним.

// Тепер у компоненті підключаємо ці стилі через import:

// ==============================================

// src/components/Alert.tsx

// import css from "./Alert.module.css";

// export default function Alert() {
//   return <p className={css.alert}>This is alert text</p>;
// }

// css – це об’єкт, який містить відповідності:{ alert: "Alert_alert__a9e71" }
// css.alert – ми використовуємо ім’я класу так, ніби звертаємось до властивості об’єкта

// ==============================================

// Підсумок

// ?		1. CSS-модулі – це окремі .module.css файли, які прив’язані до конкретного компонента.

// Наприклад:
// 📄 Button.module.css

// .primary {
//   background-color: blue;
//   color: white;
//   padding: 10px 20px;
// }

//? 	2.	Класи стають локальними: їх не видно іншим компонентам.

// .primary → Button_primary__a1b2c

//?     3.  Ви імпортуєте модуль як об’єкт і звертаєтесь до класів через css.className

// import styles from "./Button.module.css";

// export default function Button() {
//   return <button className={styles.primary}>Click me</button>;
// }