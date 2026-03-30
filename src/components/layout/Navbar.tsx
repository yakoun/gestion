'use client';

import React from 'react';
import { 
  Bell, 
  Search, 
  Menu,
  ChevronDown,
  User,
  Settings
} from 'lucide-react';
import { useLayout } from '@/context/LayoutContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { setSidebarOpen } = useLayout();
  const [stats, setStats] = React.useState<any>(null);

  React.useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
          <Menu size={20} />
        </button>
        <div className={styles.search}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Rechercher..." className={styles.searchInput} />
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn}>
          <Bell size={20} />
          {stats?.lowStockCount > 0 && <span className={styles.badge}>{stats.lowStockCount}</span>}
        </button>
        
        <div className={styles.profile}>
          <div className={styles.avatar}>A</div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{stats?.shopName || 'Boutique'}</span>
            <span className={styles.userRole}>Administrateur</span>
          </div>
          <ChevronDown size={14} color="var(--text-muted)" />
        </div>
      </div>
    </nav>
  );
}
