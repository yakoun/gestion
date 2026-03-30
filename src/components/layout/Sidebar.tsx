'use client';

import React from 'react';
import Link from 'react-redux'; // Wait, I'm using Next.js Link
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  FileText,
  LogOut,
  X
} from 'lucide-react';
import { useLayout } from '@/context/LayoutContext';
import styles from './Sidebar.module.css';
import NextLink from 'next/link';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Package, label: 'Produits', href: '/products' },
  { icon: ShoppingCart, label: 'Ventes', href: '/sales' },
  { icon: Users, label: 'Clients', href: '/customers' },
  { icon: FileText, label: 'Rapports', href: '/reports' },
  { icon: FileText, label: 'Comptabilité', href: '/accounting' },
  { icon: Settings, label: 'Paramètres', href: '/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useLayout();

  return (
    <>
      {sidebarOpen && <div className={styles.mobileOverlay} onClick={() => setSidebarOpen(false)} />}
      <aside className={`${styles.sidebarContainer} ${sidebarOpen ? styles.open : ''}`}>
        <header className={styles.header}>
          <div className={styles.logoIcon}>G</div>
          <span className={styles.logoText}>GestionPOS</span>
          {sidebarOpen && (
            <button style={{ marginLeft: 'auto' }} onClick={() => setSidebarOpen(false)}>
              <X size={20} />
            </button>
          )}
        </header>

        <nav className={styles.nav}>
          <span className={styles.menuLabel}>Menu Principal</span>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <NextLink 
                key={item.href} 
                href={item.href}
                className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </NextLink>
            );
          })}
        </nav>

        <footer className={styles.footer}>
          <button className={styles.logoutBtn}>
            <LogOut size={20} />
            <span>Déconnexion</span>
          </button>
        </footer>
      </aside>
    </>
  );
}
