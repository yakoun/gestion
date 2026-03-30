'use client';

import React from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Calendar,
  Eye,
  ArrowRight,
  Printer
} from 'lucide-react';
import Card from '@/components/ui/Card';
import styles from './Reports.module.css';
import Link from 'next/link';

export default function ReportsPage() {
  const [sales, setSales] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');

  React.useEffect(() => {
    fetch('/api/sales')
      .then(res => res.json())
      .then(data => {
        setSales(data);
        setLoading(false);
      });
  }, []);

  const filteredSales = sales.filter(s => 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (s.seller?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleArea}>
          <h1 className={styles.title}>Rapports & Ventes</h1>
          <p className={styles.subtitle}>Consultez l'historique complet de vos transactions.</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.exportBtn}>
            <Download size={18} />
            <span>Exporter CSV</span>
          </button>
        </div>
      </header>

      <div className={styles.filtersRow}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Rechercher une transaction..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className={styles.datePicker}>
          <Calendar size={18} />
          <span>Cette semaine</span>
        </div>
        <button className={styles.filterBtn}>
          <Filter size={18} />
          <span>Filtres</span>
        </button>
      </div>

      <Card title="Historique des Ventes" className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID Vente</th>
                <th>Vendeur</th>
                <th>Date / Heure</th>
                <th>Nb Articles</th>
                <th>Total</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className={styles.loading}>Chargement...</td></tr>
              ) : filteredSales.length === 0 ? (
                <tr><td colSpan={7} className={styles.empty}>Aucune vente trouvée.</td></tr>
              ) : (
                filteredSales.map((sale) => (
                  <tr key={sale.id}>
                    <td className={styles.idCell}>#{sale.id.slice(-8).toUpperCase()}</td>
                    <td>{sale.seller?.name || 'Inconnu'}</td>
                    <td className={styles.dateCell}>
                      {new Date(sale.createdAt).toLocaleDateString('fr-FR')} à {new Date(sale.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td>{sale.saleDetails?.length || 0} items</td>
                    <td className={styles.totalCell}>{sale.total.toLocaleString()} FCFA</td>
                    <td><span className={styles.badgeSuccess}>Complété</span></td>
                    <td className={styles.actionsCell}>
                      <Link href={`/sales/receipt/${sale.id}`} className={styles.viewBtn}>
                        <Eye size={16} />
                        Voir reçu
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
