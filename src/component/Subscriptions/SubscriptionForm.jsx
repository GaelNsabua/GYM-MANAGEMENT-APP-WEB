// component/Subscriptions/SubscriptionForm.jsx
import { useState, useEffect } from "react";
import Subscription from "../../models/Subscription";

/**
 * Form component for creating/editing subscriptions
 * @param {Object} props - Component props
 * @param {Function} props.onSave - Callback after successful save
 * @param {Object|null} props.subscription - Subscription to edit (null for create)
 */
const SubscriptionForm = ({ onSave, subscription }) => {
  const [formData, setFormData] = useState({
    type: "",
    description: "",
    price: ""
  });

  // Initialize form with subscription data when editing
  useEffect(() => {
    setFormData(subscription || { type: "", description: "", price: "" });
  }, [subscription]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await Subscription.update(formData.id, formData);
      } else {
        await Subscription.create(formData);
      }
      onSave();
    } catch (error) {
      console.error("Save failed:", error);
      // Consider adding error state/display
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 mb-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">
        {subscription ? "Modifier l'abonnement" : "Ajouter un abonnement"}
      </h2>

      {/* Type Input */}
      <input
        type="text"
        name="type"
        placeholder="Type"
        value={formData.type}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Description Input */}
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Price Input */}
      <input
        type="number"
        name="price"
        placeholder="Prix"
        min="0"
        step="0.01"
        value={formData.price}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Enregistrer
      </button>
    </form>
  );
};

export default SubscriptionForm;