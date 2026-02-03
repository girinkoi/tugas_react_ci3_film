const BASE_URL = 'http://localhost/tugas_ci3_react/backend-ci3/index.php/film';

export const deleteFilmApi = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/delete/${id}`, {
      method: 'DELETE',
    });
    return response.ok;
  } catch (error) {
    console.error("Error deleting film:", error);
    return false;
  }
};