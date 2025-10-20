import { Route, Routes as ReactRoutes } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import Login from "../pages/Login/Login";

const AppRoutes = () => {
  return (
    <ReactRoutes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={<ProtectedRoutes />} />
    </ReactRoutes>
  );
};

export default AppRoutes;
