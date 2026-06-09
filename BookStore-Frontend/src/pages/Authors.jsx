import React, { useState, useEffect } from 'react';
import { getAuthors, createAuthor, updateAuthor, deleteAuthor } from '../services/api';
import { Plus, Edit, Trash2, X } from 'lucide-react';

const Authors = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentAuthor, setCurrentAuthor] = useState(null);
  const [formData, setFormData] = useState({ Name: '', Bio: '', Nationality: '', Email: '', BirthYear: 0, BooksCount: 0 });

  useEffect(() => { fetchAuthors(); }, []);

  const fetchAuthors = async () => {
    try {
      const res = await getAuthors();
      setAuthors(res.data);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const openModal = (author = null) => {
    if (author) {
      setCurrentAuthor(author);
      setFormData(author);
    } else {
      setCurrentAuthor(null);
      setFormData({ Name: '', Bio: '', Nationality: '', Email: '', BirthYear: 0, BooksCount: 0 });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        BirthYear: Number(formData.BirthYear),
        BooksCount: Number(formData.BooksCount)
      };
      if (currentAuthor) await updateAuthor(currentAuthor.Id, payload);
      else await createAuthor(payload);
      setIsModalOpen(false);
      fetchAuthors();
    } catch (e) { alert("Lỗi lưu"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa tác giả này?")) {
      await deleteAuthor(id);
      fetchAuthors();
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Tác giả</h2>
        <button onClick={() => openModal()} className="bg-indigo-600 text-white px-4 py-2 rounded flex"><Plus className="mr-2"/>Thêm</button>
      </div>

      <div className="bg-white p-4 shadow rounded">
        {loading ? <p>Đang tải...</p> : (
          <table className="w-full text-left">
            <thead><tr className="border-b"><th>Tên</th><th>Quốc tịch</th><th>Tiểu sử</th><th>Thao tác</th></tr></thead>
            <tbody>
              {authors.map(a => (
                <tr key={a.Id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{a.Name}</td>
                  <td>{a.Nationality}</td>
                  <td>{a.Bio}</td>
                  <td className="flex space-x-2 mt-2">
                    <button onClick={() => openModal(a)} className="text-blue-600"><Edit className="w-4 h-4"/></button>
                    <button onClick={() => handleDelete(a.Id)} className="text-red-600"><Trash2 className="w-4 h-4"/></button>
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
            <h3 className="text-xl mb-4">{currentAuthor ? 'Sửa' : 'Thêm'}</h3>
            <form onSubmit={handleSave}>
              <label>Tên</label>
              <input required className="w-full border p-2 mb-2" value={formData.Name} onChange={e=>setFormData({...formData, Name: e.target.value})} />
              <label>Quốc tịch</label>
              <input className="w-full border p-2 mb-2" value={formData.Nationality} onChange={e=>setFormData({...formData, Nationality: e.target.value})} />
              <label>Tiểu sử</label>
              <textarea className="w-full border p-2 mb-4" value={formData.Bio} onChange={e=>setFormData({...formData, Bio: e.target.value})} />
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

export default Authors;
