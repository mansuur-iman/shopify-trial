import { useContext } from "react";
import { CartContext } from "./CartContext";

// Custom hook for easy access
export const useCart = () => useContext(CartContext);
