// Бібліотека clsx допомагає формувати значення className у зручній формі.

// npm install clsx

import clsx from "clsx";

const isPrimary = true;
const isDisabled = false;

const myClassName = clsx(
  "btn",
  isPrimary && "btn-primary",
  isDisabled && "btn-disabled"
);

console.log(myClassName); // "btn btn-primary"

// •	"btn" → додається завжди.

// 	•	isPrimary && "btn-primary" → якщо isPrimary === true, то додається "btn-primary".

// 	•	isDisabled && "btn-disabled" → якщо isDisabled === true, то додається "btn-disabled".

// У нашому випадку:
// 	•	isPrimary = true → додався "btn-primary".
// 	•	isDisabled = false → "btn-disabled" не додався.

// Якщо умова true – клас додається
// Якщо false, undefined, null – клас ігнорується

//! Підсумок

//? 1. clsx дозволяє зручно комбінувати класи

// Основна ідея:
// clsx допомагає зручно складати кілька CSS-класів в один рядок.

//? 2. Працює з будь-якими значеннями: рядками, булевими виразами, умовами

// Що вміє:
// 	•	працює зі звичайними рядками → clsx("btn", "btn-primary") → "btn btn-primary";
// 	•	приймає булеві вирази → clsx(isActive && "btn-active") → додає клас тільки якщо умова true;
// 	•	приймає об’єкти → clsx({ "btn-disabled": isDisabled }) → клас додасться, якщо isDisabled === true.

// ==============================================

// import clsx from "clsx";

// function Button({ isPrimary, isDisabled }: { isPrimary?: boolean; isDisabled?: boolean }) {
//   return (
//     <button
//       className={clsx(
//         "btn",
//         isPrimary && "btn-primary",
//         isDisabled && "btn-disabled"
//       )}
//     >
//       Click me
//     </button>
//   );
// }

// ==============================================

//? 3. Ідеально підходить для динамічного стилювання компонентів

// Тому що в React часто треба міняти стилі залежно від стану (наприклад, активна кнопка, вимкнена кнопка, помилка, успіх).

// import clsx from "clsx";

// <button className={clsx("btn", isPrimary && "btn-primary", isDisabled && "btn-disabled")}>
//   Click me
// </button>