import { useState } from "react";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className="navbar">

      <h2>RIVERO</h2>

      <div className="nav-links">

        <div className="nav-item">
          <button onClick={() => toggleMenu("home")}>
            HOME
          </button>

          {openMenu === "home" && (
            <div className="dropdown">
              <p>New Arrivals</p>
              <p>Trending</p>
              <p>Best Sellers</p>
            </div>
          )}
        </div>


        <div className="nav-item">
          <button onClick={() => toggleMenu("shop")}>
            SHOP
          </button>

          {openMenu === "shop" && (
            <div className="dropdown">
              <p>T-Shirts</p>
              <p>Hoodies</p>
              <p>Pants</p>
            </div>
          )}
        </div>


        <div className="nav-item">
          <button onClick={() => toggleMenu("collections")}>
            COLLECTIONS
          </button>

          {openMenu === "collections" && (
            <div className="dropdown">
              <p>Summer</p>
              <p>Essentials</p>
              <p>Limited Drops</p>
            </div>
          )}
        </div>


        <div className="nav-item">
          <button onClick={() => toggleMenu("about")}>
            ABOUT
          </button>

          {openMenu === "about" && (
            <div className="dropdown">
              <p>Story</p>
              <p>Contact</p>
            </div>
          )}
        </div>

      </div>

    </nav>
  );
}

export default Navbar;