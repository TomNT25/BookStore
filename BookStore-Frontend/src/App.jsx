import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate, Outlet, Navigate } from 'react-router-dom';
import { LayoutDashboard, Book, Users, ShoppingCart, Tags, Library, PenTool, LogOut } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Categories from './pages/Categories';
import Authors from './pages/Authors';
import Customers from './pages/Customers';
import Orders from './pages/Orders';
import AdminLogin from './pages/AdminLogin';
import AdminProtectedRoute from './components/AdminProtectedRoute';

import StoreFront from './pages/StoreFront';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import MyOrders from './pages/MyOrders';

const SidebarItem = ({ icon: Icon, text, to }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className={`flex items-center px-6 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600' : ''}`}>
      <Icon className="w-5 h-5 mr-3" />
      <span className="font-medium">{text}</span>
    </Link>
  );
};

const AdminLayout = () => {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="h-16 flex items-center px-6 border-b">
          <Book className="w-8 h-8 text-indigo-600 mr-2" />
          <h1 className="text-xl font-bold text-gray-800">BookStore Admin</h1>
        </div>
        <nav className="mt-6">
          <SidebarItem icon={LayoutDashboard} text="Dashboard" to="/admin" />
          <SidebarItem icon={Library} text="Sách" to="/admin/books" />
          <SidebarItem icon={ShoppingCart} text="Đơn hàng" to="/admin/orders" />
          <SidebarItem icon={Users} text="Khách hàng" to="/admin/customers" />
          <SidebarItem icon={Tags} text="Thể loại" to="/admin/categories" />
          <SidebarItem icon={PenTool} text="Tác giả" to="/admin/authors" />
          
          <div className="mt-8 pt-8 border-t border-gray-200">
            <button 
              onClick={() => {
                localStorage.removeItem('adminToken');
                navigate('/store');
              }}
              className="flex items-center px-6 py-3 text-red-600 hover:bg-red-50 w-full transition-colors"
            >
              <LogOut className="w-5 h-5 mr-3" />
              <span className="font-medium">Đăng xuất</span>
            </button>
          </div>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8">
          <h2 className="text-xl font-semibold text-gray-800">Quản trị hệ thống</h2>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600">Admin User</span>
            <div className="w-8 h-8 rounded-full bg-indigo-100 ml-3 flex items-center justify-center text-indigo-600 font-bold">A</div>
          </div>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/store" replace />} />

        {/* Public Routes */}
        <Route path="/store" element={<StoreFront />} />
        <Route path="/store/login" element={<Login />} />
        <Route path="/store/register" element={<Register />} />
        <Route path="/store/checkout" element={<Checkout />} />
        <Route path="/store/my-orders" element={<MyOrders />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        <Route path="/admin" element={<AdminProtectedRoute><AdminLayout /></AdminProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="books" element={<Books />} />
          <Route path="categories" element={<Categories />} />
          <Route path="authors" element={<Authors />} />
          <Route path="customers" element={<Customers />} />
          <Route path="orders" element={<Orders />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
