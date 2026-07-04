import { routes } from "@/shared/routes";
import { ComponentType, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export function withCheckAuth<P extends object>(Component: ComponentType<P>) {
  
  return function WrappedComponent(props: P) {
    const navigate = useNavigate();
    useEffect(() => {
      if (!props.auth) {
        navigate(routes.auth, { replace: true });
      }
    }, []);

    // if (!props.auth) {
    //   return <Navigate to={routes.auth} replace />;
    // }

    return {
      <Component {...props} />;
  };
}
