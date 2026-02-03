const BASE_URL = 'http://localhost/tugas_ci3_react/backend-ci3/index.php/film';

export const updateFilmApi = async (id, data) => {
    try {
        const response = await fetch(`${BASE_URL}/update/${id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.ok;
    } catch (error) {
        console.error("Error updating film:", error);
        return false;
    }
};