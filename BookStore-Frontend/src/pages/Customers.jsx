import React, { useState, useEffect } from 'react';
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from '../services/api';
import { Plus, Edit, Trash2, X } from 'lucide-react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [formData, setFormData] = useState({ 
    Name: '', Email: '', Phone: '', 
    Address: { street: '', ward: '', district: '', city: '' }, 
    LoyaltyPoints: 0, TotalOrders: 0 
  });

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res.data);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const openModal = (customer = null) => {
    if (customer) {
      setCurrentCustomer(customer);
      setFormData(customer);
    } else {
      setCurrentCustomer(null);
      setFormData({ 
        Name: '', Email: '', Phone: '', 
        Address: { street: '', ward: '', district: '', city: '' }, 
        LoyaltyPoints: 0, TotalOrders: 0 
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = { 
        ...formData, 
        LoyaltyPoints: Number(formData.LoyaltyPoints),
        TotalOrders: Number(formData.TotalOrders)
      };
      if (currentCustomer) await updateCustomer(currentCustomer.Id, payload);
      else await createCustomer(payload);
      setIsModalOpen(false);
      fetchCustomers();
    } catch (e) { alert("Lỗi lưu"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa khách hàng này?")) {
      await deleteCustomer(id);
      fetchCustomers();
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Khách hàng</h2>
        <button onClick={() => openModal()} className="bg-indigo-600 text-white px-4 py-2 rounded flex"><Plus className="mr-2"/>Thêm</button>
      </div>

      <div className="bg-white p-4 shadow rounded overflow-x-auto">
        {loading ? <p>Đang tải...</p> : (
          <table className="w-full text-left">
            <thead><tr className="border-b"><th>Tên</th><th>Email</th><th>SĐT</th><th>Điểm thưởng</th><th>Thao tác</th></tr></thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.Id} className="border-b hover:bg-gray-50">
                  <td className="py-3 font-medium">{c.Name}</td>
                  <td>{c.Email}</td>
                  <td>{c.Phone}</td>
                  <td><span className="text-yellow-600 font-bold">{c.LoyaltyPoints}</span></td>
                  <td className="flex space-x-2 mt-2">
                    <button onClick={() => openModal(c)} className="text-blue-600"><Edit className="w-4 h-4"/></button>
                    <button onClick={() => handleDelete(c.Id)} className="text-red-600"><Trash2 className="w-4 h-4"/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded max-w-md w-full">
            <h3 className="text-xl mb-4">{currentCustomer ? 'Sửa' : 'Thêm'}</h3>
            <form onSubmit={handleSave}>
              <label>Họ tên</label>
              <input required className="w-full border p-2 mb-2" value={formData.Name} onChange={e=>setFormData({...formData, Name: e.target.value})} />
              <label>Email</label>
              <input required type="email" className="w-full border p-2 mb-2" value={formData.Email} onChange={e=>setFormData({...formData, Email: e.target.value})} />
              <label>SĐT</label>
              <input className="w-full border p-2 mb-2" value={formData.Phone} onChange={e=>setFormData({...formData, Phone: e.target.value})} />
              <label>Địa chỉ (Thành phố)</label>
              <input className="w-full border p-2 mb-2" value={formData.Address.city} onChange={e=>setFormData({...formData, Address: { ...formData.Address, city: e.target.value }})} />
              <label>Điểm thưởng</label>
              <input type="number" className="w-full border p-2 mb-4" value={formData.LoyaltyPoints} onChange={e=>setFormData({...formData, LoyaltyPoints: e.target.value})} />
              <div className="flex justify-end">
                <button type="button" onClick={()=>setIsModalOpen(false)} className="mr-4">Hủy</button>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Lưu</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
