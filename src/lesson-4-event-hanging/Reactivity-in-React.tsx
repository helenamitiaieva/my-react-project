// export default function App() {
//   let clicks = 0;

//   const handleClick = () => {
//     clicks = clicks + 1;
//     console.log(clicks);
//   };

//   return <button onClick={handleClick}>Current: {clicks}</button>;
// }

// React зберігає стан компонента між рендерами, і щоразу, коли ми викликаємо setClicks, компонент оновлюється з новим значенням. Саме це і є “реактивність” – React реагує на зміну стану, оновлюючи інтерфейс.

// Щоб інтерфейс оновлювався, потрібно:
// Зберігати значення між рендерами.
// Явно повідомляти React, що потрібно оновити інтерфейс.
// Для цього є вбудована функція useState.

// React зберігає стан компонента між рендерами, і щоразу, коли ми викликаємо setClicks, компонент оновлюється з новим значенням. Саме це і є “реактивність” – React реагує на зміну стану, оновлюючи інтерфейс.

// 1. Імпортуємо функцію useState
// import { useState } from "react";

// export default function App() {
 	// 2. Оголошуємо стан clicks
//   const [clicks, setClicks] = useState(0);

//   const handleClick = () => {
 	  // 3. Використовуємо setClicks для зміни стану clicks
//     setClicks(clicks + 1);
//   };

//   return <button onClick={handleClick}>Current: {clicks}</button>;
// }

//? ❓ Чому не можна використовувати локальні змінні для динамічних значень у React?
// ✅ Бо при повторному рендері компонент створюється з нуля, і локальні змінні «забувають» свої значення.

// ?❓ Що тоді використовувати для збереження змінних, які впливають на інтерфейс?
// ✅ Хук useState — він дозволяє зберегти значення між рендерами.

//? ❓ Що відбувається при зміні стану?
// ✅ React запускає повторний рендер компонента → перевіряє зміни → оновлює інтерфейс.

// import { useState } from "react";

// export default function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <p>Count: {count}</p>
//       <button onClick={() => setCount(count + 1)}>+1</button>
//     </>
//   );
// }

//? 👉 Кожне натискання змінює count → компонент перерендерюється → на екрані нове значення.

