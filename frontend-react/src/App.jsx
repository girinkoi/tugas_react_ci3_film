import { useEffect, useState } from 'react'
import { deleteFilmApi } from './service/deleteService.jsx';
import { Link } from 'react-router';


function App() {
  
  const [film, setFilm] = useState([])

  useEffect(() => {

    const getFilm = async () => {
      try {
        const response = await fetch('http://localhost/tugas_ci3_react/backend-ci3/index.php/film/index');
        const data = await response.json();
        setFilm(data);
      } catch (error) {
        console.error("Error fetching film data:", error);
      }
    };
    getFilm();
  }, [])

  const handleDelete = async (id) => {
    await deleteFilmApi(id); 
    setFilm(film.filter(item => item.id !== id));
  };

  return (
    <>
      <div className="container mt-4">
        <div className="row">
          {film.map(item => (
            <div className="col-md-3 d-flex mt-4" key={item.id}>
              <div className="card flex-fill position-relative">
                <div className="card-body">
                  <h5 className="card-title pe-4">{item.judul}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">{item.rilis}</h6>
                  <p className="card-text">{item.deskripsi}</p>
                  <div className="position-absolute top-0 end-0 m-2 d-flex gap-1">
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="btn btn-danger btn-sm">
                  </button>
                  <Link 
                    to={`/edit/${item.id}`}
                    className="btn btn-warning btn-sm">
                  </Link>
                </div>
                </div>
              </div>
            </div>
          ))}

          <div className="col-md-3 d-flex mt-4">
            <Link 
              to="/tambah"
              className="card flex-fill border-dashed d-flex align-items-center justify-content-center text-muted text-decoration-none"
              style={{ border: "2px dashed #ccc", cursor: "pointer", minHeight: "180px" }}
            >
              <div className="text-center">
                <h1 className="mb-0">+</h1>
                <p>Tambah Film</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

    // fetch('http://localhost/tugas_ci3_react/backend-ci3/index.php/film/index')
    //   .then(res => res.json())
    //   .then(data => setFilm(data))