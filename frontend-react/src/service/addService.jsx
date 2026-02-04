const BASE_URL = 'http://localhost/tugas_ci3_react/backend-ci3/index.php/film';

export const addFilmApi = async (data) => {
    try{
        const formData = new FormData();
        formData.append('judul', data.judul);
        formData.append('rilis', data.rilis);
        formData.append('deskripsi', data.deskripsi);
        formData.append('image', data.image);
        const response = await fetch(`${BASE_URL}/add`, {
            method: 'POST',
            body: formData
        });

        if(!response.ok) throw new Error('Failed to add film');
        return await response.json();

    }catch(error){
        console.error("Error adding film:", error);
        return null;
    }
}