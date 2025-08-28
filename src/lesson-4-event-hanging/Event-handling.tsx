// У React ми додаємо обробники подій без addEventListener. Достатньо передати функцію в атрибут JSX-елемента: onClick, onChange, onSubmit тощо.

//! 1.Обробка кліку

// Оголосимо функцію handleClick і передамо посилання на неї в атрибут onClick.

//===============================================

// src/components/App.tsx

// export default function App() {

//   const handleClick = () => {
//     console.log("I'm a button!");
//   };

//   return <button onClick={handleClick}>Click me!</button>;
// }

//===============================================

// handleClick викликається, коли користувач клікає на кнопку.
// Ім’я обробника зазвичай починається з handle (за конвенцією).

//===============================================

// export default function App() {
//   return <button onClick={() => console.log("Clicked!")}>Click me!</button>;
// }

//===============================================

// ❌ Викликаємо функцію — вона спрацює одразу при рендері
{/* <button onClick={handleClick()}>Click me</button>

// ✅ Передаємо функцію — все працює правильно
<button onClick={handleClick}>Click me</button>

// ✅ Те саме стосується й інлайн-функцій
<button onClick={() => alert("Clicked!")}>Click me</button> */}
