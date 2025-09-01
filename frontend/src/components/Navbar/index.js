import React from "react";

import { RxPerson } from "react-icons/rx";
import { IoBagOutline, IoSearchOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

import "./index.css";

const Navbar = () => {
  return (
    <nav className="navbar-main-container">
      <div className="navbar-left-part-container">
        <div className="navbar-button-container">
          <button type="button">WHICH MANUKA IS FOR ME?</button>
        </div>
        <ul className="shop-and-explore-container">
          <li>Shop</li>
          <li>Explore</li>
        </ul>
      </div>
      <div className="small-screen">
        <GiHamburgerMenu className="burger" />
      </div>
      <div className="navbar-logo-container">
        <img src="images/new_zealand_honey_logo.svg.png" alt="logo" />
      </div>
      <div className="list-and-icons-container">
        <ul>
          <li>About</li>
          <li>Rewards</li>
          <li>Contact</li>
        </ul>
        <div className="icons-container">
          <RxPerson />
          <IoSearchOutline />
          <IoBagOutline />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
