'use client';

import React from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Edit,
  Trash2,
  AlertTriangle,
  ArrowUpDown
} from 'lucide-react';
import Card from '@/components/ui/Card';
import styles from './Products.module.css';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  minStockAlert: number;
  category: string | null;
}

export default function ProductsPage() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleSec}>
          <h1 className={styles.title}>Gestion de Stock</h1>
          <p className={styles.subtitle}>Consultez et gérez l'ensemble de vos articles.</p>
        </div>
        <button className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          <span>Ajouter un produit</span>
        </button>
      </header>

      <Card className={styles.tableCard}>
        <div className={styles.filters}>
          <div className={styles.searchBox}>
            <Search size={18} />
            <input type="text" placeholder="Rechercher par nom, catégorie..." />
          </div>
          <div className={styles.filterActions}>
            <button className={styles.filterBtn}>
              <Filter size={18} />
              <span>Filtrer</span>
            </button>
            <button className={styles.filterBtn}>
              <ArrowUpDown size={18} />
              <span>Trier</span>
            </button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Produit</th>
                <th>Catégorie</th>
                <th>Prix (FCFA)</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>Chargement...</td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>Aucun produit trouvé.</td>
                </tr>
              ) : products.map((product) => (
                <tr key={product.id}>
                  <td className={styles.productCell}>
                    <div className={styles.productInfo}>
                      <div className={styles.productIcon}><Package size={16} /></div>
                      <div>
                        <span className={styles.productName}>{product.name}</span>
                        <span className={styles.productDesc}>{product.description || 'Pas de description'}</span>
                      </div>
                    </div>
                  </td>
                  <td><span className={styles.categoryBadge}>{product.category || 'Général'}</span></td>
                  <td className={styles.priceCell}>{product.price.toLocaleString()}</td>
                  <td className={styles.stockCell}>
                    <span className={product.stock <= product.minStockAlert ? styles.stockLow : ''}>
                      {product.stock} pcs
                    </span>
                  </td>
                  <td>
                    {product.stock <= product.minStockAlert ? (
                      <span className={styles.statusAlert}>
                        <AlertTriangle size={14} />
                        Réapprovisionner
                      </span>
                    ) : (
                      <span className={styles.statusOk}>Disponible</span>
                    )}
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn}><Edit size={16} /></button>
                      <button className={styles.actionBtn}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Simplified Add Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Ajouter un produit</h2>
            <form className={styles.form} onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget as HTMLFormElement);
              const data = Object.fromEntries(formData.entries());
              await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
              });
              setIsModalOpen(false);
              fetchProducts();
            }}>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Nom du produit</label>
                  <input name="name" required placeholder="ex: MacBook Pro" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Catégorie</label>
                  <input name="category" placeholder="ex: Électronique" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Prix (FCFA)</label>
                  <input name="price" type="number" required placeholder="0" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Stock initial</label>
                  <input name="stock" type="number" required placeholder="0" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Seuil d'alerte</label>
                  <input name="minStockAlert" type="number" defaultValue="5" />
                </div>
              </div>
              <div className={styles.inputGroup} style={{ marginTop: '16px' }}>
                <label>Description (optionnel)</label>
                <textarea name="description" rows={3} placeholder="Détails du produit..." />
              </div>
              <div className={styles.modalFooter}>
                <button type="button" onClick={() => setIsModalOpen(false)} className={styles.cancelBtn}>Annuler</button>
                <button type="submit" className={styles.submitBtn}>Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
