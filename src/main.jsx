
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // make sure your global styles are imported
import { AuthProvider } from "./components/helper/AuthContext.jsx";
import { CartProvider } from "./components/helper/CartContext.jsx"; 

ReactDOM.createRoot(document.getElementById("root")).render(
   <AuthProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
);
