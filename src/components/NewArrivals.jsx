// src/pages/NewArrivals.jsx

import { GET_ALL_NEW_ARRIVAL } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import newArrivalsImage from "../assets/newarrival.webp";

export default function NewArrivals() {
  return (
    <CollectionPage
      query={GET_ALL_NEW_ARRIVAL}
      bannerImage={newArrivalsImage}
      fallbackTitle="New Arrivals"
    />
  );
}
