import React, { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus, deleteOrder, updateOrder } from '../services/api';
import { Edit, Trash2, X } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Status modal
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  const fetchOrders = async () => {
    try {
      const res = await getOrders();
      setOrders(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Đã giao': return 'bg-green-100 text-green-800';
      case 'Đang giao': return 'bg-blue-100 text-blue-800';
      case 'Đã hủy': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800'; // Chờ xử lý
    }
  };

  const openStatusModal = (order) => {
    setCurrentOrder(order);
    setNewStatus(order.Status);
    setIsStatusModalOpen(true);
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    try {
      await updateOrderStatus(currentOrder.Id, newStatus);
      setIsStatusModalOpen(false);
      fetchOrders();
    } catch (e) { alert("Lỗi cập nhật"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa đơn hàng này? Việc này sẽ mất dữ liệu vĩnh viễn.")) {
      await deleteOrder(id);
      fetchOrders();
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Đơn hàng</h2>
      </div>

      <div className="bg-white p-4 shadow rounded overflow-x-auto">
        {loading ? <p>Đang tải...</p> : (
          <table className="w-full text-left">
            <thead><tr className="border-b"><th>Mã ĐH</th><th>Ngày tạo</th><th>Khách hàng</th><th>Tổng tiền</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.Id} className="border-b hover:bg-gray-50">
                  <td className="py-3 text-xs font-mono text-gray-500">{o.Id.substring(0, 8)}...</td>
                  <td>{new Date(o.CreatedAt).toLocaleDateString('vi-VN')}</td>
                  <td className="font-medium">{o.Customer?.Email || o.Customer?.Name || 'Khách vãng lai'}</td>
                  <td className="font-bold text-gray-800">{formatCurrency(o.TotalAmount)}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(o.Status)}`}>
                      {o.Status}
                    </span>
                  </td>
                  <td className="flex space-x-2 mt-2">
                    <button onClick={() => openStatusModal(o)} className="text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs hover:bg-blue-100">Cập nhật trạng thái</button>
                    <button onClick={() => handleDelete(o.Id)} className="text-red-600 p-1"><Trash2 className="w-4 h-4"/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isStatusModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded max-w-sm w-full">
            <h3 className="text-xl mb-4">Cập nhật Trạng thái</h3>
            <form onSubmit={handleUpdateStatus}>
              <select className="w-full border p-2 mb-4" value={newStatus} onChange={e=>setNewStatus(e.target.value)}>
                <option value="Chờ xử lý">Chờ xử lý</option>
                <option value="Đang giao">Đang giao</option>
                <option value="Đã giao">Đã giao</option>
                <option value="Đã hủy">Đã hủy</option>
              </select>
              <div className="flex justify-end">
                <button type="button" onClick={()=>setIsStatusModalOpen(false)} className="mr-4">Hủy</button>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Cập nhật</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
