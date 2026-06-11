import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5151/api', // Port của lệnh `dotnet run`
});

export const getDashboardStats = () => api.get('/dashboard/stats');

export const getBooks = () => api.get('/books');
export const createBook = (data) => api.post('/books', data);
export const updateBook = (id, data) => api.put(`/books/${id}`, data);
export const deleteBook = (id) => api.delete(`/books/${id}`);

export const getCategories = () => api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

export const getAuthors = () => api.get('/authors');
export const createAuthor = (data) => api.post('/authors', data);
export const updateAuthor = (id, data) => api.put(`/authors/${id}`, data);
export const deleteAuthor = (id) => api.delete(`/authors/${id}`);

export const getCustomers = () => api.get('/customers');
export const createCustomer = (data) => api.post('/customers', data);
export const updateCustomer = (id, data) => api.put(`/customers/${id}`, data);
export const deleteCustomer = (id) => api.delete(`/customers/${id}`);

export const getPublishers = () => api.get('/publishers');
export const createPublisher = (data) => api.post('/publishers', data);
export const updatePublisher = (id, data) => api.put(`/publishers/${id}`, data);
export const deletePublisher = (id) => api.delete(`/publishers/${id}`);

export const getOrders = () => api.get('/orders');
export const getOrdersByCustomerEmail = (email) => api.get(`/orders/customer/${encodeURIComponent(email)}`);
export const createOrder = (data) => api.post('/orders', data);
export const updateOrder = (id, data) => api.put(`/orders/${id}`, data);
export const deleteOrder = (id) => api.delete(`/orders/${id}`);
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, `"${status}"`, {
  headers: { 'Content-Type': 'application/json' }
});

export const getCustomerSegmentation = () => api.get('/analysis/segmentation');

export const registerUser = (data) => api.post('/users/register', data);
export const loginUser = (data) => api.post('/users/login', data);

export default api;
