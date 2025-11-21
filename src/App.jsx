// src/App.jsx
import { createBrowserRouter, RouterProvider } from "react-router";
import Profile from "./components/Profile.jsx";
import ShopAll from "./components/ShopAll.jsx";
import Skincare from "./components/Skincare.jsx";
import Makeup from "./components/Makeup.jsx";
import Favorites from "./components/Favorites.jsx";
import NewArrivals from "./components/NewArrivals.jsx";
import Bestsellers from "./components/BestSellers.jsx";
import Product from "./components/Product.jsx";
import ErrorPage from "./components/ErrorPage.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import Masks from "./components/Masks.jsx";
import Cleansers from "./components/Cleansers.jsx";
import Serums from "./components/Serums.jsx";
import Moisturizers from "./components/Moisturizers.jsx";
import Toners from "./components/Toners.jsx";
import SkincareBestsellers from "./components/SkincareBestseller.jsx";
import SkincareNewArrivals from "./components/SkincareNewArrivals.jsx";
import SkincareFavorites from "./components/SkincareFavorites.jsx";
import Highlighters from "./components/Highlighters.jsx";
import Mascaras from "./components/Masacaras.jsx";
import Lipsticks from "./components/Lipstick.jsx";
import MakeupBestsellers from "./components/MakeupBestsellers.jsx";
import MakeupFavorites from "./components/MakeupFavorites.jsx";
import MakeupNewArrivals from "./components/MakeupNewArrivals.jsx";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <Home /> },
        {
          path: "favorites",
          element: <Favorites />,
        },
        {
          path: "bestseller",
          element: <Bestsellers />,
        },
        {
          path: "new",
          element: <NewArrivals />,
        },
        {
          path: "shopall",
          element: <ShopAll />,
        },
        {
          path: "skincare",
          element: <Skincare />,
        },
        {
          path: "skincare/masks",
          element: <Masks />,
        },
        {
          path: "skincare/cleansers",
          element: <Cleansers />,
        },
        {
          path: "skincare/serums",
          element: <Serums />,
        },
        {
          path: "skincare/moisturizers",
          element: <Moisturizers />,
        },
        {
          path: "skincare/toners",
          element: <Toners />,
        },
        {
          path: "skincare/skincare-bestsellers",
          element: <SkincareBestsellers />,
        },
        {
          path: "skincare/skincare-new-arrivals",
          element: <SkincareNewArrivals />,
        },
        {
          path: "skincare/skincare-favorites",
          element: <SkincareFavorites />,
        },

        {
          path: "makeup",
          element: <Makeup />,
        },
        {
          path: "makeup/highlighters",
          element: <Highlighters />,
        },
        {
          path: "makeup/mascaras",
          element: <Mascaras />,
        },
        {
          path: "makeup/lipsticks",
          element: <Lipsticks />,
        },
        {
          path: "makeup/makeup-favorites",
          element: <MakeupFavorites />,
        },
        {
          path: "makeup/makeup-new-arrivals",
          element: <MakeupNewArrivals />,
        },
        {
          path: "makeup/makeup-bestsellers",
          element: <MakeupBestsellers />,
        },
        {
          path: "product/:id",
          element: <Product />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}
