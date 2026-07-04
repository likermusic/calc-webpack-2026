import { routes } from "@/shared/routes";
import { ComponentType, useEffect } from "react";
import { Navigate } from "react-router-dom";

export function withAddProps<P extends object>(Component: ComponentType<P>) {
  const isAuthenticated = false;
  return function WrappedComponent(props: P) {
    const extendedProps = { ...props, auth: isAuthenticated };
    return <Component {...extendedProps} />;

    // if (props.username === "admin") {
    //   return <Navigate to={routes.auth} replace />;
    // } else {
    //   return <Component {...props} />;
    // }
  };
}
