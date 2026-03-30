'use client';

import React from 'react';
import { Printer, Download, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import styles from './Receipt.module.css';

interface Sale {
  id: string;
  total: number;
  createdAt: string;
  paymentMethod: string;
  seller: { name: string };
  saleDetails: Array<{
    id: string;
    product: { name: string };
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
}

export default function ReceiptPage() {
  const params = useParams();
  const [sale, setSale] = React.useState<Sale | null>(null);
  const [settings, setSettings] = React.useState<any>(null);

  React.useEffect(() => {
    Promise.all([
      fetch(`/api/sales/${params.id}`).then(res => res.json()),
      fetch('/api/settings').then(res => res.json())
    ]).then(([saleData, settingsData]) => {
      setSale(saleData);
      setSettings(settingsData);
    });
  }, [params.id]);

  if (!sale) return <div className={styles.loading}>Chargement du reçu...</div>;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.page}>
      <div className={styles.noPrint}>
        <div className={styles.actions}>
          <Link href="/sales" className={styles.backBtn}>
            <ChevronLeft size={20} />
            <span>Retour</span>
          </Link>
          <div className={styles.rightActions}>
            <button className={styles.actionBtn} onClick={handlePrint}>
              <Printer size={20} />
              <span>Imprimer</span>
            </button>
            <button className={styles.actionBtn}>
              <Download size={20} />
              <span>PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.receipt} id="receipt-content">
        <header className={styles.header}>
          <div className={styles.logo}>{settings?.shopName?.charAt(0) || 'G'}</div>
          <h1 className={styles.storeName}>{settings?.shopName || 'GestionPOS Store'}</h1>
          <p className={styles.storeInfo}>{settings?.shopAddress || 'Dakar, Sénégal - Plateau'}</p>
          <p className={styles.storeInfo}>Tel: {settings?.shopPhone || '+221 77 123 45 67'}</p>
        </header>

        <div className={styles.saleInfo}>
          <div>
            <span className={styles.label}>N° Facture:</span>
            <span className={styles.val}>#{sale.id.slice(-6).toUpperCase()}</span>
          </div>
          <div>
            <span className={styles.label}>Date:</span>
            <span className={styles.val}>{new Date(sale.createdAt).toLocaleString('fr-FR')}</span>
          </div>
          <div>
            <span className={styles.label}>Mode Pay:</span>
            <span className={styles.val}>{sale.paymentMethod}</span>
          </div>
          <div>
            <span className={styles.label}>Vendeur:</span>
            <span className={styles.val}>{sale.seller.name}</span>
          </div>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Art.</th>
              <th>Qté</th>
              <th>Prix</th>
              <th>Tot.</th>
            </tr>
          </thead>
          <tbody>
            {sale.saleDetails.map(detail => (
              <tr key={detail.id}>
                <td>{detail.product.name}</td>
                <td className={styles.qtyCol}>{detail.quantity}</td>
                <td>{detail.unitPrice.toLocaleString()}</td>
                <td className={styles.totalCol}>{detail.totalPrice.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.footer}>
          <div className={styles.summaryRow}>
            <span>Sous-total:</span>
            <span>{sale.total.toLocaleString()} FCFA</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.totalRow}`}>
            <span>TOTAL:</span>
            <span>{sale.total.toLocaleString()} FCFA</span>
          </div>
        </div>

        <div className={styles.message}>
          <p>Merci de votre visite!</p>
          <p>Les articles vendus ne sont ni repris ni échangés.</p>
        </div>
      </div>
    </div>
  );
}
