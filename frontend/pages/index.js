import { useState, useEffect } from 'react';
import ClientList from '../components/ClientList';
import AddClientForm from '../components/AddClientForm';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [clients, setClients] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchClients = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/clients');
      const data = await response.json();
      setClients(data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleAddClient = async (clientData) => {
    try {
      const response = await fetch('http://localhost:3001/api/clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clientData),
      });

      if (response.ok) {
        await fetchClients();
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error adding client:', error);
    }
  };

  const handleDeleteClient = async (id) => {
    try {
      const response = await fetch(`http://localhost:3001/api/clients/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchClients();
      }
    } catch (error) {
      console.error('Error deleting client:', error);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Mini CRM</h1>

      <div className={styles.actions}>
        <button
          className={styles.addButton}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add Client'}
        </button>
      </div>

      {showForm && (
        <AddClientForm
          onSubmit={handleAddClient}
          onCancel={() => setShowForm(false)}
        />
      )}

      <ClientList
        clients={clients}
        onDelete={handleDeleteClient}
      />
    </div>
  );
}