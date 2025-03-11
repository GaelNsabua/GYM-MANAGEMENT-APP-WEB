import { useState, useEffect } from "react";
import Member from "../../models/Member";
import Payment from "../../models/Payment";
import Subscription from "../../models/Subscription";

/**
 * Form component for creating/editing payments
 * @param {Object} props - Component properties
 * @param {Function} props.onSave - Callback triggered after successful save
 * @param {Object|null} props.payment - payment data to edit (null for new payment)
 */
const PaymentForm = ({ onSave, payment }) => {
  // Form state management
  const [formData, setFormData] = useState({
    memberId: "",
    amount: null,
    date: Date.now(),
  });

  const [members, setMembers] = useState([]);
  const [subscription, setSubscription] = useState(null);

  // Fetch members from API
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await Member.getAll();
        setMembers(data);
      } catch (error) {
        console.error("Error loading members:", error);
      }
    };

    fetchMembers();
  }, []);

  // Initialize form data when editing
  useEffect(() => {
    if (payment) {
      setFormData(payment);
    }
  }, [payment]);

  // Fetch subscription based on selected member
  const fetchSubscription = async (memberId) => {
    try {
      const member = members.find((m) => m.id === memberId);
      if (!member) return;

      const data = await Subscription.getById(member.subscriptionId);
      setSubscription(data);

      setFormData((prev) => ({
        ...prev,
        amount: data ? data.price : 0, // Met à jour le montant avec le prix de l'abonnement
      }));
    } catch (error) {
      console.error("Erreur lors du chargement de l'abonnement:", error);
    }
  };

  // Handles form input changes
  const handleChange = async (e) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Si l'utilisateur sélectionne un membre, récupérer son abonnement
    if (name === "memberId" && value) {
      await fetchSubscription(value);
    }
  };

  // Handles form submission for both create and update operations
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await Payment.update(formData.id, formData);
      } else {
        await Payment.create(formData);
      }
      onSave();
    } catch (error) {
      console.error("Error saving payment:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 mb-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800">
        {payment ? "Modifier le paiement" : "Ajouter un paiement"}
      </h2>

      {/* Sélection du membre */}
      <select
        name="memberId"
        value={formData.memberId}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Sélectionnez un membre</option>
        {members.map((member) => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </select>

      {/* Input pour le montant (modifié automatiquement selon l'abonnement) */}
      <input
        type="number"
        name="amount"
        placeholder="Montant"
        min="0"
        step="0.01"
        value={formData.amount || ""}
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

export default PaymentForm;
