import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getToken, isTokenExpired, logout } from "../utils/auth";

const AutoLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      const token = getToken();

      if (!token) return;

      if (isTokenExpired(token)) {
        logout();
        navigate("/login", { replace: true });
      }
    }, 3000); // checks every 3 seconds

    return () => clearInterval(interval);
  }, [navigate]);

  return null;
};

export default AutoLogout;
