import { useState, useEffect } from 'react';
import { getBooks, getCategories } from '../services/api';
import { ShoppingCart, Search, Image as ImageIcon, LogOut, User, X, Star, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star
        key={s}
        className={`w-4 h-4 ${
          s <= Math.round(rating)
            ? 'text-amber-400 fill-amber-400'
            : 'text-gray-200 fill-gray-200'
        }`}
      />
    ))}
    <span className="text-sm text-gray-500 ml-1">{rating?.toFixed(1)}</span>
  </div>
);

const StoreFront = () => {
  const [books, setBooks] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('customerIdentity');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);


  const fetchBooks = async () => {
    try {
      const res = await getBooks();
      setBooks(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchCategories();
    const savedCart = localStorage.getItem('storeCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('storeCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') setSelectedBook(null); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const addToCart = (book) => {
    if (!user) {
      navigate('/store/login');
      return;
    }
    const defaultQty = 1;
    const existing = cart.find(item => item.Id === book.Id);
    if (existing) {
      setCart(cart.map(item => item.Id === book.Id ? { ...item, Quantity: item.Quantity + defaultQty } : item));
    } else {
      setCart([...cart, { ...book, Quantity: defaultQty }]);
    }
  };

  const logout = () => {
    localStorage.removeItem('customerIdentity');
    setUser(null);
  };


  const removeFromCart = (bookId) => {
    setCart(cart.filter(item => item.Id !== bookId));
  };

  const filterBooks = books.filter(b => {
    const matchesSearch = b.Title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || b.Category?.Name === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  const totalItems = cart.reduce((sum, item) => sum + item.Quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.Price * item.Quantity, 0);

  const formatCurrency = (val) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-black text-indigo-600 tracking-tight">BookStore</h1>
          <div className="flex-1 max-w-xl mx-8 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm sách..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-full focus:bg-white focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                <div className="flex flex-col items-end">
                  <span className="text-gray-900 font-bold">{user.Name || user.Email.split('@')[0]}</span>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => navigate('/store/my-orders')} className="text-[10px] text-indigo-500 hover:underline">
                      Đơn hàng của tôi
                    </button>
                    <span className="text-gray-300">|</span>
                    <button onClick={logout} className="text-[10px] text-red-500 hover:underline flex items-center">
                      <LogOut className="w-3 h-3 mr-1" /> Đăng xuất
                    </button>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                  <User className="w-4 h-4" />
                </div>
              </div>
            ) : (
              <button 
                onClick={() => navigate('/store/login')} 
                className="text-sm font-bold text-indigo-600 hover:text-indigo-800"
              >
                Đăng nhập
              </button>
            )}
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{totalItems}</span>}
            </button>
          </div>
        </div>

      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h2 className="text-2xl font-black text-gray-900">Sách Nổi Bật</h2>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                !selectedCategory 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:border-indigo-200'
              }`}
            >
              Tất cả
            </button>
            {categories.map(cat => (
              <button
                key={cat.Id}
                onClick={() => setSelectedCategory(cat.Name)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat.Name 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                    : 'bg-white text-gray-600 border border-gray-100 hover:border-indigo-200'
                }`}
              >
                {cat.Name}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filterBooks.map(book => (
            <div
              key={book.Id}
              onClick={() => setSelectedBook(book)}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group flex flex-col cursor-pointer"
            >
              <div className="h-48 w-full bg-gray-100 flex items-center justify-center p-4 relative">
                {book.CoverImage && book.CoverImage.startsWith('data:image') ? (
                  <img src={book.CoverImage} alt={book.Title} className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <ImageIcon className="w-12 h-12 text-gray-300" />
                )}
                {book.Stock < 5 && book.Stock > 0 && <span className="absolute top-2 right-2 bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded-full">Sắp hết</span>}
                {book.Stock === 0 && <span className="absolute top-2 right-2 bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full">Hết hàng</span>}
              </div>
              <div className="p-4 flex flex-col flex-1 border-t border-gray-50">
                <span className="text-xs font-semibold text-indigo-600 mb-1">{book.Category?.Name || 'Khác'}</span>
                <h3 className="font-bold text-gray-800 leading-tight mb-1 line-clamp-2" title={book.Title}>{book.Title}</h3>
                <p className="text-sm text-gray-500 mb-2 truncate">{book.Author?.Name}</p>
                <div className="mt-auto flex items-end justify-between">
                  <span className="text-lg font-black text-gray-900">{formatCurrency(book.Price)}</span>
                </div>
                <button
                  disabled={book.Stock === 0}
                  onClick={(e) => { e.stopPropagation(); addToCart(book); }}
                  className="mt-4 w-full bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white disabled:bg-gray-100 disabled:text-gray-400 font-bold py-2 rounded-xl transition-colors"
                >
                  {book.Stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedBook && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-sm"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-white w-full sm:max-w-2xl sm:rounded-3xl shadow-2xl flex flex-col sm:flex-row overflow-hidden max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:w-56 bg-gray-50 flex items-center justify-center p-6 shrink-0">
              {selectedBook.CoverImage && selectedBook.CoverImage.startsWith('data:image') ? (
                <img src={selectedBook.CoverImage} alt={selectedBook.Title} className="max-h-60 sm:max-h-72 object-contain rounded-xl shadow-md" />
              ) : (
                <div className="w-32 h-44 bg-gray-200 rounded-xl flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-gray-400" />
                </div>
              )}
            </div>

            <div className="flex-1 p-6 overflow-y-auto">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">{selectedBook.Category?.Name || 'Khác'}</span>
                  <h2 className="text-xl font-black text-gray-900 mt-1 leading-tight">{selectedBook.Title}</h2>
                  <p className="text-sm text-gray-500 mt-1">{selectedBook.Author?.Name}</p>
                </div>
                <button onClick={() => setSelectedBook(null)} className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 shrink-0 ml-2">
                  <X className="w-5 h-5" />
                </button>
              </div>

            

              {selectedBook.Description && (
                <p className="text-sm text-gray-600 leading-relaxed mb-4 border-t border-gray-100 pt-4">{selectedBook.Description}</p>
              )}

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4 border-t border-gray-100 pt-4">
                {selectedBook.Publisher?.Name && <div><span className="font-semibold text-gray-700">NXB:</span> {selectedBook.Publisher.Name}</div>}
                {selectedBook.Pages > 0 && <div><span className="font-semibold text-gray-700">Số trang:</span> {selectedBook.Pages}</div>}
                {selectedBook.Language && <div><span className="font-semibold text-gray-700">Ngôn ngữ:</span> {selectedBook.Language}</div>}
                {selectedBook.Isbn && <div><span className="font-semibold text-gray-700">ISBN:</span> {selectedBook.Isbn}</div>}
                {selectedBook.PublishedDate && <div><span className="font-semibold text-gray-700">Xuất bản:</span> {new Date(selectedBook.PublishedDate).getFullYear()}</div>}
                <div>
                  <span className="font-semibold text-gray-700">Kho: </span>
                  {selectedBook.Stock > 0 ? <span className="text-green-600">{selectedBook.Stock} cuốn</span> : <span className="text-red-500">Hết hàng</span>}
                </div>
              </div>

              {selectedBook.Tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {selectedBook.Tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-medium">
                      <Tag className="w-2.5 h-2.5" />{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-2xl font-black text-indigo-600">{formatCurrency(selectedBook.Price)}</span>
                <button
                  disabled={selectedBook.Stock === 0}
                  onClick={() => { addToCart(selectedBook); setSelectedBook(null); }}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold px-6 py-2.5 rounded-xl transition-colors flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {selectedBook.Stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex justify-end backdrop-blur-sm">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-slide-left">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="text-lg font-bold flex items-center"><ShoppingCart className="w-5 h-5 mr-2"/> Giỏ hàng ({totalItems})</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-800">Đóng</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">Giỏ hàng trống</div>
              ) : (
                cart.map(item => (
                  <div key={item.Id} className="flex gap-4 border-b pb-4">
                    <div className="w-16 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                       {item.CoverImage && item.CoverImage.startsWith('data') ? <img src={item.CoverImage} className="max-h-full" alt=""/> : <ImageIcon className="w-6 h-6 text-gray-300"/>}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 line-clamp-1">{item.Title}</h4>
                      <p className="text-sm text-gray-500">{formatCurrency(item.Price)}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2 border rounded-full px-2 py-1 bg-gray-50">
                          <button className="text-gray-500 px-1 font-bold" onClick={() => {
                            if(item.Quantity > 1) setCart(cart.map(c => c.Id === item.Id ? {...c, Quantity: c.Quantity - 1} : c));
                          }}>-</button>
                          <span className="text-sm font-bold w-4 text-center">{item.Quantity}</span>
                          <button className="text-gray-500 px-1 font-bold" onClick={() => {
                            setCart(cart.map(c => c.Id === item.Id ? {...c, Quantity: c.Quantity + 1} : c));
                          }}>+</button>
                        </div>
                        <button onClick={() => removeFromCart(item.Id)} className="text-xs text-red-500 font-medium">Xóa</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                <div className="flex justify-between font-bold text-lg mb-4">
                  <span>Tổng tiền:</span>
                  <span className="text-indigo-600">{formatCurrency(totalPrice)}</span>
                </div>
                <button onClick={() => navigate('/store/checkout')} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg transition-colors">
                  Tiến hành Thanh toán
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreFront;
