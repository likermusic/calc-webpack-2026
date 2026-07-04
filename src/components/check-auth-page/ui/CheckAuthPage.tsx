import { authMe } from "@/components/auth-form/api";
import { routes } from "@/shared/routes";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

export function CheckAuthPage() {
  // const cookieArr = document.cookie.split("; ");
  // const isAuth = cookieArr.includes("isAuth=true");

  const navigate = useNavigate();
  // const [isCheckedAuth, setIsCheckedAuth] = useState(false);

  useEffect(() => {
    // authMe();
    // navigate(routes.root, { replace: true });

    async function authMeWrapper() {
      try {
        await authMe();
        navigate(routes.root, { replace: true });
      } catch {
        // setIsCheckedAuth(true);
      }
    }

    authMeWrapper();
  });

  // if (isAuth) return <Navigate to={routes.root} replace />;
  // return isCheckedAuth ? <Outlet /> : <h1>LOADING AUTH...</h1>;
  return <Outlet />;
}
