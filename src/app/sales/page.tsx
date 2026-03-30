'use client';

import React from 'react';
import { 
  ShoppingCart, 
  Search, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  Banknote,
  Grid,
  Layers,
  ChevronRight,
  Zap
} from 'lucide-react';
import styles from './Sales.module.css';
import { useRouter } from 'next/navigation';

export default function SalesPage() {
  const router = useRouter();
  const [products, setProducts] = React.useState<any[]>([]);
  const [cart, setCart] = React.useState<any[]>([]);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [category, setCategory] = React.useState('Tous');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const addToCart = (product: any) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { 
        productId: product.id, 
        name: product.name, 
        price: product.price, 
        quantity: 1 
      }]);
    }
  };

  const updateQty = (id: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.productId === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleSubmit = async () => {
    if (cart.length === 0) return alert('Le panier est vide');
    
    const res = await fetch('/api/sales', {
      method: 'POST',
      body: JSON.stringify({ items: cart, paymentMethod: 'CASH' })
    });
    
    if (res.ok) {
      const sale = await res.json();
      router.push(`/sales/receipt/${sale.id}`);
    } else {
      const err = await res.json();
      alert('Erreur: ' + err.error);
    }
  };

  const categories = ['Tous', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];

  const filteredProducts = products.filter(p => 
    (category === 'Tous' || p.category === category) &&
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className={styles.container}>
      <div className={styles.productsSection}>
        <div className={styles.header}>
            <div className={styles.titleArea}>
                <h1 className={styles.welcome}>Point de Vente 💳</h1>
                <p className={styles.subtitle}>Sélectionnez des articles pour une nouvelle transaction.</p>
            </div>
            <div className={styles.search}>
                <Search size={18} />
                <input 
                    type="text" 
                    placeholder="Scanner ou rechercher un produit..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        <div className={styles.filters}>
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`${styles.filterBtn} ${category === cat ? styles.activeFilter : ''}`}
              onClick={() => setCategory(cat as string)}
            >
              {cat === 'Tous' ? <Grid size={16} /> : <Layers size={16} />}
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredProducts.map(p => (
            <div key={p.id} className={styles.productCard} onClick={() => addToCart(p)}>
              <div className={styles.pEmoji}>📦</div>
              <div className={styles.pInfo}>
                <span className={styles.pCat}>{p.category || 'Général'}</span>
                <span className={styles.pName}>{p.name}</span>
                <span className={styles.pPrice}>{p.price.toLocaleString()} FCFA</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.cartSection}>
        <div className={styles.cartHeader}>
          <h2>Panier</h2>
          <span className={styles.itemCount}>{cart.length} articles</span>
        </div>

        <div className={styles.cartList}>
          {cart.map(item => (
            <div key={item.productId} className={styles.cartItem}>
              <div className={styles.itemInfo}>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemPrice}>{item.price.toLocaleString()} x {item.quantity}</span>
              </div>
              <div className={styles.itemQty}>
                <button onClick={() => updateQty(item.productId, -1)} className={styles.qtyBtn}><Minus size={16}/></button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQty(item.productId, 1)} className={styles.qtyBtn}><Plus size={16}/></button>
              </div>
            </div>
          ))}
          {cart.length === 0 && (
            <div className={styles.emptyCart}>
              <ShoppingCart size={48} />
              <p>Votre panier est vide</p>
            </div>
          )}
        </div>

        <div className={styles.cartFooter}>
          <div className={styles.totalArea}>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Sous-total</span>
              <span className={styles.totalVal}>{total.toLocaleString()} FCFA</span>
            </div>
          </div>
          <button className={styles.payBtn} onClick={handleSubmit}>
            <Zap size={20} />
            <span>Valider la Vente ({total.toLocaleString()} FCFA)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
