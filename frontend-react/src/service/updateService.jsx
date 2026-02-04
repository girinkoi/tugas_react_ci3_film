const BASE_URL = 'http://localhost/tugas_ci3_react/backend-ci3/index.php/film';

export const updateFilmApi = async (id, data) => {
  try {
    const formData = new FormData();
    formData.append('judul', data.judul);
    formData.append('rilis', data.rilis);
    formData.append('deskripsi', data.deskripsi);

    if (data.image) 
    {
      formData.append('image', data.image);
    }

    const response = await fetch(`${BASE_URL}/update/${id}`, {
      method: 'POST',
      body: formData
    });

    return response.ok;
    } catch (error) {
        console.error("Error updating film:", error);
        return false;
    }
};
