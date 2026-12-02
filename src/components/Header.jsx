import React from "react";
import { useContext } from "react";
import { NavLink } from "react-router";
import { CartContext } from "../context/CartContext";
import { FiShoppingCart } from "react-icons/fi";

export const Header = () => {
  const navLinkClass = ({ isActive }) => `${isActive ? "text-purple-700" : ""}`;

  const { cartCount } = useContext(CartContext);

  return (
    <div className="navbar bg-base-100 shadow-sm max-w-7xl m-auto">
      <div className="flex-1">
        <NavLink
          to="/"
          className=" btn-outline btn-primary  text-2xl font-bold mr-2 p-2 "
        >
          Webshop
        </NavLink>
      </div>
      <div className="flex-none">
        <div className="flex gap-4 items-center font-bold text-xl">
          <NavLink className={navLinkClass} to="/">
            Kezdőlap
          </NavLink>
          <NavLink className={navLinkClass} to="/products">
            Termékek
          </NavLink>
          <NavLink className={navLinkClass} to="/cart">
            <div className="indicator">
              <span className="indicator-item badge badge-secondary px-2">
                {cartCount}
              </span>
              <FiShoppingCart size={25} className="font-bold" />
            </div>
          </NavLink>
        </div>
      </div>

    </div>
  );
};
