import { Route, Routes } from "react-router";
import "./App.css";
import PayDashboard from "./pages/payDashboard/PayDashboard";
import Login from "./pages/login/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/:myLoans"
        element={
          <ProtectedRoute>
            <PayDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
