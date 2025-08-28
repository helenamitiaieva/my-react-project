//! Правила JSX

//! import { createRoot } from "react-dom/client";

//! createRoot(document.getElementById('root') as HTMLElement).render(
//     <></>
// );


//? 1. Всі теги мають бути закриті
// У JSX усі теги обов’язково мають бути закриті, включно з тими, які зазвичай не закриваються в HTML (наприклад, <img>, <input>), інакше буде помилка.

//? 2. Інші назви атрибутів
// Деякі HTML-атрибути мають інші назви у JSX: for → htmlFor, class → className тощо.

{/* <label htmlFor="login">
  <input id="login" />
</label> */}

//? 3. Один спільний батьківський елемент
// У JSX не можна повертати кілька елементів "поруч" – усі елементи мають бути всередині одного спільного батьківського тегу. Наприклад, неможливо повернути наступну розмітку, оскільки виникне помилка.

//* Насправді замість "порожнього" тега <></>, React підставляє вбудований компонент Fragment. Фрагмент дозволяє групувати елементи, не створюючи HTML-елемент в DOM-дереві браузера.

//! Expressions in JSX


// import { createRoot } from "react-dom/client";

//* const techName = "React";

// createRoot(document.getElementById("root") as HTMLElement).render(
//   <>
//*     <h1>Welcome to {techName}</h1>
//     <p>
//       This is JSX — it looks like HTML, but it's not quite the same. It has its
//       own rules!
//     </p>
//   </>
// );

//* Вирази в атрибутах:
//* Якщо значення – рядок, використовуйте лапки: alt="Text"
//* Якщо значення – змінна або вираз – використовуйте {}

