import { Navigate, Route, Routes as ReactRoutes } from "react-router-dom";
import ListagemPacientes from "../pages/Home/ListagemPacientes/ListagemPaciente";
import Root from "./Root";
import VerticalLayout from "../layouts/Vertical";
import CadastroPaciente from "../pages/Home/CadastroPaciente/CadastroPaciente";
import Profile from "../pages/Home/Profile/Profile";
import EditarPaciente from "../pages/Home/EditarPaciente/EditarPaciente";

export default function ProtectedRoutes() {
  const signed = localStorage.getItem("user");

  return signed ? (
    <ReactRoutes>
      <Route path="/*" element={<VerticalLayout />}>
        <Route index element={<Root />} />
        <Route path="home" element={<ListagemPacientes />} />
        <Route path="cadastro" element={<CadastroPaciente />} />
        <Route path="perfil" element={<Profile />} />
        <Route path="editar/:id" element={<EditarPaciente />} />
      </Route>
    </ReactRoutes>
  ) : (
    <Navigate to="/login" replace />
  );
}
