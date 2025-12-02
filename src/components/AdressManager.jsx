import { useState } from "react";
import { shopifyFetch } from "../shopify";
import { CREATE_ADDRESS, UPDATE_ADDRESS, DELETE_ADDRESS } from "../qraphql/customer";
import { useAuth } from "./helper/useAuth";

export default function AddressManager({ addresses, refreshCustomer }) {
  const { token } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    address1: "",
    address2: "",
    city: "",
    country: "",
    zip: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const openAddForm = () => {
    setEditing(null);
    setForm({
      address1: "",
      address2: "",
      city: "",
      country: "",
      zip: "",
    });
    setShowForm(true);
  };

  const openEditForm = (addr) => {
    setEditing(addr.id);
    setForm(addr);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editing) {
      // UPDATE
      await shopifyFetch(UPDATE_ADDRESS, {
        token,
        id: editing,
        address: form,
      });
    } else {
      // CREATE
      await shopifyFetch(CREATE_ADDRESS, {
        token,
        address: form,
      });
    }

    setShowForm(false);
    refreshCustomer(); // reload profile
  };

  const deleteAddress = async (id) => {
    await shopifyFetch(DELETE_ADDRESS, { token, id });
    refreshCustomer();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Addresses</h3>
        <button
          onClick={openAddForm}
          className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add New Address
        </button>
      </div>

      {/* Address List */}
      {addresses.length === 0 ? (
        <p className="text-gray-500">No saved addresses</p>
      ) : (
        <div className="grid gap-4">
          {addresses.map(({ node }) => (
            <div
              key={node.id}
              className="p-4 border rounded-xl bg-gray-50 shadow-sm"
            >
              <p>{node.address1}</p>
              {node.address2 && <p>{node.address2}</p>}
              <p>
                {node.city}, {node.country} {node.zip}
              </p>

              <div className="mt-3 flex gap-3">
                <button
                  onClick={() => openEditForm(node)}
                  className="text-blue-600 underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteAddress(node.id)}
                  className="text-red-500 underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-white border rounded-xl shadow space-y-4"
        >
          <input
            name="address1"
            value={form.address1}
            onChange={handleChange}
            placeholder="Address Line 1"
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="address2"
            value={form.address2}
            onChange={handleChange}
            placeholder="Address Line 2"
            className="w-full p-2 border rounded"
          />
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="Country"
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="zip"
            value={form.zip}
            onChange={handleChange}
            placeholder="ZIP / Postal Code"
            className="w-full p-2 border rounded"
            required
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              {editing ? "Update Address" : "Save Address"}
            </button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
