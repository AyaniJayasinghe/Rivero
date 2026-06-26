import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

import heroImage from "./assets/hero.jpeg";
import logo from "./assets/logo.png";
import productImage from "./assets/product.png";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function Home() {
  const [openMenu,setOpenMenu]=useState(null);
  const navigate = useNavigate();

  const products=[
    {
      name:"Noir Dottie Frill Top",
      price:3000,
      img:productImage
    }
  ];

  const menus={
    drop:["JUST IN","FEATURED DROP","BEST SELLERS","RESTOCKED FAVORITES"],
    shop:["ALL PRODUCTS","DRESSES","TOPS","SKIRTS","PANTS"],
    campaign:["LUMEA VOL 01","RIVERO ORIGINAL"],
    sale:["LAST CHANCE","FINAL PIECES","ARCHIVE SALE"]
  };

  const handleAddToCart = () => {
    navigate("/cart");
  };

  return(
    <div className="app">

      <header 
        className="header"
        onMouseLeave={()=>setOpenMenu(null)}
      >

        <nav className="navbar">

          <ul className="nav-links">

            <li onMouseEnter={()=>setOpenMenu("drop")}>
              NEW DROP
            </li>

            <li onMouseEnter={()=>setOpenMenu("shop")}>
              SHOP ALL
            </li>

            <li onMouseEnter={()=>setOpenMenu("campaign")}>
              CAMPAIGNS
            </li>

            <li onMouseEnter={()=>setOpenMenu("sale")}>
              SALE
            </li>

          </ul>


          <img
            src={logo}
            className="logo-image"
            alt="Rivero"
          />

        </nav>


        {openMenu && (
          <div className={`dropdown ${openMenu}`}>

            {menus[openMenu].map((item,index)=>(

              <p key={index}>{item}</p>

            ))}

          </div>
        )}

      </header>



      <section
        className="hero"
        style={{
          backgroundImage:`url(${heroImage})`
        }}
      >

        <div className="overlay"></div>

        <div className="hero-content">

          <button>
            SHOP NOW
          </button>

        </div>

      </section>



      <section className="section">

        <div className="products">

          {products.map((item,index)=>(

            <div className="product-card" key={index}>

              <img src={item.img} alt={item.name}/>

              <div className="product-info">

                <h3>{item.name}</h3>

                <p>Rs {item.price}.00</p>

                <button onClick={handleAddToCart}>
                  ADD TO CART
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;