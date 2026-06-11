import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api, { createCustomer } from '../services/api';
import { User, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    Name: '',
    Email: '',
    Phone: '',
    Street: '',
    Ward: '',
    District: '',
    City: '',
    Password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userPayload = {
        Username: formData.Email,
        Password: formData.Password,
        Role: 'customer'
      };
      
      const userRes = await api.post('/users/register', userPayload);
      const newUser = userRes.data;

      const customerPayload = {
        Name: formData.Name,
        Email: formData.Email,
        Phone: formData.Phone,
        Address: {
          Street: formData.Street,
          Ward: formData.Ward,
          District: formData.District,
          City: formData.City
        },
        LoyaltyPoints: 0,
        TotalOrders: 0,
        UserId: newUser.Id
      };

      const createRes = await createCustomer(customerPayload);
      const newCustomer = createRes.data;

      await api.put(`/users/${newUser.Id}`, {
        ...newUser,
        CustomerId: newCustomer.Id
      });
      
      localStorage.setItem('customerIdentity', JSON.stringify({
        ...customerPayload,
        Id: newCustomer.Id 
      }));

      alert("Đăng ký tài khoản thành công!");
      navigate('/store');
    } catch (err) {
      console.error(err);
      alert("Lỗi khi đăng ký tài khoản!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 bg-indigo-600 text-white relative">
          <Link to="/store/login" className="absolute left-6 top-6 text-indigo-100 hover:text-white transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="text-center mt-4">
            <h2 className="text-3xl font-black mb-2">Tạo Tài Khoản</h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center">
                <User className="w-4 h-4 mr-1 text-indigo-500" /> Họ và tên
              </label>
              <input required value={formData.Name} onChange={e=>setFormData({...formData, Name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center">
                <Mail className="w-4 h-4 mr-1 text-indigo-500" /> Email
              </label>
              <input required type="email" value={formData.Email} onChange={e=>setFormData({...formData, Email: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center">
                <Phone className="w-4 h-4 mr-1 text-indigo-500" /> Số điện thoại
              </label>
              <input required value={formData.Phone} onChange={e=>setFormData({...formData, Phone: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center">
                <MapPin className="w-4 h-4 mr-1 text-indigo-500" /> Địa chỉ chi tiết
              </label>
              <input required placeholder="Số nhà, tên đường..." value={formData.Street} onChange={e=>setFormData({...formData, Street: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Phường/Xã</label>
              <input required value={formData.Ward} onChange={e=>setFormData({...formData, Ward: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Quận/Huyện</label>
              <input required value={formData.District} onChange={e=>setFormData({...formData, District: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Mật khẩu</label>
              <input required type="password" value={formData.Password} onChange={e=>setFormData({...formData, Password: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg mt-4 transition-all flex items-center justify-center"
          >
            {loading ? <span className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-2"></span> : "Đăng Ký Tài Khoản"}
          </button>
        </form>
        
        <div className="p-8 border-t border-gray-50 text-center">
          <p className="text-gray-500 text-sm">
            Đã có tài khoản? <Link to="/store/login" className="text-indigo-600 font-bold hover:underline">Đăng nhập</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
