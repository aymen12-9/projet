import React, { useState } from "react";
import { motion } from "framer-motion";
import { addEmployee } from "../api/employees";

interface Props {
  onClose: () => void;
  onAdded: () => void;
}

export default function AddEmployeeModal({ onClose, onAdded }: Props) {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    prime: "",
    anciennete: "",
    rue: "",
    ville: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const data = {
        nom: form.nom,
        prenom: form.prenom,
        ...(form.prime && { prime: parseFloat(form.prime) }),
        ...(form.anciennete && { anciennete: parseInt(form.anciennete) }),
        adresse: { rue: form.rue, ville: form.ville },
      };
      await addEmployee(data);
      setMessage("✅ Employé ajouté avec succès !");
      setForm({ nom: "", prenom: "", prime: "", anciennete: "", rue: "", ville: "" });
      onAdded();
    } catch {
      setMessage("❌ Erreur lors de l'ajout !");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h2>➕ Ajouter un employé</h2>
        <form onSubmit={handleSubmit}>
          <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
          <input name="prenom" placeholder="Prénom" value={form.prenom} onChange={handleChange} required />
          <input name="prime" placeholder="Prime (€)" value={form.prime} onChange={handleChange} />
          <input name="anciennete" placeholder="Ancienneté (ans)" value={form.anciennete} onChange={handleChange} />
          <input name="rue" placeholder="Rue" value={form.rue} onChange={handleChange} />
          <input name="ville" placeholder="Ville" value={form.ville} onChange={handleChange} />
          <button type="submit" disabled={loading}>
            {loading ? "Ajout..." : "Ajouter"}
          </button>
          {message && <p className="msg">{message}</p>}
        </form>
      </motion.div>
    </div>
  );
}
