// src/pages/MakeupNewArrivals.jsx
import { GET_MAKEUP_NEW_ARRIVALS_PRODUCTS } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import maskeupNewArrivalsImage from "../assets/m.new.webp";

export default function MakeupNewArrivals() {
  return (
    <CollectionPage
      query={GET_MAKEUP_NEW_ARRIVALS_PRODUCTS}
      bannerImage={maskeupNewArrivalsImage}
      fallbackTitle="Makeup New Arrivals"
    />
  );
}
