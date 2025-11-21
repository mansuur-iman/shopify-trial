// src/pages/Bestseller.jsx
import { GET_ALL_BESTSELLER } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import bestsellerImage from "../assets/best.jpg";

export default function Bestseller() {
  return (
    <CollectionPage
      query={GET_ALL_BESTSELLER}
      bannerImage={bestsellerImage}
      fallbackTitle="Bestsellers"
    />
  );
}
