// src/pages/SkincareFavorites.jsx
import CollectionPage from "./CollectionPage";
import { GET_SKINCARE_FAVORITES_PRODUCTS } from "../qraphql/queries";
import favImage from "../assets/skin.fav.webp";

export default function SkincareFavorites() {
  return (
    <CollectionPage
      query={GET_SKINCARE_FAVORITES_PRODUCTS}
      bannerImage={favImage}
      fallbackTitle="Skincare Favorites"
    />
  );
}
