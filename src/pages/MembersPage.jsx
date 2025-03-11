// pages/MembersPage.jsx
import { useState, useEffect } from "react";
import Member from "../models/Member";
import MemberForm from "../component/Members/MembersForm";
import MemberList from "../component/Members/MembersList";
import { ToastContainer, toast } from "react-toastify";
import MemberDetails from "../component/Members/MemberDetails";

/**
 * Main member management page
 * Handles CRUD operations and displays member list/form
 */
const MembersPage = () => {
  const [members, setmembers] = useState([]);
  const [editingMember, setEditingMember] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch members from API
  const fetchMembers = async () => {
    setIsLoading(true);
    try {
      const data = await Member.getAll();
      setmembers(data);
    } catch (error) {
      toast.error("Erreur lors du chargement !");
      console.error("Erreur lors du chargement :", error);
      // Consider adding error state
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleSave = async () => {
    try {
      setEditingMember(null);
      await fetchMembers();
      toast.success("Membre enregistré avec succès");
    } catch (error) {
      toast.error("Erreur lors de l'enregistrement");
      console.error("Erreur lors de l'enregistrement :", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await Member.delete(id);
      setmembers(members.filter((Member) => Member.id !== id));
      toast.success("Membre supprimé avec succès");
    } catch (error) {
      toast.error("Erreur lors de la suppression !");
      console.error("Erreur lors de la suppression :", error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Gestion des membres
      </h1>

      <MemberForm onSave={handleSave} member={editingMember} />

      {isLoading ? (
        <p className="text-center text-gray-500">Chargement en cours...</p>
      ) : (
        <MemberList
          members={members}
          onEdit={setEditingMember}
          onSelect={setSelectedMember}
          onDelete={handleDelete}
        />
      )}
      
      {selectedMember && (<MemberDetails
        member={selectedMember}
        onEdit={setEditingMember}
        onDelete={handleDelete}
      />)}
    </div>
  );
};

export default MembersPage;
