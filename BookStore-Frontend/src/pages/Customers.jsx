import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, RefreshCw } from 'lucide-react';
import { getCustomers, createCustomer, updateCustomer, deleteCustomer, getCustomerSegmentation } from '../services/api';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [formData, setFormData] = useState({ 
    Name: '', Email: '', Phone: '', 
    Address: { street: '', ward: '', district: '', city: '' }, 
    TotalOrders: 0 
  });

  const [segmentation, setSegmentation] = useState({});
  const [analyzing, setAnalyzing] = useState(false);

  const fetchCustomers = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res.data);
      runAnalysis();
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const runAnalysis = async () => {
    setAnalyzing(true);
    try {
      const res = await getCustomerSegmentation();
      const segMap = {};
      res.data.forEach(item => {
        segMap[item.CustomerId] = item;
      });
      setSegmentation(segMap);
    } catch (err) {
      console.error("Lỗi phân tích cụm", err);
    } finally {
      setAnalyzing(false);
    }
  };

  useEffect(() => { fetchCustomers(); }, []);

  const openModal = (customer = null) => {
    if (customer) {
      setCurrentCustomer(customer);
      setFormData(customer);
    } else {
      setCurrentCustomer(null);
      setFormData({ 
        Name: '', Email: '', Phone: '', 
        Address: { Street: '', Ward: '', District: '', City: '' }, 
        TotalOrders: 0 
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = { 
        ...formData, 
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
        <div className="flex space-x-2">
          <button onClick={() => runAnalysis()} disabled={analyzing} className={`px-4 py-2 rounded flex items-center border ${analyzing ? 'bg-gray-100 text-gray-400' : 'bg-white text-indigo-600 border-indigo-600 hover:bg-indigo-50'}`}>
            <RefreshCw className={`w-4 h-4 mr-2 ${analyzing ? 'animate-spin' : ''}`} />
            {analyzing ? 'Đang phân tích...' : 'Phân tích K-Means'}
          </button>
          <button onClick={() => openModal()} className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center">
            <Plus className="w-5 h-5 mr-2"/> Thêm mới
          </button>
        </div>
      </div>

      <div className="bg-white p-4 shadow rounded overflow-x-auto">
        {loading ? <p>Đang tải...</p> : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-600 uppercase text-xs tracking-wider">
                <th className="py-3 px-4">Tên</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">SĐT</th>
                <th className="py-3 px-4">Địa chỉ</th>
                <th className="py-3 px-4">Phân loại (K-Means)</th>
                <th className="py-3 px-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.Id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-800">{c.Name}</td>
                  <td className="py-3 px-4 text-gray-600">{c.Email}</td>
                  <td className="py-3 px-4 text-gray-600">{c.Phone}</td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {c.Address ? `${c.Address.Street}, ${c.Address.Ward}, ${c.Address.District}, ${c.Address.City}` : 'N/A'}
                  </td>
                  <td className="py-3 px-4">
                    {segmentation[c.Id] ? (
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ring-1 ring-inset ${
                        segmentation[c.Id].ClusterColor === 'emerald' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' :
                        segmentation[c.Id].ClusterColor === 'blue' ? 'bg-blue-50 text-blue-700 ring-blue-600/20' :
                        'bg-amber-50 text-amber-700 ring-amber-600/20'
                      }`}>
                        {segmentation[c.Id].ClusterName}
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs italic">Chưa phân tích</span>
                    )}
                  </td>
                  <td className="py-3 px-4 flex justify-center space-x-2">
                    <button onClick={() => openModal(c)} className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit className="w-4 h-4"/></button>
                    <button onClick={() => handleDelete(c.Id)} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4"/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl max-w-lg w-full shadow-2xl">
            <h3 className="text-2xl font-black mb-6 text-gray-800">{currentCustomer ? 'Sửa thông tin' : 'Thêm khách hàng'}</h3>
            <form onSubmit={handleSave} className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Họ tên</label>
              <input required className="w-full border rounded-xl p-3 mb-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.Name} onChange={e=>setFormData({...formData, Name: e.target.value})} />
              <label className="text-sm font-bold text-gray-700">Email</label>
              <input required type="email" className="w-full border rounded-xl p-3 mb-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.Email} onChange={e=>setFormData({...formData, Email: e.target.value})} />
              <label className="text-sm font-bold text-gray-700">SĐT</label>
              <input className="w-full border rounded-xl p-3 mb-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.Phone} onChange={e=>setFormData({...formData, Phone: e.target.value})} />
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-sm font-bold text-gray-700">Đường</label>
                  <input className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.Address.Street} onChange={e=>setFormData({...formData, Address: { ...formData.Address, Street: e.target.value }})} />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Phường/Xã</label>
                  <input className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.Address.Ward} onChange={e=>setFormData({...formData, Address: { ...formData.Address, Ward: e.target.value }})} />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Quận/Huyện</label>
                  <input className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.Address.District} onChange={e=>setFormData({...formData, Address: { ...formData.Address, District: e.target.value }})} />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Thành phố</label>
                  <input className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.Address.City} onChange={e=>setFormData({...formData, Address: { ...formData.Address, City: e.target.value }})} />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={()=>setIsModalOpen(false)} className="px-6 py-3 font-bold text-gray-500 hover:text-gray-700 transition-colors">Hủy</button>
                <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">Lưu thay đổi</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
