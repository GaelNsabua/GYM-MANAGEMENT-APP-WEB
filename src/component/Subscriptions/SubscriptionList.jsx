// component/Subscriptions/SubscriptionList.jsx
import SubscriptionItem from "./SubscriptionItem";

/**
 * Displays list of subscriptions with empty state handling
 * @param {Object} props - Component props
 * @param {Array} props.subscriptions - List of subscriptions
 * @param {Function} props.onEdit - Edit handler
 * @param {Function} props.onDelete - Delete handler
 */
const SubscriptionList = ({ subscriptions, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Liste des abonnements</h2>
      <div className="space-y-4">
        {subscriptions.length > 0 ? (
          subscriptions.map((sub) => (
            <SubscriptionItem
              key={sub.id}
              subscription={sub}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        ) : (
          <p className="text-gray-500">Aucun abonnement trouvé.</p>
        )}
      </div>
    </div>
  );
};

export default SubscriptionList;