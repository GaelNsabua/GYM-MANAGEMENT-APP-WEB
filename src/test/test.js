import Member from "../models/Member.js";
import Subscription from "../models/Subscription.js";
import Payment from "../models/Payment.js";

// Ajouter un abonnement
(async () => {
  const newSubscription = await Subscription.create({
    type: "Mensuel",
    description: "Accès complet à la salle",
    price: 50.0
  });   
  console.log("Abonnement ajouté :", newSubscription);

  // Ajouter un membre
  const newMember = await Member.create({
    name: "John Doe",
    code: "JD123",
    contact: "123456789",
    subscriptionId: newSubscription.id,
    startDate: Date.now(),
    endDate: Date.now() + 30 * 24 * 60 * 60 * 1000, // +30 jours
    registrationDate: Date.now(),
    isActive: true
  });
  console.log("Membre ajouté :", newMember);

  // Ajouter un paiement
  const newPayment = await Payment.create({
    memberId: newMember.id,
    amount: 50.0,
    date: Date.now()
  });
  console.log("Paiement ajouté :", newPayment);

  // Récupérer et afficher tous les membres
  const members = await Member.getAll();
  console.log("Liste des membres :", members);

  // Récupérer et afficher le total des membres
  const totalMembers = await Member.getTotalMembersCount();
  console.log("Total des membres inscrits :", totalMembers);
})();
