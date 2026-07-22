import { authMe } from "@/components/auth-form/api";
import { routes } from "@/shared/routes";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

export function ProtectedPage() {
  // const cookieArr = document.cookie.split("; ");
  // const isAuth = cookieArr.includes("isAuth=true");
  const navigate = useNavigate();
  const [isCheckedAuth, setIsCheckedAuth] = useState(false);

  useEffect(() => {
    async function authMeWrapper() {
      try {
        await authMe();

        setIsCheckedAuth(true);
      } catch {
        navigate(routes.auth, { replace: true });
      }
    }

    authMeWrapper();
  }, [setIsCheckedAuth]);

  // if (!isAuth) return <Navigate to={routes.auth} replace />;
  return isCheckedAuth ? <Outlet /> : <h1>LOADING...</h1>;
}
