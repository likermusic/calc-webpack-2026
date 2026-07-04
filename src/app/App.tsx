import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import { routes } from "@/shared/routes";
import { Products } from "@/pages/products";
import { Auth } from "@/pages/auth";
import { Product } from "@/pages/product";
import { ProtectedPage } from "@/components/protected-page";
import { Layout } from "@/components/layout";
import { useMemo } from "react";
import { CheckAuthPage } from "@/components/check-auth-page/ui/CheckAuthPage";

// import { withAddProps } from "@/shared/hoc/withAnalytics";
// import { withCheckAuth } from "@/shared/hoc/withCheckAuth";

// const ProductsWithAddProps = withAddProps(Products);
// const ProductsWithCheckAuth = withAddProps(withCheckAuth(Products));
// const ProductWithCheckAuth = withAddProps(withCheckAuth(Product));

export function App() {
  // return <AuthForm />;
  // const isAuth = false;

  // console.log(document.cookie);
  // console.log(111);

  // const cookieArr = document.cookie.split("; ");
  // const isAuth = cookieArr.includes("isAuth=true");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={routes.root}
          element={<Navigate to={routes.products} replace />}
        />

        {/* <Route
          path={routes.auth}
          element={isAuth ? <Navigate to={routes.root} replace /> : <Auth />}
        /> */}

        {/* При редиректе не происходит перерасчет комп App то екть фактически не считываются переменная с куки isAuth. Сразу срабатывает BrowserRouter. Поэтому правильно сделать обертку CheckAuthPage чтобы перед переходом нв Auth заходил туда и проверял сначала isAuth */}
        <Route element={<CheckAuthPage />}>
          <Route path={routes.auth} element={<Auth />} />
        </Route>

        <Route element={<ProtectedPage />}>
          <Route element={<Layout />}>
            <Route path={routes.products} element={<Products />} />
            <Route path={`${routes.product}/:id`} element={<Product />} />
          </Route>
        </Route>

        <Route path={routes.notFound} element={<h1>Not found</h1>} />

        {/* <Route
          path={routes.products}
          element={<ProductsWithCheckAuth username="Alex" />}
        /> */}
        {/* <Route
          path="/products/check"
          element={<ProductsWithAddProps username="John" />}
        /> */}

        {/* <Route
          path={`${routes.product}/:id`}
          element={<ProductWithCheckAuth />}
        /> */}
      </Routes>

      {/* <Link to="/asbdhbah">Unknown page</Link>

      <h1>COntent of App</h1> */}
    </BrowserRouter>
  );
}
