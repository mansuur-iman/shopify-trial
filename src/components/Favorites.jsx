// src/pages/Favorites.jsx
import { GET_ALL_FAVORITES } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import favoriteImage from "../assets/favorites.webp";

export default function Favorites() {
  return (
    <CollectionPage
      query={GET_ALL_FAVORITES}
      bannerImage={favoriteImage}
      fallbackTitle="Favorites"
    />
  );
}
