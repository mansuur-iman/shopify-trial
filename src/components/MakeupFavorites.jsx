// src/pages/MakeupFavorites.jsx
import { GET_MAKEUP_FAVORITES_PRODUCTS } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import maskeupFavoritesImage from "../assets/m.fav.webp";

export default function MakeupFavorites() {
  return (
    <CollectionPage
      query={GET_MAKEUP_FAVORITES_PRODUCTS}
      bannerImage={maskeupFavoritesImage}
      fallbackTitle="Makeup Favorites"
    />
  );
}
