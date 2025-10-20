import React, { Suspense, useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar/NavBar";
import "./Vertical.css";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

export default function VerticalLayout() {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));
  const [userData, setUserData] = useState({});

  useEffect(() => {
    const run = async () => {
      const response = await axios.get(`${API_URL}/users`, {
        headers: { authorization: `Bearer ${user.access}` },
      });
      setUserData(response.data.results[0]);
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container">
      <div className="nav-bar">
        <Suspense>
          <NavBar
            isCollapsed={isCollapsed}
            setIsCollapsed={setIsCollapsed}
            userData={userData}
          />
        </Suspense>
      </div>
      <div className="content">
        <div className={isCollapsed ? "content-page-colapsed" : "content-page"}>
          <Suspense>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
