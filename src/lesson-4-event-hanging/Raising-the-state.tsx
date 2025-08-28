//! Підняття стану
// Іноді компоненти мають спільні дані, які мають бути синхронізованими. Наприклад, два або більше компонентів ClickCounter, які мають показувати одну і ту саму кількість кліків.

// У такому випадку стан потрібно зберігати в їхньому спільному батьківському компоненті – і передавати через пропси. Це називається підняттям стану.

//! Рішення – підняти стан

// Ми переміщаємо clicks до App, і передаємо значення стану clicks як проп value, та handleClicks як проп onUpdate у ClickCounter як пропси.

// =================================================

// src/ClickCounter.tsx

// interface ClickCounterProps {
//   value: number;
//   onUpdate: () => void;
// }

// export default function ClickCounter({ value, onUpdate }: ClickCounterProps) {
//   return <button onClick={onUpdate}>Clicked: {value}</button>;
// }

// ===============================================

// src/App.tsx

// import { useState } from "react";
// import ClickCounter from "./ClickCounter";

// export default function App() {
//   const [clicks, setClicks] = useState(0);

//   const handleClick = () => {
//     setClicks(clicks + 1);
//   };

//   return (
//     <>
//       <ClickCounter value={clicks} onUpdate={handleClick} />
//       <ClickCounter value={clicks} onUpdate={handleClick} />
//     </>
//   );
// }

// Як це працює
// App – зберігає спільний стан.
// ClickCounter – отримує стан та функцію зміни стану через пропси.
// Коли кнопка натиснута, onClick викликає setClicks, змінює стан в App
// App рендериться з новими даними → кнопки оновлюються.

// ===============================================

// Підсумок
// State завжди локальний, якщо не підняти вище.
// Якщо кілька компонентів повинні працювати зі спільними даними – піднімайте стан у спільного батька.
// Передавайте дані та функції зміни стану через props.
