import axios from 'axios';

const API = axios.create({
 baseURL: 'http://localhost:5001/api',
});

export const getItems = () => API.get('/items');
export const addItem = (data) => {return API.post('/items', {
    name: data.name,
    description: data.description,
    price: data.price,        // ✅ added
    discount: data.discount  // ✅ added
  });
};

export const deleteItem = (id) => API.delete(`/items/${id}`);
export const updateItem = (id, data) => {return API.put(`/items/${id}`, {
    name: data.name,
    description: data.description,
    price: data.price,        // ✅ added
    discount: data.discount  // ✅ added
  });
};