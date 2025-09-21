import { useState } from 'react';
import styles from '../styles/AddClientForm.module.css';

export default function AddClientForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (!/^\d+$/.test(formData.phone.trim())) {
      alert('Phone number must contain only numbers');
      return;
    }

    onSubmit(formData);
    setFormData({ name: '', phone: '' });
  };

  return (
    <div className={styles.formContainer}>
      <h3>Add New Client</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter client name"
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">Phone:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number (numbers only)"
            pattern="[0-9]+"
            required
          />
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.submitButton}>
            Add Client
          </button>
          <button
            type="button"
            onClick={onCancel}
            className={styles.cancelButton}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}