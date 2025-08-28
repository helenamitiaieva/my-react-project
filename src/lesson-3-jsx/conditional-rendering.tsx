// Conditional rendering

// Умовний рендеринг – це механізм, який дозволяє відображати різний вміст у React залежно від певної умови. Його використовують для динамічного управління тим, що бачить користувач: наприклад, повідомлення про нові листи, стан завантаження або наявність доступу.

//! Operator &&

// {умова && JSX}

// ===============================================

// interface MailboxProps {
//   username: string;
//   messages: string[];
// }

// export default function Mailbox({ username, messages }: MailboxProps) {
//   return (
//     <>
//       <p>Hello {username}</p>
//       {messages.length > 0 && (
//         <p>You have {messages.length} unread messages</p>
//       )}
//     </>
//   );
// }

// ===============================================

// !Ternary operator

//* {умова ? JSX_1 : JSX_2}

// interface MailboxProps {
//   username: string;
//   unreadMessages: string[];
// }

// export default function Mailbox({ username, unreadMessages }: MailboxProps) {
//   return (
//     <>
//       <p>Hello {username}</p>
//       <p>
//!         {unreadMessages.length > 0
//!           ? `You have ${unreadMessages.length} unread messages`
//!           : "No unread messages"}
//       </p>
//     </>
//   );
// }

// ===============================================

// interface MailboxProps {
//   username: string;
//   messages: string[];
// }

// export default function Mailbox({ username, messages }: MailboxProps) {
//   return (
//     <>
//       <p>Hello {username}</p>
//!       {messages.length > 0 ? (
//!         <>
//!           <p>You have {messages.length} unread messages</p>
//!           <p>Check your inbox to read them!</p>
//!           <button>Open inbox</button>
//!         </>
//!       ) : (
//!         <p>No unread messages</p>
//!       )}
//     </>
//   );
// }

// =================================================

//! Підсумок

//? 1. Для простого умовного рендерингу – використовуйте &&.

//* Виводимо щось тільки якщо умова true:

// {messages.length > 0 && <p>You have {messages.length} unread messages</p>}

//* 👉 якщо messages.length > 0 → параграф з’явиться,
//* 👉 якщо ні → React нічого не покаже.

//? 2. Якщо потрібно обрати один із двох варіантів — використовуйте тернарний оператор ? :.

// {messages.length > 0 ? (
//   <p>You have {messages.length} unread messages</p>
// ) : (
//   <p>No unread messages</p>
// )}

//* 👉 якщо є повідомлення → перший <p>,
//* 👉 якщо немає → другий <p>.

//? 3. Вираз завжди має бути обгорнутий у фігурні дужки {}.

//* Бо JSX — це JavaScript усередині HTML-подібної розмітки:

{/* <p>Hello {username}</p> */}

//? 4. React ігнорує значення false, null, undefined, тому вони не рендеряться у DOM.

// {false}
// {null}
// {undefined}

// 👉 нічого не рендериться у DOM.

// А от 0 або порожній рядок "" — виводяться.


