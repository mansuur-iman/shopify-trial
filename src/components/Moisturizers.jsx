import { GET_MOISTURIZERS_PRODUCTS } from "../qraphql/queries";

import CollectionPage from "./CollectionPage.jsx";

import masksImage from "../assets/moisturizers.webp";

function Moisturizers() {
  return (
    <CollectionPage
      query={GET_MOISTURIZERS_PRODUCTS}
      bannerImage={masksImage}
      fallbackTitle="Moisturizers"
    />
  );
}

export default Moisturizers;
