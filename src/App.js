import { AuthProvider } from "./contexts/auth";
import AppRoutes from "./routes/index";

const App = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

export default App;
