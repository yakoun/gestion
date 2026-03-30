'use client';

import React from 'react';
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Trash2,
  X,
  Save
} from 'lucide-react';
import Card from '@/components/ui/Card';
import styles from './Accounting.module.css';

export default function AccountingPage() {
  const [expenses, setExpenses] = React.useState<any[]>([]);
  const [stats, setStats] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [showModal, setShowModal] = React.useState(false);
  const [newExp, setNewExp] = React.useState({ title: '', amount: '', category: 'Services' });

  const fetchData = React.useCallback(async () => {
    const [expRes, statsRes] = await Promise.all([
      fetch('/api/expenses'),
      fetch('/api/dashboard/stats')
    ]);
    const expData = await expRes.json();
    const statsData = await statsRes.json();
    setExpenses(expData);
    setStats(statsData);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/expenses', {
      method: 'POST',
      body: JSON.stringify({ ...newExp, amount: Number(newExp.amount) })
    });
    setShowModal(false);
    setNewExp({ title: '', amount: '', category: 'Services' });
    fetchData();
  };

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalRevenue = stats?.totalRevenue || 0;

  if (loading) return <div className={styles.loading}>Chargement...</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleSec}>
          <h1 className={styles.title}>Finance & Trésorerie</h1>
          <p className={styles.subtitle}>Visibilité complète sur vos flux de trésorerie.</p>
        </div>
        <button className={styles.addBtn} onClick={() => setShowModal(true)}>
          <Plus size={20} />
          <span>Nouvelle Dépense</span>
        </button>
      </header>

      <div className={styles.summaryGrid}>
        <div className={styles.sumCard}>
          <div className={`${styles.iconB} ${styles.blue}`}><TrendingUp size={24} /></div>
          <div className={styles.sumC}>
            <span className={styles.sumL}>Recettes Totales</span>
            <span className={styles.sumV}>{totalRevenue.toLocaleString()} FCFA</span>
          </div>
        </div>
        <div className={styles.sumCard}>
          <div className={`${styles.iconB} ${styles.red}`}><TrendingDown size={24} /></div>
          <div className={styles.sumC}>
            <span className={styles.sumL}>Dépenses Totales</span>
            <span className={styles.sumV}>{totalExpense.toLocaleString()} FCFA</span>
          </div>
        </div>
        <div className={styles.sumCard}>
          <div className={`${styles.iconB} ${styles.green}`}><DollarSign size={24} /></div>
          <div className={styles.sumC}>
            <span className={styles.sumL}>Bénéfice Net</span>
            <span className={styles.sumV}>{(totalRevenue - totalExpense).toLocaleString()} FCFA</span>
          </div>
        </div>
      </div>

      <Card title="Journal des Dépenses" subtitle="Historique des frais opérationnels" className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Motif</th>
                <th>Catégorie</th>
                <th>Montant</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map(exp => (
                <tr key={exp.id}>
                  <td className={styles.titleCell}>{exp.title}</td>
                  <td><span className={styles.catBadge}>{exp.category}</span></td>
                  <td className={styles.amountCell}>{exp.amount.toLocaleString()} FCFA</td>
                  <td className={styles.dateCell}>{new Date(exp.date).toLocaleDateString()}</td>
                </tr>
              ))}
              {expenses.length === 0 && (
                <tr><td colSpan={4} style={{ textAlign: 'center', padding: '20px' }}>Aucune dépense enregistrée.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h3>Ajouter une dépense</h3>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreate} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Titre / Motif</label>
                <input required type="text" value={newExp.title} onChange={e => setNewExp({...newExp, title: e.target.value})} placeholder="ex: Loyer, Electricité..." />
              </div>
              <div className={styles.inputGroup}>
                <label>Montant (FCFA)</label>
                <input required type="number" value={newExp.amount} onChange={e => setNewExp({...newExp, amount: e.target.value})} />
              </div>
              <div className={styles.inputGroup}>
                <label>Catégorie</label>
                <select value={newExp.category} onChange={e => setNewExp({...newExp, category: e.target.value})}>
                  <option value="Services">Services (Eau/Elec)</option>
                  <option value="Loyer">Loyer</option>
                  <option value="Salaires">Salaires</option>
                  <option value="Fournitures">Fournitures</option>
                  <option value="Divers">Divers</option>
                </select>
              </div>
              <button type="submit" className={styles.saveBtn}>
                <Save size={20} /> Enregistrer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
