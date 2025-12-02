import CollectionPage from "./CollectionPage";
import { GET_SKINCARE_BESTSELLERS_PRODUCTS } from "../qraphql/queries";
import bestsellersImage from "../assets/skin.best.webp";

export default function SkincareBestsellers() {
  return (
    <CollectionPage
      query={GET_SKINCARE_BESTSELLERS_PRODUCTS}
      bannerImage={bestsellersImage}
      fallbackTitle="Skincare Bestsellers"
    />
  );
}
