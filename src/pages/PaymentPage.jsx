import React, { useEffect, useState } from 'react'
import Payment from "../models/Payment"
import { ToastContainer, toast } from "react-toastify";
import PaymentForm from '../component/Payment/PaymentForm';
import PaymentList from '../component/Payment/PaymentList';

const PaymentPage = () => {
    const [payments, setPayments] = useState([]);
    const [editingPayment, setEditingPayment] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    
    const fetchPayments = async () => {
        setIsLoading(true);
        try{
            const data = await Payment.getAll();
            setPayments(data);
        } catch (error) {
            toast.error("Erreur lors du chargement !");
            console.error("Erreur lors du chargement : ", error);
        } finally {
          setIsLoading(false);
        }
    };

    useEffect(() => {
      fetchPayments();
    }, []);

    const handleSave = async () => {
      try {
        setEditingPayment(null);
        await fetchPayments();
        toast.success("Paiement enregistré avec succès");
    } catch (error) {
      toast.error("Erreur lors de l'enregistrement");
      console.error("Erreur lors de l'enregistrement :", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await Payment.delete(id);
      setPayments(payments.filter((Payment) => Payment.id !== id));
      toast.success("Paiement supprimé avec succès");
    } catch (error) {
      toast.error("Erreur lors de la suppression !");
      console.error("Erreur lors de la suppression :", error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Gestion des paiements
      </h1>

      <PaymentForm onSave={handleSave} payment={editingPayment} />

      {isLoading ? (
        <p className="text-center text-gray-500">Chargement en cours...</p>
      ) : (
        <PaymentList
          payments={payments}
          onEdit={setEditingPayment}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default PaymentPage
