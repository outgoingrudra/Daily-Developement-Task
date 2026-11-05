// import React, { lazy, Suspense } from "react";
// import { Routes, Route } from "react-router-dom";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import ErrorPage from "./Pages/ErrorPage"
// import Header from "./components/Header";
// import Search from "./Pages/Search";
// export default function App() {
//   const Products = lazy(() => import("./Pages/Products"));
//   const Contact= lazy(() => import("./Pages/Contact"));
//     let user = {
//       name : "Rudra",
//       password : "123"
//     }
//   return (
  
//     <div>
//       <Header />
//       <Suspense fallback="Loading....">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact user = {user} />} />
//           <Route path="/products" element={<Products />} />
//           <Route path="/search" element={<Search />} />
//           <Route path="*" element={<ErrorPage/>}/>
//         </Routes>
//       </Suspense>
//     </div>
//   );
// }


import React from 'react'
import Task from './components/Task'

export default function App() {
  return (
    <div><Task/></div>
  )
}
