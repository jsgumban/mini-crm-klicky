import styles from '../styles/ClientList.module.css';

export default function ClientList({ clients, onDelete }) {
  if (!clients || clients.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No clients found. Add your first client to get started!</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2>Client List ({clients.length})</h2>
      <div className={styles.clientGrid}>
        {clients.map((client) => (
          <div key={client.id} className={styles.clientCard}>
            <div className={styles.clientInfo}>
              <h3>{client.name}</h3>
              <p className={styles.phone}>{client.phone}</p>
              <small className={styles.date}>
                Added: {new Date(client.createdAt).toLocaleDateString()}
              </small>
            </div>
            <button
              className={styles.deleteButton}
              onClick={() => onDelete(client.id)}
              title="Delete client"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}