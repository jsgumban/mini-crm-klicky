const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Initialize crm index for client tracking
let clientIndex = 0;
let clients = [];

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/clients', (req, res) => {
  res.json(clients);
});

app.post('/api/clients', (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }

  const newClient = {
    id: ++clientIndex,
    name,
    phone,
    createdAt: new Date().toISOString()
  };

  clients.push(newClient);
  res.status(201).json(newClient);
});

app.delete('/api/clients/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = clients.length;

  clients = clients.filter(client => client.id !== id);

  if (clients.length === initialLength) {
    return res.status(404).json({ error: 'Client not found' });
  }

  res.status(200).json({ message: 'Client deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});