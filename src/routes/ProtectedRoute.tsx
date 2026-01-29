import { type JSX } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user } = useAuth();
  if (!user.username && !user.password) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
