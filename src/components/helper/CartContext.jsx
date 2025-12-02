import { createContext, useState, useMemo } from "react";
import { shopifyFetch } from "../../shopify";
import {
  CREATE_CART,
  ADD_TO_CART,
  UPDATE_CART_LINE,
  REMOVE_CART_LINE,
} from "../../qraphql/cart";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);

  // --- Cart Items ---
  const cartItems = useMemo(() => {
    if (!cart?.lines?.edges) return [];
    return cart.lines.edges.map(({ node }) => ({
      id: node.id, // CartLine ID (used for update/remove)
      variantId: node.merchandise?.id ?? "",
      title: node.merchandise?.title ?? "",
      image: node.merchandise?.image?.url ?? "",
      // Always parse price to number — API returns string
      price: parseFloat(node.merchandise?.price?.amount ?? 0) || 0,
      quantity: node.quantity ?? 0,
    }));
  }, [cart]);

  // --- Total Price ---
  const total = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.price * (item.quantity ?? 0),
        0
      ),
    [cartItems]
  );

  // --- Add to Cart ---
  const addToCart = async (product, quantity = 1) => {
    if (!product.variantId) {
      console.error("Missing variantId");
      return;
    }

    const lines = [{ merchandiseId: product.variantId, quantity: parseInt(quantity) }];

    try {
      let data;
      if (!cart) {
        // Create new cart
        data = await shopifyFetch(CREATE_CART, { lines });
        // helpful debugging:
        if (!data) {
          console.error("No response from CREATE_CART");
          return;
        }
        const userErrors = data?.data?.cartCreate?.userErrors;
        if (userErrors && userErrors.length) {
          console.error("CREATE_CART userErrors:", userErrors);
        }
        const newCart = data?.data?.cartCreate?.cart;
        if (!newCart) {
          console.error("CREATE_CART missing cart:", data);
          return;
        }
        setCart(JSON.parse(JSON.stringify(newCart)));
      } else {
        // Add to existing cart
        data = await shopifyFetch(ADD_TO_CART, { cartId: cart.id, lines });
        if (!data) {
          console.error("No response from ADD_TO_CART");
          return;
        }
        const userErrors = data?.data?.cartLinesAdd?.userErrors;
        if (userErrors && userErrors.length) {
          console.error("ADD_TO_CART userErrors:", userErrors);
        }
        const updated = data?.data?.cartLinesAdd?.cart;
        if (!updated) {
          console.error("ADD_TO_CART missing cart:", data);
          return;
        }
        setCart(JSON.parse(JSON.stringify(updated)));
      }
    } catch (err) {
      console.error("Add to cart error:", err);
    }
  };

  // --- Update Quantity ---
  const updateQuantity = async (lineId, quantity) => {
    if (!cart) return;
    if (quantity < 1) return removeFromCart(lineId);

    try {
      const data = await shopifyFetch(UPDATE_CART_LINE, {
        cartId: cart.id,
        lines: [{ id: lineId, quantity: quantity }],
      });
      if (!data) {
        console.error("No response from UPDATE_CART_LINE");
        return;
      }
      const userErrors = data?.data?.cartLinesUpdate?.userErrors;
      if (userErrors && userErrors.length) {
        console.error("UPDATE_CART_LINE userErrors:", userErrors);
      }
      const updated = data?.data?.cartLinesUpdate?.cart;
      if (!updated) {
        console.error("UPDATE_CART_LINE missing cart:", data);
        return;
      }
      setCart(JSON.parse(JSON.stringify(updated)));
    } catch (err) {
      console.error("Update quantity error:", err);
    }
  };

  // --- Remove Item ---
  const removeFromCart = async (lineId) => {
    if (!cart) return;
    try {
      // NOTE: pass an array "lineIds" as your mutation expects
      const data = await shopifyFetch(REMOVE_CART_LINE, {
        cartId: cart.id,
        lineIds: [lineId],
      });
      if (!data) {
        console.error("No response from REMOVE_CART_LINE");
        return;
      }
      const userErrors = data?.data?.cartLinesRemove?.userErrors;
      if (userErrors && userErrors.length) {
        console.error("REMOVE_CART_LINE userErrors:", userErrors);
      }
      const updated = data?.data?.cartLinesRemove?.cart;
      if (!updated) {
        console.error("REMOVE_CART_LINE missing cart:", data);
        return;
      }
      setCart(JSON.parse(JSON.stringify(updated)));
    } catch (err) {
      console.error("Remove cart line error:", err);
    }
  };

  // --- Clear Cart ---
  const clearCart = () => setCart(null);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
