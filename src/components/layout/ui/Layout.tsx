import { routes } from "@/shared/routes";
import { useState } from "react";
import { Outlet, useNavigate, useNavigation } from "react-router-dom";

export function Layout() {
  const navigate = useNavigate();

  function logoutHandler() {
    // document.cookie = "isAuth=; max-age=0; path=/";
    // document.cookie = "isAuth=; max-age=0; path=/";
    document.cookie = "accessToken=; max-age=0; path=/";
    document.cookie = "refreshToken=; max-age=0; path=/";

    //     const cookieArr = document.cookie.split("; ");
    // const isAuth = cookieArr.includes("accessToken");

    // const data = cookieArr.find((el) => el.includes("accessToken"));
    // const accessToken = data?.split("=")[1];

    navigate(routes.auth, { replace: true });
  }
  return (
    <>
      <header>
        <h1>Header</h1>
        <button
          onClick={logoutHandler}
          className="mt-2 bg-emerald-400 px-4 py-2 rounded-lg text-slate-950 font-semibold hover:bg-emerald-300 transition cursor-pointer flex justify-center items-center disabled:bg-gray-600 disabled:cursor-auto"
        >
          Выйти
        </button>
      </header>
      <Outlet />
      <footer>
        <h1>Footer</h1>
      </footer>
    </>
  );
}
