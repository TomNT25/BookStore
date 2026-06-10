import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOrdersByCustomerEmail } from '../services/api';
import { ArrowLeft, Package, RefreshCw } from 'lucide-react';

const statusConfig = {
  'pending': { label: 'Chờ xử lý', className: 'bg-yellow-100 text-yellow-800' },
  'confirmed': { label: 'Đã xác nhận', className: 'bg-blue-100 text-blue-800' },
  'Đang giao': { label: 'Đang giao', className: 'bg-blue-100 text-blue-800' },
  'shipped': { label: 'Đang giao', className: 'bg-blue-100 text-blue-800' },
  'Đã giao': { label: 'Đã giao', className: 'bg-green-100 text-green-800' },
  'delivered': { label: 'Đã giao', className: 'bg-green-100 text-green-800' },
  'Đã hủy': { label: 'Đã hủy', className: 'bg-red-100 text-red-800' },
  'cancelled': { label: 'Đã hủy', className: 'bg-red-100 text-red-800' },
};

const getStatusDisplay = (status) => {
  return statusConfig[status] || { label: status, className: 'bg-gray-100 text-gray-700' };
};

const MyOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const fetchOrders = useCallback(async (email) => {
    setLoading(true);
    try {
      const res = await getOrdersByCustomerEmail(email);
      setOrders(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem('customerIdentity');
    if (!savedUser) {
      navigate('/store/login');
      return;
    }
    const u = JSON.parse(savedUser);
    setUser(u);
    fetchOrders(u.Email);
  }, [navigate, fetchOrders]);

  const formatCurrency = (val) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/store')}
            className="flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-1" /> Quay lại Cửa hàng
          </button>
          <h1 className="text-lg font-bold text-gray-800">Đơn hàng của tôi</h1>
          <button
            onClick={() => user && fetchOrders(user.Email)}
            className="p-2 text-gray-500 hover:text-indigo-600 transition-colors"
            title="Làm mới"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="animate-spin w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-24">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium">Bạn chưa có đơn hàng nào</p>
            <button
              onClick={() => navigate('/store')}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
            >
              Mua sắm ngay
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const status = getStatusDisplay(order.Status);
              return (
                <div key={order.Id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs text-gray-400 font-mono">#{order.Id?.substring(0, 12)}...</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(order.CreatedAt).toLocaleDateString('vi-VN', {
                          day: '2-digit', month: '2-digit', year: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${status.className}`}>
                      {status.label}
                    </span>
                  </div>

                  <div className="border-t border-gray-50 pt-4 space-y-2">
                    {order.Items?.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-700">
                          {item.Title}
                          <span className="text-gray-400 ml-1">x{item.Quantity}</span>
                        </span>
                        <span className="font-medium text-gray-800">
                          {formatCurrency(item.UnitPrice * item.Quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tổng cộng</span>
                    <span className="text-lg font-black text-indigo-600">
                      {formatCurrency(order.TotalAmount)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyOrders;
