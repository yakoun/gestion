'use client';

import React from 'react';
import { 
  TrendingUp, 
  ShoppingCart, 
  Users, 
  Package, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Layers,
  AlertCircle
} from 'lucide-react';
import Card from '@/components/ui/Card';
import { SalesChart } from '@/components/dashboard/SalesChart';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const [data, setData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => {
        if (!res.ok) throw new Error('API Error - Status: ' + res.status);
        return res.json();
      })
      .then(stats => {
        setData(stats);
        setLoading(false);
      })
      .catch(err => {
        setError('Une erreur est survenue lors du chargement des données. Vérifiez que le serveur est actif.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className={styles.loadingContainer}>Chargement...</div>;

  const statsCards = [
    { label: 'Ventes du jour', value: data?.daySales || '0', change: '+12%', type: 'increase' as const, icon: ShoppingCart, color: '#6366f1' },
    { label: 'Total Revenus', value: `${(data?.totalRevenue || 0).toLocaleString()} FCFA`, change: '+8%', type: 'increase' as const, icon: DollarSign, color: '#10b981' },
    { label: 'Clients', value: data?.totalUsers || '0', change: '+2%', type: 'increase' as const, icon: Users, color: '#8b5cf6' },
    { label: 'Stock faible', value: data?.lowStockCount || '0', change: '-3 items', type: 'decrease' as const, icon: Package, color: '#f59e0b' },
  ];

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.welcome}>Bonjour, {data?.shopName || 'Boutique'} 👋</h1>
          <p className={styles.subtitle}>Voici un aperçu de l'activité de votre commerce aujourd'hui.</p>
        </div>
        <div className={styles.dateDisplay}>
          <Calendar size={16} />
          <span>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
        </div>
      </header>

      <section className={styles.statsGrid}>
        {statsCards.map((stat, idx) => (
          <div key={idx} className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIcon} style={{ color: stat.color }}>
                <stat.icon size={20} />
              </div>
              <span className={`${styles.statChange} ${styles[stat.type]}`}>
                {stat.type === 'increase' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </span>
            </div>
            <div className={styles.statMain}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          </div>
        ))}
      </section>

      <div className={styles.mainContentGrid}>
        <Card title="Ventes Analytiques" subtitle="Tendance hebdomadaire" className={styles.chartArea}>
          <div className={styles.chartContainer}>
            <SalesChart />
          </div>
        </Card>

        <Card title="Répartition Produits" subtitle="Top catégories" className={styles.categoryArea}>
          <div className={styles.catGrid}>
            {data?.categories?.slice(0, 4).map((cat: any, i: number) => (
              <div key={i} className={styles.catCard}>
                <span className={styles.catLabel}>{cat.name}</span>
                <span className={styles.catVal}>{cat.count}</span>
              </div>
            ))}
          </div>
        </Card>

        {data?.lowStockProducts?.length > 0 && (
          <Card title="Alertes Stocks" subtitle="Reapprovisionnement nécessaire" className={styles.alertCard}>
            <div className={styles.alertList}>
              {data.lowStockProducts.map((p: any) => (
                <div key={p.id} className={styles.alertItem}>
                  <div className={styles.alertInfo}>
                    <span>{p.name}</span>
                    <span style={{color: 'var(--danger)'}}>{p.stock} restants</span>
                  </div>
                  <div className={styles.alertBar}>
                    <div className={styles.alertFill} style={{ width: `${(p.stock / p.minStockAlert) * 100}%`, background: 'var(--danger)' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <Card title="Dernières Transactions" className={styles.tableArea}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Facture</th>
                <th>Client</th>
                <th>Date</th>
                <th>Montant</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {data?.recentSales?.map((sale: any) => (
                <tr key={sale.id}>
                  <td style={{fontWeight: 700}}>#{sale.id.slice(-6).toUpperCase()}</td>
                  <td>{sale.seller.name}</td>
                  <td style={{color: 'var(--text-muted)'}}>{new Date(sale.createdAt).toLocaleDateString()}</td>
                  <td style={{fontWeight: 800}}>{sale.total.toLocaleString()} FCFA</td>
                  <td>
                    <span style={{background: 'var(--success)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700}}>PAYÉ</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
