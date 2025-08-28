// Пропсом може бути будь-яке значення: текст кнопки, зображення, URL або інші дані, які потрібні компоненту для відображення.

// React автоматично передає всі props у вигляді об’єкта, який доступний у компоненті як перший аргумент функції.

//==================================================

// src/components/Product.tsx

//! export default function Product(props) {
//   return (
//     <div>
//       <h2>Tacos</h2>
//       <p>Price: 9.99 credits</p>
//     </div>
//   );
// }

//==================================================

// Typing props - Типізація props

// interface ProductProps {
//   name: string;
// };

// export default function Product(props: ProductProps) {
//   return (
//     <div>
//       <h2>{props.name}</h2>
// 			<p>Price: 999 credits</p>
//     </div>
//   );
// };

// ============================================

//! .src/components/App.tsx

// import Product from "./Product";

// export default function App() {
//   return (
//     <>
//       <h1>Best selling</h1>
//       <Product
//         name="Tacos With Lime"
//         imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
//         price={10.99}
//       />
//       <Product
//         name="Fries and Burger"
//         imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
//         price={14.29}
//       />
//     </>
//   );
// }

// ============================================
//! .src/components/Product.tsx

// interface ProductProps {
//   name: string;
//   imgUrl: string;
//   price: number;
// };

// export default function Product({ name, imgUrl, price }: ProductProps) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <img src={imgUrl} alt={name} width="480" />
//       <p>Price: {price} credits</p>
//     </div>
//   );
// }

//? 1. Props – це спосіб передавати дані з батьківського компонента до дочірнього.

// function Product({ name }: { name: string }) {
//   return <h2>{name}</h2>;
// }

// export default function App() {
//   return (
//     <>
//       <Product name="Cookies" />
//       <Product name="Soda" />
//     </>
//   );
// }

//* 👉 App (батьківський) передає дані в Product (дочірній).


//? 2. У TypeScript потрібно явно типізувати пропси за допомогою type або interface.

//! interface ProductProps {
//   name: string;
//   price: number;
// }

//! function Product({ name, price }: ProductProps) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <p>{price} credits</p>
//     </div>
//   );
// }

//* 👉 ProductProps описує структуру пропсів.

//? 3. Props – це об'єкт, який ви можете деструктуризувати в сигнатурі функції.

//! function Product({ name, price }: { name: string; price: number }) {
//   return <p>{name} — {price}</p>;
// }

//* 👉 тут ми одразу «розклали» об’єкт props на окремі змінні.


//? 4. Props доступні лише для читання – їх не можна змінювати всередині компонента.

// function Product({ name }: { name: string }) {
   // name = "New name"; ❌ Error — props readonly
//   return <h2>{name}</h2>;
// }

//? 5. Один і той самий компонент можна використовувати з різними пропсами, щоб створювати унікальні елементи інтерфейсу.

{/* <Product name="Cookies" price={999} />
<Product name="Soda" price={499} />
<Product name="Chocolate" price={1299} /> */}

// 👉 один компонент Product, але дані різні → на екрані три різних товарних картки.