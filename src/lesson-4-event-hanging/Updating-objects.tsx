//! Оновлення обʼєктів

// Стан компонента може містити будь-який тип даних, у тому числі об’єкти. Наприклад, збережемо координати x та y в одному об’єкті.

// =================================================

// src/App.tsx

// import { useState } from "react";

// interface Values {
//   x: number;
//   y: number;
// }

// export default function App() {
//   const [values, setValues] = useState<Values>({ x: 0, y: 0 });

//   const updateX = () => {};
//   const updateY = () => {};

//   return (
//     <div>
//       <p>x: {values.x}, y: {values.y}</p>
//       <button onClick={updateX}>Update x</button>
//       <button onClick={updateY}>Update y</button>
//     </div>
//   );
// }

// =================================================

// const updateX = () => {
 	// ❌ Це мутація, так не можна
//   values.x += 1;
// };

// ✅ Оновлюємо лише x, зберігаючи y
// setValues({
//   ...values,
//   x: values.x + 1,
// });

// Завжди створюйте новий об’єкт і використовуйте оператор spread (...) для оновлення стану через setValues. Інакше ви випадково видалите інші поля, наприклад, y.
// =================================================

// src/App.tsx

// import { useState } from "react";

// interface Values {
//   x: number;
//   y: number;
// }

// export default function App() {
//   const [values, setValues] = useState<Values>({ x: 0, y: 0 });

//   const updateX = () => {
//     setValues({
//       ...values,
//       x: values.x + 1,
//     });
//   };

//   const updateY = () => {
//     setValues({
//       ...values,
//       y: values.y + 1,
//     });
//   };

//   return (
//     <div>
//       <p>x: {values.x}, y: {values.y}</p>
//       <button onClick={updateX}>Update x</button>
//       <button onClick={updateY}>Update y</button>
//     </div>
//   );
// }

// =================================================

// import {UseState} from 'react';

// interface Values {
//     x: number;
//     y: number;
// }

// export default function App() {
//     const [values, setValues] = UseState<Values>({x: 0, y: 0});

//! Если бы ты хотела сразу деструктуризировать
//* const [{ x, y }, setValues] = useState({ x: 0, y: 0 });

//? useState — это хук React.
// Он возвращает массив из двух элементов:
// 	1.	Текущее значение состояния (в твоём случае это объект {x: 0, y: 0}).
// 	2.	Функция для обновления этого значения.

//? values — это текущее значение состояния.
// Изначально (как ты указала в скобках) → { x: 0, y: 0 }.

//? setValues — это функция, которая обновляет состояние.

//     const updateX = () => {
//         setValues({
//             ...values,
//             x: values.x + 1,
//         });
//     };

//     const updateY = () => {
// виклик фции
//         setValues ({
//             ...values,
//             y: values.y + 1,
//         });
//     };

// return (
//     <>
//       <p>x: {values.x}, y: {values.y}</p>
//       <button onClick={updateX}>Update x</button>
//       <button onClick={updateY}>Update y</button>
    
//     </>
// )
// }

// =================================================

//! Універсальна функція оновлення

// Якщо потрібно однотипно оновлювати кілька полів об’єкта, не обов’язково створювати окрему функцію для кожного поля (updateX, updateY тощо). Можна зробити одну універсальну функцію, яка приймає ключ поля, яке потрібно змінити.

//================================================

// const updateValue = (key: keyof Values) => {
//   setValues({
//     ...values,
//     [key]: values[key] + 1,
//   });
// };

// =================================================

//? Що тут відбувається:
//* keyof Values – означає "всі назви полів в інтерфейсі Values" і обмежує аргумент key до ключів об’єкта Values, тобто "x" або "y".

//* values[key] + 1 – читає поточне значення поля.

//* [key]: ... – оновлює лише це поле, не чіпаючи інші.

//! Підсумок
//? ❓ Чому не можна змінювати об’єкт стану напряму?
// ✅ Бо це називається мутація. React не «бачить», що об’єкт змінився, і не робить повторний рендер.

//? ❓ Як правильно оновити лише частину об’єкта?
// ✅ Потрібно створити копію старого об’єкта (через ...values) і змінити тільки потрібне поле:

// setValues({
//   ...values,
//   x: values.x + 1
// });

//? ❓ Що робить setState (setValues)?
// ✅ Він повністю замінює старе значення новим. Тому якщо не скопіювати решту полів, вони «загубляться».

//? ❓ Навіщо писати useState?
// ✅ Це підказка для TypeScript: у state завжди буде об’єкт із x: number і y: number.
// TS не дозволить випадково додати неправильне поле чи інший тип.
// Типізація стану через узагальнений тип useState<Values>, щоб TypeScript знав, з якими полями ми працюємо.
