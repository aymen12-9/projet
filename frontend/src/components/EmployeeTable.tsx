

type Employee = {
  _id?: any;
  prenom: string;
  nom: string;
  adresse?: { ville?: string; rue?: string };
  prime?: number;
  anciennete?: number;
};

export default function EmployeeTable({ data }: { data: Employee[] }) {
  return (
    <div className="table-container">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Ville</th>
            <th>Prime (€)</th>
            <th>Ancienneté</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((emp) => (
              <tr key={emp._id?.$oid || emp._id}>
                <td>{emp.nom}</td>
                <td>{emp.prenom}</td>
                <td>{emp.adresse?.ville || "—"}</td>
                <td>{emp.prime || 0}</td>
                <td>{emp.anciennete || "—"} ans</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>Aucun employé trouvé</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}