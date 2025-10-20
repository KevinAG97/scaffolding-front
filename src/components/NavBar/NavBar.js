import React from "react";
import { Link, useLocation } from "react-router-dom";
import * as FaIcons from "react-icons/fa";
import { SidebarData } from "../SidebarData";
import "./NavBar.css";
import { IconContext } from "react-icons";
import img from "../../assets/img/no_image.jpg";

function Navbar({ isCollapsed, setIsCollapsed, userData }) {
  const location = useLocation();
  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <IconContext.Provider value={{ color: "#fff" }}>
      <nav className={isCollapsed ? "nav-menu collapsed" : "nav-menu"}>
        <ul className="nav-menu-items">
          <div>
            <li className="navbar-toggle">
              <Link to="#" className="menu-bars">
                {isCollapsed ? (
                  <FaIcons.FaArrowRight onClick={toggleSidebar} />
                ) : (
                  <FaIcons.FaArrowLeft onClick={toggleSidebar} />
                )}
              </Link>
            </li>
            {SidebarData.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <li
                  key={index}
                  className={`${item.cName} ${
                    isActive ? "nav-text_active" : ""
                  }`}
                >
                  <Link to={item.path}>
                    <div className="item-icon">{item.icon}</div>
                    <span className="item-title">{item.title}</span>
                  </Link>
                </li>
              );
            })}
          </div>
          <div className="profile-div">
            <li className="profile-nav">
              <img
                src={userData.photo ?? img}
                alt="Profile"
                className={
                  isCollapsed ? "profile_image" : "profile_image_bigger"
                }
              />
            </li>
            <li className="profile-name">
              {!isCollapsed ? (
                <span>{userData.first_name + " " + userData.last_name}</span>
              ) : (
                <></>
              )}
            </li>
          </div>
        </ul>
      </nav>
    </IconContext.Provider>
  );
}

export default Navbar;
