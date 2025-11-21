// src/pages/SkincareNewArrivals.jsx
import CollectionPage from "./CollectionPage";
import { GET_SKINCARE_NEW_ARRIVALS_PRODUCTS } from "../qraphql/queries";
import newImage from "../assets/s.new.jpg";

export default function SkincareNewArrivals() {
  return (
    <CollectionPage
      query={GET_SKINCARE_NEW_ARRIVALS_PRODUCTS}
      bannerImage={newImage}
      fallbackTitle="Skincare New Arrivals"
    />
  );
}
