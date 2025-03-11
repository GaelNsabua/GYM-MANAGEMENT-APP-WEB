// component/Members/MembersForm.jsx
import { useState, useEffect } from "react";
import Member from "../../models/Member";
import Subscription from "../../models/Subscription";

/**
 * Generates a 6-character alphanumeric code for member identification
 * @returns {string} Randomly generated code in format "A1B2C3"
 */
const generateRandomCode = () => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

/**
 * Form component for creating/editing gym members
 * @param {Object} props - Component properties
 * @param {Function} props.onSave - Callback triggered after successful save
 * @param {Object|null} props.member - Member data to edit (null for new member)
 */
const MembersForm = ({ onSave, member }) => {
  // Form state management
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    contact: "",
    subscriptionId: "",
    startDate: null,
    endDate: null,
    registrationDate: null,
  });

  // Available subscriptions for member selection
  const [subscriptions, setSubscriptions] = useState([]);
  
  /**
   * Fetches available subscriptions from API
   * @async
   */
  const fetchSubscriptions = async () => {
    try {
      const data = await Subscription.getAll();
      setSubscriptions(data);
    } catch (error) {
      console.error("Error loading subscriptions:", error);
      // TODO: Add error state handling
    }
  };

  // Initialize form data when component mounts or member prop changes
  useEffect(() => {
    if (member) {
      // Populate form with existing member data
      setFormData(member);
    } else {
      // Set defaults for new member
      const now = Date.now();
      setFormData({
        name: "",
        code: generateRandomCode(),
        contact: "",
        subscriptionId: "",
        startDate: now,
        endDate: now + 7 * 24 * 60 * 60 * 1000, // Default 7-day duration
        registrationDate: now,
      });
    }
    fetchSubscriptions();
  }, [member]);

  /**
   * Handles form input changes
   * @param {Object} e - React change event
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Handles form submission for both create and update operations
   * @param {Object} e - React form event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {        
        await Member.update(formData.id, formData);
      } else {
        await Member.create(formData);
      }
      onSave();
    } catch (error) {
      console.error("Error saving member:", error);
      // TODO: Implement user-facing error notification
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 mb-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800">
        {member ? "Modifier le membre" : "Ajouter un membre"}
      </h2>

      {/* Name Input Field */}
      <input
        type="text"
        name="name"
        placeholder="Nom"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Contact Information Input */}
      <input
        type="tel"
        name="contact"
        placeholder="Contact"
        value={formData.contact}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Subscription Selection Dropdown */}
      <select
        name="subscriptionId"
        value={formData.subscriptionId}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Sélectionnez un abonnement</option>
        {subscriptions.map((subscription) => (
          <option key={subscription.id} value={subscription.id}>
            {subscription.type}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Enregistrer
      </button>
    </form>
  );
};

export default MembersForm;