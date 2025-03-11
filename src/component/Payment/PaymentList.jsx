// component/Payment/PaymentList.jsx

import PaymentItem from "./PaymentItem";

/**
 * Displays list of Payments with empty state handling
 * @param {Object} props - Component props
 * @param {Array} props.Members - List of Payments
 * @param {Function} props.onEdit - Edit handler
 * @param {Function} props.onDelete - Delete handler
 */
const PaymentList = ({ payments, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Liste des paiements
      </h2>
      <div className="space-y-4">
        {payments.length > 0 ? (
          payments.map((payment) => (
            <PaymentItem
              key={payment.id}
              payment={payment}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        ) : (
          <p className="text-gray-500">Aucun paiement trouvé.</p>
        )}
      </div>
    </div>
  );
};

export default PaymentList;
