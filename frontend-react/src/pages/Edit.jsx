import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { updateFilmApi } from '../service/updateService.jsx';
import { Link } from 'react-router';

function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [film, setFilm] = useState({ judul: '', rilis: '', deskripsi: '', image: null });

    useEffect(() => {
        fetch(`http://localhost/tugas_ci3_react/backend-ci3/index.php/film/detail/${id}`)
            .then(res => res.json())
            .then(data => setFilm(data));
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const success = await updateFilmApi(id, film);
        if (success) {
            navigate('/');
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
                <h2>Edit Film</h2>
                <form onSubmit={handleUpdate}>
                    <label className="form-label">Judul Film</label>
                    <input type="text" className="form-control mb-3" value={film.judul} 
                        onChange={e => setFilm({...film, judul: e.target.value})} />
                    <label className="form-label">Tahun Rilis</label>
                    <input type="text" className="form-control mb-3" value={film.rilis} 
                        onChange={e => setFilm({...film, rilis: e.target.value})} />
                    <label className="form-label">Deskripsi</label>
                    <textarea className="form-control mb-3" value={film.deskripsi} 
                        onChange={e => setFilm({...film, deskripsi: e.target.value})}>
                    </textarea>
                    <div className="mb-3">
                        <label className="form-label">Upload</label>
                        <input type="file" className="form-control"
                        onChange={e => setFilm({...film, image: e.target.files[0]})} />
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

export default Edit;