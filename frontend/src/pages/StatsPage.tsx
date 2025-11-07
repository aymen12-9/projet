
import { motion } from "framer-motion";

export default function StatsPage() {
  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>📊 Statistiques des Employés</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Employés</h3>
          <p>42</p>
        </div>
        <div className="stat-card">
          <h3>Ancienneté Moyenne</h3>
          <p>7.3 ans</p>
        </div>
        <div className="stat-card">
          <h3>Primes Moyennes</h3>
          <p>870 €</p>
        </div>
      </div>
    </motion.div>
  );
}
