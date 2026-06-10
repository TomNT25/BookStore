import { useState, useEffect } from 'react';
import { getBooks, createBook, updateBook, deleteBook, getAuthors, getCategories, getPublishers } from '../services/api';
import { Plus, Edit, Trash2, X, Image as ImageIcon } from 'lucide-react';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [publishers, setPublishers] = useState([]);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBook, setCurrentBook] = useState(null);
  
  // Form data
  const [formData, setFormData] = useState({
    Title: '', Isbn: '', Price: 0, Stock: 0, Description: '', 
    CoverImage: '', PublishedDate: new Date().toISOString().split('T')[0],
    Language: 'Tiếng Việt', Pages: 0, Rating: 0, ReviewCount: 0,
    Author: { Name: '' }, Category: { Name: '' }, Publisher: { Name: '' },
    Tags: []
  });

  const fetchBooks = async () => {
    try {
      const response = await getBooks();
      setBooks(response.data);
    } catch (error) {
      console.error("Lỗi lấy danh sách sách", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOtherData = async () => {
    try {
      const authRes = await getAuthors();
      const catRes = await getCategories();
      const pubRes = await getPublishers();
      setAuthors(authRes.data);
      setCategories(catRes.data);
      setPublishers(pubRes.data);
    } catch (error) {
      console.error("Lỗi lấy dữ liệu phụ", error);
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchOtherData();
  }, []);

  const openModal = (book = null) => {
    if (book) {
      setCurrentBook(book);
      setFormData({
        ...book,
        PublishedDate: book.PublishedDate ? book.PublishedDate.split('T')[0] : '',
        Tags: book.Tags || []
      });
    } else {
      setCurrentBook(null);
      setFormData({
        Title: '', Isbn: '', Price: 0, Stock: 0, Description: '', 
        CoverImage: '', PublishedDate: new Date().toISOString().split('T')[0],
        Language: 'Tiếng Việt', Pages: 0, Rating: 0, ReviewCount: 0,
        Author: { Name: '' }, Category: { Name: '' }, Publisher: { Name: '' },
        Tags: []
      });
    }
    setIsModalOpen(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Kích thước ảnh không được vượt quá 2MB để đảm bảo tối ưu CSDL");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, CoverImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        Price: Number(formData.Price),
        Stock: Number(formData.Stock),
        Pages: Number(formData.Pages),
        PublishedDate: new Date(formData.PublishedDate).toISOString()
      };

      if (currentBook) {
        await updateBook(currentBook.Id, payload);
      } else {
        await createBook(payload);
      }
      setIsModalOpen(false);
      fetchBooks();
    } catch (error) {
      console.error("Lỗi khi lưu sách", error);
      alert("Có lỗi xảy ra khi lưu!");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa cuốn sách này?")) {
      try {
        await deleteBook(id);
        fetchBooks();
      } catch (error) {
        console.error("Lỗi khi xóa", error);
      }
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Quản lý Sách</h2>
        <button onClick={() => openModal()} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="w-5 h-5 mr-2" /> Thêm sách mới
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex justify-center p-12"><div className="animate-spin h-8 w-8 border-b-2 border-indigo-600 rounded-full"></div></div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm uppercase border-b">
                <th className="p-4 w-16">Ảnh</th>
                <th className="p-4">Tên sách</th>
                <th className="p-4">Tác giả</th>
                <th className="p-4">Thể loại</th>
                <th className="p-4">Giá</th>
                <th className="p-4">Tồn kho</th>
                <th className="p-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {books.map((book) => (
                <tr key={book.Id} className="hover:bg-gray-50">
                  <td className="p-4">
                    {book.CoverImage && book.CoverImage.startsWith('data:image') ? (
                      <img src={book.CoverImage} alt="" className="w-10 h-10 object-cover rounded shadow-sm border border-gray-200" />
                    ) : (
                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-400 border border-gray-200">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                    )}
                  </td>
                  <td className="p-4 font-medium text-gray-800">{book.Title}</td>
                  <td className="p-4 text-gray-600">{book.Author?.Name}</td>
                  <td className="p-4 text-gray-600">
                    <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full text-xs">{book.Category?.Name}</span>
                  </td>
                  <td className="p-4 text-gray-800 font-medium">{formatCurrency(book.Price)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${book.Stock > 10 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {book.Stock}
                    </span>
                  </td>
                  <td className="p-4 flex justify-center space-x-2">
                    <button onClick={() => openModal(book)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(book.Id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{currentBook ? 'Sửa sách' : 'Thêm sách mới'}</h3>
              <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6 text-gray-500" /></button>
            </div>
            <form onSubmit={handleSave} className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Tên sách</label>
                <input required type="text" className="w-full border rounded p-2" value={formData.Title} onChange={e => setFormData({...formData, Title: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tác giả</label>
                <select required className="w-full border rounded p-2" value={formData.Author?.Name || ''} onChange={e => setFormData({...formData, Author: { Name: e.target.value }})}>
                  <option value="" disabled>-- Chọn tác giả --</option>
                  {authors.map(a => <option key={a.Id} value={a.Name}>{a.Name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Thể loại</label>
                <select required className="w-full border rounded p-2" value={formData.Category?.Name || ''} onChange={e => setFormData({...formData, Category: { Name: e.target.value }})}>
                  <option value="" disabled>-- Chọn thể loại --</option>
                  {categories.map(c => <option key={c.Id} value={c.Name}>{c.Name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Giá bán</label>
                <input required type="number" className="w-full border rounded p-2" value={formData.Price} onChange={e => setFormData({...formData, Price: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tồn kho</label>
                <input required type="number" className="w-full border rounded p-2" value={formData.Stock} onChange={e => setFormData({...formData, Stock: e.target.value})} />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Nhà xuất bản</label>
                <select className="w-full border rounded p-2" value={formData.Publisher?.Name || ''} onChange={e => setFormData({...formData, Publisher: { Name: e.target.value }})}>
                  <option value="">-- Chọn nhà xuất bản --</option>
                  {publishers.map(p => <option key={p.Id} value={p.Name}>{p.Name}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Tags (cách nhau bởi dấu phẩy)</label>
                <input 
                  type="text" 
                  placeholder="Ví dụ: kinh điển, bán chạy, viễn tưởng"
                  className="w-full border rounded p-2" 
                  value={formData.Tags?.join(', ') || ''} 
                  onChange={e => setFormData({...formData, Tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)})} 
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Ảnh bìa (Tải lên)</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full border rounded p-2 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                {formData.CoverImage && formData.CoverImage.startsWith('data:image') && (
                  <div className="mt-3 bg-gray-50 inline-block p-2 rounded-lg border">
                    <img src={formData.CoverImage} alt="Preview" className="h-32 object-contain rounded shadow-sm" />
                  </div>
                )}
              </div>
              <div className="col-span-2 flex justify-end mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 mr-2">Hủy</button>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Lưu lại</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Books;
