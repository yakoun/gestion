'use client';

import React from 'react';
import { 
  Save, 
  Store, 
  MapPin, 
  PhoneCall, 
  BadgeDollarSign,
  User,
  ShieldCheck,
  Globe
} from 'lucide-react';
import Card from '@/components/ui/Card';
import styles from './Settings.module.css';

export default function SettingsPage() {
  const [settings, setSettings] = React.useState({
    shopName: '',
    shopAddress: '',
    shopPhone: '',
    currency: 'FCFA'
  });
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        setSettings(data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await fetch('/api/settings', {
      method: 'POST',
      body: JSON.stringify(settings)
    });
    setSaving(false);
    alert('Paramètres enregistrés!');
  };

  if (loading) return <div className={styles.loading}>Chargement...</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleArea}>
          <h1 className={styles.title}>Paramètres du Système</h1>
          <p className={styles.subtitle}>Configurez les informations de votre boutique et vos préférences.</p>
        </div>
        <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
          <Save size={20} />
          <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
        </button>
      </header>

      <div className={styles.grid}>
        {/* Shop Info Section */}
        <Card title="Identité de la Boutique" subtitle="Ces informations apparaîtront sur vos reçus." className={styles.sectionCard}>
          <div className={styles.form}>
            <div className={styles.inputGroup}>
              <label><Store size={16} /> Nom de la boutique</label>
              <input 
                type="text" 
                value={settings.shopName} 
                onChange={e => setSettings({...settings, shopName: e.target.value})} 
              />
            </div>
            <div className={styles.inputGroup}>
              <label><MapPin size={16} /> Adresse physique</label>
              <input 
                type="text" 
                value={settings.shopAddress} 
                onChange={e => setSettings({...settings, shopAddress: e.target.value})} 
              />
            </div>
            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label><PhoneCall size={16} /> Téléphone</label>
                <input 
                  type="text" 
                  value={settings.shopPhone} 
                  onChange={e => setSettings({...settings, shopPhone: e.target.value})} 
                />
              </div>
              <div className={styles.inputGroup}>
                <label><BadgeDollarSign size={16} /> Devise</label>
                <select 
                  value={settings.currency} 
                  onChange={e => setSettings({...settings, currency: e.target.value})}
                >
                  <option value="FCFA">FCFA</option>
                  <option value="USD">$ USD</option>
                  <option value="EUR">€ EUR</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Security / Admin Info Section */}
        <Card title="Compte Administrateur" subtitle="Gérer vos accès personnels." className={styles.sectionCard}>
          <div className={styles.adminInfo}>
            <div className={styles.profilePrev}>
              <div className={styles.avatar}><User size={32} /></div>
              <div className={styles.details}>
                <strong>Admin Principal</strong>
                <span>admin@gestion.com</span>
              </div>
              <div className={styles.roleBadge}><ShieldCheck size={14} /> ADMIN</div>
            </div>
            <button className={styles.outlineBtn}>Changer le mot de passe</button>
          </div>
        </Card>

        {/* Region & Preferences */}
        <Card title="Préférences Régionales" subtitle="Langue et format de date." className={styles.sectionCard}>
          <div className={styles.prefGroup}>
            <div className={styles.prefItem}>
              <div className={styles.prefLeft}>
                <Globe size={20} />
                <div className={styles.prefLabel}>
                  <strong>Langue du système</strong>
                  <span>Français (Afrique de l'Ouest)</span>
                </div>
              </div>
              <button className={styles.textBtn}>Modifier</button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
