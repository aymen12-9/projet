

import { Users, BarChart3, Settings, PlusCircle } from "lucide-react";

interface Props {
  onAddClick: () => void;
  onNavigate: (path: string) => void;
}

export default function Sidebar({ onAddClick, onNavigate }: Props) {
  return (
    <aside className="sidebar">
      <h2 className="logo">🌿 Smart HR</h2>
      <nav>
        <ul>
          {/* Lien vers la liste des employés (MongoDB Explorer ou Dashboard) */}
          <li
            onClick={() =>
              window.open(
                "https://cloud.mongodb.com/v2/690bac13e949180fd792399b#/explorer/690bb3928fcef9262cccb799/gescom/employes/find",
                "_blank"
              )
            }
            style={{ cursor: "pointer" }}
          >
            <Users /> Employés
          </li>

          {/* Lien vers la page des statistiques */}
          <li onClick={() => onNavigate("/stats")} style={{ cursor: "pointer" }}>
            <BarChart3 /> Statistiques
          </li>

          {/* Bouton pour ouvrir la modale d’ajout */}
          <li onClick={onAddClick} style={{ cursor: "pointer" }}>
            <PlusCircle /> Ajouter Employé
          </li>

          {/* 🔹 Lien interne vers la page des paramètres */}
          <li onClick={() => onNavigate("/settings")} style={{ cursor: "pointer" }}>
            <Settings /> Paramètres
          </li>
        </ul>
      </nav>
    </aside>
  );
}
