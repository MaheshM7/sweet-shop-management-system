import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLoging }) => {
  const [menu, setMenu] = useState("menu");

  const { getTotalCartAmount, token, setToken, role } = useContext(StoreContext); // Added role

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role"); // Clear role
    setToken("");
    navigate("/");
  };

  return (
    <div className="navbar">
      <Link to="/" className="navbar-logo-link">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          home
        </Link>
        {role === "admin" && (
          <Link to="/admin" onClick={() => setMenu("admin")} className={menu === "admin" ? "active" : ""}>
            Admin Panel
          </Link>
        )}
        <a
          href="#sweets-list"
          onClick={() => setMenu("menu")}
          className={menu === "menu" ? "active" : ""}
        >
          sweets
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contack-us")}
          className={menu === "contack-us" ? "active" : ""}
        >
          contact us
        </a>
      </ul>

      <div className="navbar-right">
        <div className="navbar-search-icon">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        {!token ? (
          <button onClick={() => setShowLoging(true)}>sign in</button>
        ) : (
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-profile-dropdown">
              <li onClick={() => navigate("/myorders")}>
                <img src={assets.bag_icon} alt="" />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
