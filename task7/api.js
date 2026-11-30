export const Api = (() => {
  
    const API_URL = 'https://jsonplaceholder.typicode.com/posts';

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    return {
        // Запрашивает порцию постов с сервера.
        async fetchPosts(page, limit) {
            try {

                await sleep(1000); 

                const response = await fetch(`${API_URL}?_page=${page}&_limit=${limit}`);
                
                if (!response.ok) {
                    throw new Error(`Ошибка HTTP: ${response.status}`);
                }
                
                return await response.json();
            } catch (error) {
                console.error('Сетевая ошибка в Api.fetchPosts:', error);
                throw error; 
            }
        }
    };
})();



