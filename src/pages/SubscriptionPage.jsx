// pages/SubscriptionsPage.jsx
import { useState, useEffect } from "react";
import Subscription from "../models/Subscription";
import SubscriptionForm from "../component/Subscriptions/SubscriptionForm";
import SubscriptionList from "../component/Subscriptions/SubscriptionList";
import { ToastContainer, toast } from "react-toastify";

/**
 * Main subscription management page
 * Handles CRUD operations and displays subscription list/form
 */
const SubscriptionsPage = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [editingSub, setEditingSub] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch subscriptions from API
  const fetchSubscriptions = async () => {
    setIsLoading(true);
    try {
      const data = await Subscription.getAll();
      setSubscriptions(data);
    } catch (error) {
      toast.error("Erreur lors du chargement !");
      console.error("Erreur lors du chargement :", error);
      // Consider adding error state
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const handleSave = async () => {
    try {
      setEditingSub(null);
      await fetchSubscriptions();
      toast.success("Abonnement enregistré avec succès");
    } catch (error) {
      toast.error("Erreur lors de l'enregistrement");
      console.error("Erreur lors de l'enregistrement :", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await Subscription.delete(id);
      setSubscriptions(subscriptions.filter((sub) => sub.id !== id));
      toast.success("Abonnement supprimé avec succès");
    } catch (error) {
      toast.error("Erreur lors de la suppression !");
      console.error("Erreur lors de la suppression :", error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Gestion des abonnements
      </h1>

      <SubscriptionForm onSave={handleSave} subscription={editingSub} />

      {isLoading ? (
        <p className="text-center text-gray-500">Chargement en cours...</p>
      ) : (
        <SubscriptionList
          subscriptions={subscriptions}
          onEdit={setEditingSub}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default SubscriptionsPage;
