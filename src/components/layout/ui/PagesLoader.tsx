import { Outlet, useNavigation } from "react-router-dom";

export function PagesLoader() {
  const navigation = useNavigation();

  return navigation.state === "loading" ? (
    <div className="fixed w-full h-screen flex items-center justify-center bg-white/60 backdrop-blur-sm">
      <div className="animate-spin rounded-full h-12 w-12 border-2 border-slate-950/30 border-t-slate-950"></div>
    </div>
  ) : (
    <Outlet />
  );
}
