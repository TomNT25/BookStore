import React, { useState, useEffect } from 'react';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../services/api';
import { Plus, Edit, Trash2, X } from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [formData, setFormData] = useState({ Name: '', Description: '', Slug: '', Icon: '' });

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const openModal = (category = null) => {
    if (category) {
      setCurrentCategory(category);
      setFormData(category);
    } else {
      setCurrentCategory(null);
      setFormData({ Name: '', Description: '', Slug: '', Icon: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (currentCategory) await updateCategory(currentCategory.Id, formData);
      else await createCategory(formData);
      setIsModalOpen(false);
      fetchCategories();
    } catch (e) { alert("Lỗi lưu"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa thể loại này?")) {
      await deleteCategory(id);
      fetchCategories();
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Thể loại sách</h2>
        <button onClick={() => openModal()} className="bg-indigo-600 text-white px-4 py-2 rounded flex"><Plus className="mr-2"/>Thêm</button>
      </div>

      <div className="bg-white p-4 shadow rounded">
        {loading ? <p>Đang tải...</p> : (
          <table className="w-full text-left">
            <thead><tr className="border-b"><th>Tên thể loại</th><th>Mô tả</th><th>Thao tác</th></tr></thead>
            <tbody>
              {categories.map(c => (
                <tr key={c.Id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{c.Name}</td>
                  <td>{c.Description}</td>
                  <td className="flex space-x-2 mt-2">
                    <button onClick={() => openModal(c)} className="text-blue-600"><Edit className="w-4 h-4"/></button>
                    <button onClick={() => handleDelete(c.Id)} className="text-red-600"><Trash2 className="w-4 h-4"/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded max-w-md w-full">
            <h3 className="text-xl mb-4">{currentCategory ? 'Sửa' : 'Thêm'}</h3>
            <form onSubmit={handleSave}>
              <label>Tên</label>
              <input required className="w-full border p-2 mb-4" value={formData.Name} onChange={e=>setFormData({...formData, Name: e.target.value})} />
              <label>Mô tả</label>
              <textarea className="w-full border p-2 mb-4" value={formData.Description} onChange={e=>setFormData({...formData, Description: e.target.value})} />
              <div className="flex justify-end">
                <button type="button" onClick={()=>setIsModalOpen(false)} className="mr-4">Hủy</button>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Lưu</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Categories;
