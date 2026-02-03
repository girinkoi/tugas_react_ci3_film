const BASE_URL = 'http://localhost/tugas_ci3_react/backend-ci3/index.php/film';

export const addFilmApi = async (data) => {
    try{
        const response = await fetch(`${BASE_URL}/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if(!response.ok) throw new Error('Failed to add film');
        return await response.json();
        
    }catch(error){
        console.error("Error adding film:", error);
        return null;
    }
}