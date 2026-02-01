import { Navigate } from "react-router-dom";
import { getToken, isTokenExpired, logout } from "../utils/auth";

const PrivateRoute = ({ children }) => {
  const token = getToken();

  if (!token || isTokenExpired(token)) {
    logout();
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
