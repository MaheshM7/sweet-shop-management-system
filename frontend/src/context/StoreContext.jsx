import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const url = "http://localhost:4000";
  const [token, setToken] = useState("");
  const [role, setRole] = useState(""); // Add role state
  const [sweets_list, setSweetsList] = useState([]); // Add sweets list

  const addToCart = async (itemId) => {
    setCartItems((prev) => {
      const current = prev || {};
      if (!current[itemId]) {
        return { ...current, [itemId]: 1 };
      } else {
        return { ...current, [itemId]: current[itemId] + 1 };
      }
    });
    if (token) {
      await axios.post(
        url + "/api/cart/add",
        { itemId },
        { headers: { token } }
      );
    }
  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => {
      const current = prev || {};
      return { ...current, [itemId]: (current[itemId] || 1) - 1 };
    });
    if (token) {
      await axios.post(
        url + "/api/cart/remove",
        { itemId },
        { headers: { token } }
      );
    }
  };

  // Purchase sweet specific logic if needed, or reuse cart?
  // Requirement says "Purchase button... decreasing its quantity".
  // If we use the cart system, we might need to integrate it.
  // For this specific requirement, maybe a direct "Purchase" action on the sweet card?
  const purchaseSweet = async (sweetId) => {
    if (token) {
      const response = await axios.post(url + `/api/sweets/${sweetId}/purchase`, {}, { headers: { token } });
      if (response.data.success) {
        await fetchSweetsList(); // Refresh stock
        alert("Purchase successful!");
      } else {
        alert(response.data.message);
      }
    } else {
      alert("Please login to purchase");
    }
  }


  const getTotalCartAmount = () => {
    let totalAmount = 0;
    // Safety check
    if (!cartItems) return 0;

    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item) || sweets_list.find((s) => s._id === item);
        if (itemInfo) totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const fetchSweetsList = async () => {
    const response = await axios.get(url + "/api/sweets/list");
    if (response.data.success) {
      setSweetsList(response.data.data);
    }
  }

  const loadCartData = async (token) => {
    const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } });
    setCartItems(response.data.cartData || {});
  }

  useEffect(() => {
    async function loadData() {
      await fetchSweetsList();
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        const storedRole = localStorage.getItem("role"); // Load role
        if (storedRole) setRole(storedRole);
        await loadCartData(localStorage.getItem("token"))
      }
    }
    loadData();
  }, []);


  const contextValue = {
    sweets_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
    role,
    setRole,
    purchaseSweet,
    fetchSweetsList
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
