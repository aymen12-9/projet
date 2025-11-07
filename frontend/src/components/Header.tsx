import { Bell, PlusCircle } from "lucide-react";

interface Props {
  onAddClick: () => void;
}

export default function Header({ onAddClick }: Props) {
  return (
    <header className="header">
      <h1>Tableau de bord - Gestion des Employés</h1>
      <div className="header-actions">
        <button className="btn-add" onClick={onAddClick}>
          <PlusCircle /> Ajouter
        </button>
        <Bell className="notif" />
      </div>
    </header>
  );
}
