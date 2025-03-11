// component/Subscriptions/SubscriptionItem.jsx
/**
 * Displays individual subscription item with edit/delete actions
 * @param {Object} props - Component props
 * @param {Object} props.subscription - Subscription data
 * @param {Function} props.onEdit - Edit button handler
 * @param {Function} props.onDelete - Delete button handler
 */
const SubscriptionItem = ({ subscription, onEdit, onDelete }) => {
    const handleDelete = () => {
      if (window.confirm("Êtes-vous sûr de vouloir supprimer cet abonnement?")) {
        onDelete(subscription.id);
      }
    };
  
    return (
      <div className="bg-gray-100 rounded-lg p-4 shadow-md flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">{subscription.type}</h3>
          <p className="text-gray-600">{subscription.description}</p>
          <p className="text-gray-800 font-bold">
            {parseFloat(subscription.price).toFixed(2)} $
          </p>
        </div>
        {onEdit && onDelete && (<div className="space-x-2">
          <button
            onClick={() => onEdit(subscription)}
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
  
  export default SubscriptionItem;