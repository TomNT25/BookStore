import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCustomers, createCustomer, createOrder } from '../services/api';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({
    Name: '', Email: '', Phone: '',
    Street: '', Ward: '', District: '', City: '', PaymentMethod: 'COD'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('storeCart');
    const savedUser = localStorage.getItem('customerIdentity');
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    } else {
      navigate('/store');
    }

    if (savedUser) {
      const u = JSON.parse(savedUser);
      setFormData(prev => ({
        ...prev,
        Name: u.Name || '',
        Email: u.Email || '',
        Phone: u.Phone || '',
        Street: u.Address?.street || '',
        Ward: u.Address?.ward || '',
        District: u.Address?.district || '',
        City: u.Address?.city || ''
      }));
    } else {
      navigate('/store/login');
    }
  }, [navigate]);


  const totalPrice = cart.reduce((sum, item) => sum + item.Price * item.Quantity, 0);
  const formatCurrency = (val) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(cart.length === 0) return;
    setLoading(true);

    try {
      // 1. Quản lý Khách hàng (Data Mining cần customer in DB)
      const custRes = await getCustomers();
      const existingCustomer = custRes.data.find(c => c.Email.toLowerCase() === formData.Email.toLowerCase() || c.Phone === formData.Phone);
      
      let customerData = {
        Name: formData.Name,
        Email: formData.Email,
        Phone: formData.Phone
      };

      if (!existingCustomer) {
        // Tạo KH mới
        await createCustomer({
          Name: formData.Name,
          Email: formData.Email,
          Phone: formData.Phone,
          Address: { street: formData.Street, ward: formData.Ward, district: formData.District, city: formData.City },
          LoyaltyPoints: 0,
          TotalOrders: 1
        });
      }

      // 2. Tạo Đơn hàng
      const orderPayload = {
        OrderCode: `ORD${Math.floor(Math.random() * 100000)}`,
        Customer: customerData,
        Items: cart.map(item => ({
          Title: item.Title,
          Quantity: item.Quantity,
          UnitPrice: item.Price
        })),
        TotalAmount: totalPrice,
        Status: 'pending',
        CreatedAt: new Date().toISOString(),
        ShippingAddress: {
          Street: formData.Street,
          Ward: formData.Ward,
          District: formData.District,
          City: formData.City
        },
        PaymentMethod: formData.PaymentMethod
      };

      await createOrder(orderPayload);
      
      // Hoàn tất
      localStorage.removeItem('storeCart');
      setCart([]);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert("Đã xảy ra lỗi khi tạo đơn hàng!");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-lg max-w-md w-full">
          <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto mb-6" />
          <h2 className="text-3xl font-black text-gray-800 mb-2">Thành công!</h2>
          <p className="text-gray-500 mb-8">Đơn hàng của bạn đã được đặt thành công. Chúng tôi sẽ sớm liên hệ để giao hàng.</p>
          <button onClick={() => navigate('/store')} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors">
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans py-8">
      <div className="max-w-5xl mx-auto px-4 w-full">
        <button onClick={() => navigate('/store')} className="flex items-center text-indigo-600 font-semibold mb-6 hover:text-indigo-800 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-1" /> Quay lại Cửa hàng
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="flex-1 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Thông tin giao hàng</h2>
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Họ và tên</label>
                  <input required value={formData.Name} onChange={e=>setFormData({...formData, Name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Số điện thoại</label>
                  <input required value={formData.Phone} onChange={e=>setFormData({...formData, Phone: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Email (để tích điểm)</label>
                  <input readOnly disabled required type="email" value={formData.Email} onChange={e=>setFormData({...formData, Email: e.target.value})} className="w-full bg-gray-100 border border-gray-200 rounded-xl p-3 text-gray-500 cursor-not-allowed" />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Địa chỉ chi tiết (Số nhà, đường)</label>
                  <input required value={formData.Street} onChange={e=>setFormData({...formData, Street: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Phường/Xã</label>
                  <input required value={formData.Ward} onChange={e=>setFormData({...formData, Ward: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Quận/Huyện</label>
                  <input required value={formData.District} onChange={e=>setFormData({...formData, District: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Tỉnh/Thành phố</label>
                  <input required value={formData.City} onChange={e=>setFormData({...formData, City: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
                </div>
                <div className="col-span-2 mt-4">
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Phương thức thanh toán</label>
                  <div className="flex items-center space-x-3 p-4 border border-indigo-200 bg-indigo-50/50 rounded-xl">
                    <input type="radio" checked readOnly className="w-5 h-5 text-indigo-600" />
                    <span className="font-medium text-indigo-900">Thanh toán khi nhận hàng (COD)</span>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Cart Summary */}
          <div className="lg:w-96">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Tóm tắt đơn hàng</h3>
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.Id} className="flex justify-between text-sm">
                    <div className="flex-1 pr-4">
                      <span className="font-semibold text-gray-800 line-clamp-1">{item.Title}</span>
                      <span className="text-gray-500">SL: {item.Quantity}</span>
                    </div>
                    <span className="font-medium">{formatCurrency(item.Price * item.Quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-500">Phí giao hàng</span>
                  <span className="font-medium text-emerald-600">Miễn phí</span>
                </div>
                <div className="flex justify-between items-center text-xl font-black text-gray-800">
                  <span>Tổng cộng</span>
                  <span className="text-indigo-600">{formatCurrency(totalPrice)}</span>
                </div>
              </div>
              <button 
                type="submit" 
                form="checkout-form"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-200 transition-all text-lg flex items-center justify-center"
              >
                {loading ? <span className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-2"></span> : null}
                {loading ? 'Đang xử lý...' : 'Xác nhận Đặt hàng'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
