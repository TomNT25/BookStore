import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCustomers } from '../services/api';
import { Mail, ArrowRight, UserCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (email.toLowerCase() === 'admin@gmail.com') {
      localStorage.setItem('adminToken', 'dummy-admin-token');
      navigate('/');
      return;
    }

    try {
      const res = await getCustomers();
      const customer = res.data.find(c => c.Email.toLowerCase() === email.toLowerCase());

      if (customer) {
        localStorage.setItem('customerIdentity', JSON.stringify({
          Name: customer.Name,
          Email: customer.Email,
          Phone: customer.Phone,
          Address: customer.Address,
          Id: customer.Id
        }));
      } else {
        localStorage.setItem('customerIdentity', JSON.stringify({
          Email: email,
          isNew: true
        }));
      }

      navigate('/store');
    } catch (err) {
      console.error(err);
      alert("Lỗi khi xác thực email!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-gray-100">
        <div className="text-center mb-8">
          <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <UserCircle className="w-10 h-10 text-indigo-600" />
          </div>
          <h2 className="text-3xl font-black text-gray-800">Chào mừng!</h2>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Địa chỉ Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                required
                type="email"
                placeholder="vi-du@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center group"
          >
            {loading ? (
              <span className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-2"></span>
            ) : (
              <>
                Tiếp tục mua hàng
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Chưa có tài khoản? <Link to="/store/register" className="text-indigo-600 font-bold hover:underline">Đăng ký ngay</Link>
          </p>
        </div>
       
      </div>
    </div>
  );
};


export default Login;
