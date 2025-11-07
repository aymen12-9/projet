import { useEffect, useState } from "react";
import { getEmployees, updateEmployee, deleteEmployee } from "../api/employees";
import { motion } from "framer-motion";
import { Trash2, Edit3, Save, XCircle } from "lucide-react";

export default function SettingsPage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [edited, setEdited] = useState<any>({});
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (emp: any) => {
    setEditId(emp._id?.$oid || emp._id);
    setEdited({
      nom: emp.nom,
      prenom: emp.prenom,
      prime: emp.prime,
      anciennete: emp.anciennete,
      ville: emp.adresse?.ville || "",
      rue: emp.adresse?.rue || "",
    });
  };

  const handleSave = async (id: string) => {
    try {
      await updateEmployee(id, {
        nom: edited.nom,
        prenom: edited.prenom,
        prime: Number(edited.prime),
        anciennete: Number(edited.anciennete),
        adresse: { ville: edited.ville, rue: edited.rue },
      });
      setMessage("✅ Employé modifié avec succès !");
      setEditId(null);
      await loadData();
    } catch {
      setMessage("❌ Erreur lors de la mise à jour !");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Supprimer cet employé ?")) return;
    try {
      await deleteEmployee(id);
      setMessage("🗑️ Employé supprimé !");
      await loadData();
    } catch {
      setMessage("❌ Erreur lors de la suppression !");
    }
  };

  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>⚙️ Gestion des Employés (Modification / Suppression)</h2>
      {message && <p className="info-msg">{message}</p>}
      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Ville</th>
              <th>Rue</th>
              <th>Prime (€)</th>
              <th>Ancienneté</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => {
              const id = emp._id?.$oid || emp._id;
              return (
                <tr key={id}>
                  {editId === id ? (
                    <>
                      <td>
                        <input
                          value={edited.nom}
                          onChange={(e) => setEdited({ ...edited, nom: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          value={edited.prenom}
                          onChange={(e) => setEdited({ ...edited, prenom: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          value={edited.ville}
                          onChange={(e) => setEdited({ ...edited, ville: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          value={edited.rue}
                          onChange={(e) => setEdited({ ...edited, rue: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={edited.prime}
                          onChange={(e) => setEdited({ ...edited, prime: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={edited.anciennete}
                          onChange={(e) => setEdited({ ...edited, anciennete: e.target.value })}
                        />
                      </td>
                      <td>
                        <button className="btn-save" onClick={() => handleSave(id)}>
                          <Save />
                        </button>
                        <button className="btn-cancel" onClick={() => setEditId(null)}>
                          <XCircle />
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{emp.nom}</td>
                      <td>{emp.prenom}</td>
                      <td>{emp.adresse?.ville || "—"}</td>
                      <td>{emp.adresse?.rue || "—"}</td>
                      <td>{emp.prime || 0}</td>
                      <td>{emp.anciennete || "—"}</td>
                      <td>
                        <button className="btn-edit" onClick={() => handleEdit(emp)}>
                          <Edit3 />
                        </button>
                        <button className="btn-delete" onClick={() => handleDelete(id)}>
                          <Trash2 />
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
