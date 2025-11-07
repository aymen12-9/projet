import { useEffect, useState } from "react";
import { getEmployees } from "../api/employees";
import EmployeeTable from "../components/EmployeeTable";

export default function Dashboard({ refresh }: { refresh: boolean }) {
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEmployees().then((data) => {
      setEmployees(data);
      setLoading(false);
    });
  }, [refresh]);

  return (
    <div className="dashboard">
      {loading ? <p>Chargement...</p> : <EmployeeTable data={employees} />}
    </div>
  );
}
