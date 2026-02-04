import { useState } from 'react';
import { useNavigate } from 'react-router';
import { addFilmApi } from '../service/addService.jsx';
import { Link } from 'react-router';

function Tambah() {
  const [newFilm, setNewFilm] = useState({ judul: '', rilis: '', deskripsi: '', image: null });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await addFilmApi(newFilm);
    if (result) {
      navigate('/'); 
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4 text-center">Tambah Film Baru</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Judul Film</label>
            <input type="text" className="form-control" required 
              onChange={e => setNewFilm({...newFilm, judul: e.target.value})} />
          </div>
          <div className="mb-3">
            <label className="form-label">Tahun Rilis</label>
            <input type="text" className="form-control" required 
              onChange={e => setNewFilm({...newFilm, rilis: e.target.value})} />
          </div>
          <div className="mb-3">
            <label className="form-label">Deskripsi</label>
            <textarea className="form-control" rows="3" required 
              onChange={e => setNewFilm({...newFilm, deskripsi: e.target.value})}></textarea>
          </div>
          <div className="mb-3">
            <label className="form-label">Upload</label>
            <input type="file" className="form-control" required 
                onChange={e => setNewFilm({...newFilm, image: e.target.files[0]})} />
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary w-100">Simpan Film</button>
            <Link type="button" className="btn btn-light w-100" to="/">Batal</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Tambah;