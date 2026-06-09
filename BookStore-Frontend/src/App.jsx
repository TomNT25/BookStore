import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Book, Users, ShoppingCart, Tags, Library, PenTool } from 'lucide-react';

// Import pages (we will create these next)
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Categories from './pages/Categories';
import Authors from './pages/Authors';
import Customers from './pages/Customers';
import Orders from './pages/Orders';

const SidebarItem = ({ icon: Icon, text, to }) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <Link to={to} className={`flex items-center px-6 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600' : ''}`}>
      <Icon className="w-5 h-5 mr-3" />
      <span className="font-medium">{text}</span>
    </Link>
  );
};

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="h-16 flex items-center px-6 border-b">
          <Book className="w-8 h-8 text-indigo-600 mr-2" />
          <h1 className="text-xl font-bold text-gray-800">BookStore Admin</h1>
        </div>
        <nav className="mt-6">
          <SidebarItem icon={LayoutDashboard} text="Dashboard" to="/" />
          <SidebarItem icon={Library} text="Sách" to="/books" />
          <SidebarItem icon={ShoppingCart} text="Đơn hàng" to="/orders" />
          <SidebarItem icon={Users} text="Khách hàng" to="/customers" />
          <SidebarItem icon={Tags} text="Thể loại" to="/categories" />
          <SidebarItem icon={PenTool} text="Tác giả" to="/authors" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8">
          <h2 className="text-xl font-semibold text-gray-800">Quản trị hệ thống</h2>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600">Admin User</span>
            <div className="w-8 h-8 rounded-full bg-indigo-100 ml-3 flex items-center justify-center text-indigo-600 font-bold">A</div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/books" element={<Books />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/authors" element={<Authors />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="*" element={<div className="text-center p-10"><h2 className="text-2xl font-bold text-gray-700">Trang đang xây dựng</h2></div>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
