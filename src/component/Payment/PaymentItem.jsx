// component/Memberss/MembersItem.jsx
import { useEffect, useState } from "react";
import Member from "../../models/Member";

/**
 * Displays individual payments item with edit/delete actions
 * @param {Object} props - Component props
 * @param {Object} props.Payments - Payments data
 * @param {Function} props.onEdit - Edit button handler
 * @param {Function} props.onDelete - Delete button handler
 */
const PaymentItem = ({ payment, onEdit, onDelete }) => {
  const [member, setMember] = useState([]);

  const handleDelete = () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce paiement?")) {
      onDelete(payment.id);
    }
  };

  // Fetch subscription from API
  const fetchMember = async (id) => {
    try {
      const data = await Member.getById(id);
      setMember(data);
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
    }
  };

  useEffect(() => {
    fetchMember(payment.memberId);
  }, []);

  return (
    <div className="bg-gray-100 rounded-lg p-4 shadow-md flex-col justify-between items-center space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          ID : {payment.id}
        </h3>
        <p className="text-gray-600">Montant : {payment.amount}</p>
        <p className="text-gray-600">Membre : {member.name}</p>
        <p className="text-gray-600">
          Date inscription : 
          {new Date(payment.date).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>
       {onEdit && onDelete && (<div className="space-x-2">
        <button
          onClick={() => onEdit(payment)}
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
      </div>)}
    </div>
  );
};

export default PaymentItem;
