import { useEffect, useState } from "react";
import Subscription from "../../models/Subscription";
import Payment from "../../models/Payment";
import PaymentList from "../Payment/PaymentList";
import SubscriptionList from "../Subscriptions/SubscriptionList";

/**
 * Format the date in french format
 * @param {Date} date - date in timestamp format
 * @returns {date} Formated date
 */
function formatDate(date) {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Displays individual Members item with edit/delete actions
 * @param {Object} props - Component props
 * @param {Object} props.Members - Members data
 * @param {Function} props.onEdit - Edit button handler
 * @param {Function} props.onDelete - Delete button handler
 */

const MemberDetails = ({ member, onEdit, onDelete }) => {
  const [subscription, setSubscription] = useState([]);

  const [payments, setPayments] = useState([]);

  const currentTime = Date.now();

  const handleDelete = () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce membre?")) {
      onDelete(member.id);
    }
  };

  // Fetch subscription from API
  const fetchSubscription = async (id) => {
    try {
      const data = await Subscription.getById(id);
      setSubscription(data);
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
    }
  };

  // Fetch payments from API
  const fetchPayments = async (id) => {
    try {
      const data = await Payment.getByMemberId(id);
      setPayments(data);
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
    }
  };

  useEffect(() => {
    fetchSubscription(member.subscriptionId);
    fetchPayments(member.id);
  }, [member]);

  return (
    <div className="max-w-3xl mx-auto py-10 bg-white shadow-md rounded-lg p-6 space-y-6 my-4">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Details membre
      </h1>

      <div className="bg-gray-100 rounded-lg p-4 shadow-md flex-col justify-between items-center space-y-6">
        <div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            {member.name.toUpperCase()}
          </h3>
          <p className="text-gray-600">Code : {member.code}</p>
          <p className="text-gray-600">Contact : {member.contact}</p>
          <p className="text-gray-600">
            Validité : {formatDate(member.startDate)} -{" "}
            {formatDate(member.endDate)}
          </p>
          <p className="text-gray-600">
            Date inscription : {formatDate(member.registrationDate)}
          </p>
          <p className="text-gray-600">
            Satut :
            <span
              className={
                member.endDate >= currentTime
                  ? "text-green-600"
                  : "text-red-500"
              }
            >
              {member.endDate >= currentTime ? " Actif" : " Inactif"}
            </span>
          </p>
        </div>
      </div>
      <SubscriptionList
        subscriptions={[subscription]}
        onEdit={null}
        onDelete={null}
      />

      <PaymentList payments={payments} onEdit={null} onDelete={null} />

      <div className="space-x-2">
        <button
          onClick={() => onEdit(member)}
          className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition"
          aria-label="Modifier"
        >
          Modifier
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
          aria-label="Supprimer"
        >
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default MemberDetails;
