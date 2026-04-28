import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Backend Schema එකට අනුව දත්ත සකස් කිරීම
    const newItem = { 
      name, 
      description, 
      price: Number(price), 
      discount: Number(discount) 
    };

    try {
      // ඔබ දැන් Backend එක රන් කරන Port 5002 එකම මෙහි භාවිතා කළ යුතුයි
      const res = await axios.post('http://127.0.0.1:5002/api/items', newItem);
      
      alert('✔️ Item Added Successfully!');
      console.log('Success:', res.data);
      
      // Form එක clear කිරීම
      setName(''); setDescription(''); setPrice(''); setDiscount('');
    } catch (err) {
      console.error('Error Details:', err);
      // සැබෑ Error එක බලාගැනීමට මෙය උපකාරී වේ
      alert('❌ Error: ' + (err.response?.data?.message || 'Connection Refused! Check Console.'));
    }
  };

  return (
    <div className="App">
      <h1>Item Manager</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: '0 auto' }}>
        <input type="text" placeholder="Item Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input type="number" placeholder="Discount" value={discount} onChange={(e) => setDiscount(e.target.value)} required />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}

export default App;