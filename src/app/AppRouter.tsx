import {
  BrowserRouter,
  createBrowserRouter,
  Link,
  Navigate,
  redirect,
  Route,
  RouterProvider,
  Routes,
  useNavigate,
} from "react-router-dom";
import { routes } from "@/shared/routes";
import { Products } from "@/pages/products";
import { Auth } from "@/pages/auth";
import { Product } from "@/pages/product";
import { ProtectedPage } from "@/components/protected-page";
import { Layout, PagesLoader } from "@/components/layout";
import { useMemo } from "react";
import { CheckAuthPage } from "@/components/check-auth-page/ui/CheckAuthPage";
import { authMe } from "@/components/auth-form/api";

// import { withAddProps } from "@/shared/hoc/withAnalytics";
// import { withCheckAuth } from "@/shared/hoc/withCheckAuth";

// const ProductsWithAddProps = withAddProps(Products);
// const ProductsWithCheckAuth = withAddProps(withCheckAuth(Products));
// const ProductWithCheckAuth = withAddProps(withCheckAuth(Product));

async function authLoader() {
  try {
    await authMe();
    return redirect(routes.root);
  } catch {
    return null;
  }
}

async function protectedPageLoader() {
  try {
    await authMe();
    return null;
  } catch {
    return redirect(routes.auth);
  }
}

const router = createBrowserRouter([
  {
    element: <PagesLoader />,
    children: [
      {
        path: routes.root,
        element: <Navigate to={routes.products} replace />,
      },
      {
        path: routes.auth,
        loader: authLoader,
        element: <Auth />,
      },

      {
        loader: protectedPageLoader,
        element: <Layout />,
        children: [
          {
            path: routes.products,
            element: <Products />,
          },
          {
            path: `${routes.product}/:id`,
            element: <Product />,
          },
        ],
      },
    ],
  },
]);

// const router = createBrowserRouter([
//   {
//     path: routes.root,
//     element: <Navigate to={routes.products} replace />,
//   },
//   {
//     path: routes.auth,
//     loader: authLoader,
//     element: <Auth />,
//   },

//   {
//     loader: protectedPageLoader,
//     element: <Layout />,
//     children: [
//       {
//         path: routes.products,
//         element: <Products />,
//       },
//       {
//         path: `${routes.product}/:id`,
//         element: <Product />,
//       },
//     ],
//   },
// ]);

export function AppRouter() {
  // return <AuthForm />;
  // const isAuth = false;
  // console.log(document.cookie);
  // console.log(111);
  // const cookieArr = document.cookie.split("; ");
  // const isAuth = cookieArr.includes("isAuth=true");
  // return (
  // <BrowserRouter>
  //   <Routes>
  //     <Route
  //       path={routes.root}
  //       element={<Navigate to={routes.products} replace />}
  //     />
  {
    /* <Route
    path={routes.auth}
    element={isAuth ? <Navigate to={routes.root} replace /> : <Auth />}
  /> */
  }
  {
    /* При редиректе не происходит перерасчет комп App то екть фактически не считываются переменная с куки isAuth. Сразу срабатывает BrowserRouter. Поэтому правильно сделать обертку CheckAuthPage чтобы перед переходом нв Auth заходил туда и проверял сначала isAuth */
  }
  // <Route element={<CheckAuthPage />}>
  //   <Route path={routes.auth} element={<Auth />} />
  // </Route>
  // <Route element={<ProtectedPage />}>
  //   <Route element={<Layout />}>
  //     <Route path={routes.products} element={<Products />} />
  // <Route path={`${routes.product}/:id`} element={<Product />} />
  //   </Route>
  // </Route>
  //       <Route path={routes.notFound} element={<h1>Not found</h1>} />
  //     </Routes>
  //   </BrowserRouter>
  // );
  return <RouterProvider router={router} />;
}
