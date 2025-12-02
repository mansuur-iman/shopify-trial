import { useEffect, useState } from "react";
import { useAuth } from "./helper/useAuth";
import { shopifyFetch } from "../shopify";
import { GET_CUSTOMER } from "../qraphql/customer";
import AddressManager from "./AdressManager.jsx";


export default function Profile() {
  const { token, logout } = useAuth();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch customer function (can be reused by AddressManager)
  const fetchCustomer = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const data = await shopifyFetch(GET_CUSTOMER, { token });
      const customerData = data?.data?.customer;

      if (!customerData) {
        setError("Unable to load customer profile.");
        return;
      }

      setCustomer(customerData);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomer();
  }, [token]);

  if (!token) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-700">
        You are not logged in.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600 text-xl">
        Loading your profile...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500 text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-10">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">My Account</h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Profile Info */}
      <div className="w-full rounded-xl bg-white shadow p-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Profile Info</h2>
        <p>
          <strong>Name:</strong> {customer.firstName} {customer.lastName}
        </p>
        <p>
          <strong>Email:</strong> {customer.email}
        </p>
        <p>
          <strong>Phone:</strong> {customer.phone || "Not provided"}
        </p>
        <p>
          <strong>Marketing:</strong>{" "}
          {customer.acceptsMarketing ? "Subscribed" : "Not Subscribed"}
        </p>
      </div>

      {/* Address Manager */}
      <AddressManager
        addresses={customer.addresses.edges}
        refreshCustomer={fetchCustomer} // re-fetch customer after address change
      />

      {/* Orders */}
      <div className="w-full rounded-xl bg-white shadow p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Order History
        </h2>

        {customer.orders.edges.length === 0 ? (
          <p className="text-gray-500">You haven't placed any orders yet.</p>
        ) : (
          <div className="space-y-4">
            {customer.orders.edges.map(({ node }) => (
              <div
                key={node.id}
                className="border p-4 rounded-xl bg-gray-50 shadow-sm"
              >
                <p>
                  <strong>Order #:</strong> {node.orderNumber}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(node.processedAt).toLocaleDateString()}
                </p>
                <p>
                  <strong>Total:</strong> {node.totalPrice.amount}{" "}
                  {node.totalPrice.currencyCode}
                </p>
                <p>
                  <strong>Payment:</strong> {node.financialStatus}
                </p>
                <p>
                  <strong>Fulfillment:</strong> {node.fulfillmentStatus}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
