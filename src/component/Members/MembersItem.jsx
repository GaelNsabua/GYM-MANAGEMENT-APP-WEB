// component/Memberss/MembersItem.jsx
import { useEffect, useState } from "react";
import Subscription from "../../models/Subscription";

/**
 * Formats timestamp to localized date string
 * @param {number} timestamp - Date in milliseconds
 * @returns {string} Formatted date string
 */
const formatDate = (timestamp) => {
  return new Date(timestamp).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

/**
 * Displays individual Members item with edit/delete actions
 * @param {Object} props - Component props
 * @param {Object} props.Members - Members data
 * @param {Function} props.onEdit - Edit button handler
 * @param {Function} props.onDelete - Delete button handler
 */
const MembersItem = ({ Member, onEdit, onDelete, onSelect }) => {
  const [subscription, setSubscription] = useState([]);

  const currentTime = Date.now();

  const handleDelete = () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce membre?")) {
      onDelete(Member.id);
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

  useEffect(() => {
    fetchSubscription(Member.subscriptionId);
  }, []);
  

  return (
    <div className="bg-gray-100 rounded-lg p-4 shadow-md flex-col justify-between items-center space-y-6">
      <div>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">
          {(Member.name).toUpperCase()}
        </h3>
        <p className="text-gray-600">Code : {Member.code}</p>
        <p className="text-gray-600">Contact : {Member.contact}</p>
        <p className="text-gray-600">Abonnement : {subscription.type}</p>
        <p className="text-gray-600">
          Validité : {" "}
          {formatDate(Member.startDate)} - {formatDate(Member.endDate)}
        </p>
        <p className="text-gray-600">
          Date inscription : {" "}
          {formatDate(Member.registrationDate)}
        </p>
        <p className="text-gray-600">
          Satut : 
          <span
            className={
              Member.endDate >= currentTime ? "text-green-600" : "text-red-500"
            }
          >
            {Member.endDate >= currentTime ? " Actif" : " Inactif"}
          </span>
        </p>
      </div>
      <div className="space-x-2">
        <button
          onClick={() => onSelect(Member)}
          className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition"
          aria-label="Modifier"
        >
          Afficher les details
        </button>
        <button
          onClick={() => onEdit(Member)}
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

export default MembersItem;
