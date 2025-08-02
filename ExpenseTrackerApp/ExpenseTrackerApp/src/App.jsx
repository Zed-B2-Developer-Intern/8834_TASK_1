
import React, { useState } from 'react';
import { TextField, Button, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import './App.css';

const categories = ['Food', 'Transport', 'Shopping', 'Utilities', 'Other'];

export default function App() {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState('');

  const handleAdd = () => {
    if (!amount || !category || !date) return alert('Please fill all fields');
    setExpenses([...expenses, { id: Date.now(), amount, category, date }]);
    setAmount('');
    setCategory('');
    setDate('');
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const filteredExpenses = filter ? expenses.filter(e => e.category === filter) : expenses;

  return (
    <div className="container">
      <h2>Expense Tracker</h2>
      <div className="form">
        <TextField
          type="number"
          label="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          size="small"
        />
        <FormControl size="small">
          <InputLabel>Category</InputLabel>
          <Select value={category} onChange={(e) => setCategory(e.target.value)} label="Category">
            {categories.map(cat => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          type="date"
          label="Date"
          InputLabelProps={{ shrink: true }}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          size="small"
        />
        <Button variant="contained" onClick={handleAdd}>Add</Button>
      </div>

      <FormControl fullWidth size="small" style={{ margin: '16px 0' }}>
        <InputLabel>Filter by Category</InputLabel>
        <Select value={filter} onChange={(e) => setFilter(e.target.value)} label="Filter by Category">
          <MenuItem value="">All</MenuItem>
          {categories.map(cat => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <ul className="expense-list">
        {filteredExpenses.map((exp) => (
          <li key={exp.id}>
            ₹{exp.amount} - {exp.category} on {exp.date}
            <Button variant="text" color="error" onClick={() => handleDelete(exp.id)}>Delete</Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
