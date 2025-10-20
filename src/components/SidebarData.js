import React from "react";
import { FaUser } from "react-icons/fa";
import { RiUserAddFill } from "react-icons/ri";
import { FaUsers } from "react-icons/fa";

export const SidebarData = [
  {
    title: "Pacientes",
    path: "/home",
    icon: <FaUser/>,
    cName: "nav-text",
  },
  {
    title: "Cadastro",
    path: "/cadastro",
    icon: <RiUserAddFill />,
    cName: "nav-text",
  },
  {
    title: "Usúario",
    path: "/perfil",
    icon: <FaUsers />,
    cName: "nav-text",
  },
];
