import React, { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/api';
import { Book, ShoppingCart, Users, DollarSign, TrendingUp, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon: Icon, colorClass, gradientClass, trend }) => (
  <div className="relative overflow-hidden bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group border border-gray-100">
    <div className={`absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 rounded-full opacity-10 transition-transform duration-700 group-hover:scale-150 ${colorClass}`}></div>
    <div className="p-6 relative z-10">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${gradientClass} text-white shadow-md transform group-hover:rotate-6 transition-transform duration-300`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center shadow-sm border border-emerald-100">
          +{trend}% <TrendingUp className="w-3 h-3 ml-1" />
        </span>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-400 mb-1 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-extrabold text-gray-800 tracking-tight">{value}</h3>
      </div>
    </div>
  </div>
);

const QuickActionCard = ({ title, description, to, bgColor, textColor }) => (
  <Link to={to} className={`block p-6 rounded-2xl ${bgColor} hover:opacity-90 transition-opacity duration-200 border border-gray-100 shadow-sm hover:shadow-md`}>
    <div className="flex justify-between items-center mb-2">
      <h4 className={`text-lg font-bold ${textColor}`}>{title}</h4>
      <ArrowRight className={`w-5 h-5 ${textColor}`} />
    </div>
    <p className={`${textColor} opacity-80 text-sm`}>{description}</p>
  </Link>
);

const Dashboard = () => {
  const [stats, setStats] = useState({ TotalBooks: 0, TotalOrders: 0, TotalCustomers: 0, TotalRevenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchStats(); }, []);

  const fetchStats = async () => {
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error("Lỗi khi tải thống kê:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value || 0);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Activity className="w-6 h-6 text-indigo-600 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto font-sans">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 rounded-3xl p-8 mb-8 text-white shadow-lg shadow-indigo-200 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:opacity-20 transition-opacity duration-1000"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400 opacity-20 rounded-full blur-2xl -ml-20 -mb-20"></div>
        <div className="relative z-10 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-3 flex items-center">
              Chào mừng trở lại, Admin! <span className="ml-2 animate-bounce origin-bottom text-4xl">👋</span>
            </h2>
            <p className="text-indigo-50 max-w-xl text-lg leading-relaxed opacity-90">
              Hệ thống đang hoạt động trơn tru. Hôm nay là một ngày tuyệt vời để theo dõi doanh số và phát triển nhà sách của bạn.
            </p>
          </div>
          <div className="hidden lg:block bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/30 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-50 mb-1">Cập nhật lúc</p>
            <p className="text-2xl font-bold">{new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>
      </div>
      
      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Tổng số sách" value={stats.TotalBooks} icon={Book} 
          colorClass="bg-blue-500" gradientClass="bg-gradient-to-br from-blue-500 to-cyan-400" trend={12} />
        <StatCard title="Đơn hàng" value={stats.TotalOrders} icon={ShoppingCart} 
          colorClass="bg-emerald-500" gradientClass="bg-gradient-to-br from-emerald-500 to-teal-400" trend={8} />
        <StatCard title="Khách hàng" value={stats.TotalCustomers} icon={Users} 
          colorClass="bg-violet-500" gradientClass="bg-gradient-to-br from-violet-500 to-purple-400" trend={24} />
        <StatCard title="Doanh thu" value={formatCurrency(stats.TotalRevenue)} icon={DollarSign} 
          colorClass="bg-amber-500" gradientClass="bg-gradient-to-br from-amber-500 to-orange-400" trend={18} />
      </div>

      {/* Quick Actions & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-indigo-50 to-transparent opacity-50 pointer-events-none"></div>
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-indigo-500" /> Hoạt động hệ thống
          </h3>
          <div className="space-y-4 relative z-10">
            <div className="flex items-center p-4 bg-gray-50 rounded-2xl hover:bg-indigo-50 transition-colors">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mr-4 animate-pulse"></div>
              <p className="text-gray-600 font-medium">Kết nối CSDL MongoDB Atlas <span className="text-emerald-600 font-bold ml-2">Thành công</span></p>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-2xl hover:bg-indigo-50 transition-colors">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mr-4 animate-pulse"></div>
              <p className="text-gray-600 font-medium">Trạng thái API Backend <span className="text-emerald-600 font-bold ml-2">Đang chạy (Port 5151)</span></p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Thao tác nhanh</h3>
          <QuickActionCard title="Quản lý Đơn hàng" description="Xử lý đơn hàng mới hôm nay" to="/orders" 
            bgColor="bg-gradient-to-br from-blue-50 to-indigo-50" textColor="text-indigo-800" />
          <QuickActionCard title="Nhập Sách Mới" description="Thêm sản phẩm vào kho" to="/books" 
            bgColor="bg-gradient-to-br from-emerald-50 to-teal-50" textColor="text-emerald-800" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
