import { Api } from './api.js';
import { UI } from './ui.js';

const App = (() => {
  
    let allPosts = []; 
    let currentPage = 1;
    let isLoading = false;
    let hasMorePosts = true;
    let searchQuery = '';
    
    const N_PER_FETCH = 10;
    const SCROLL_THRESHOLD = 200;

    function applyFilterAndRender() {
        // Фильтрация на клиенте по уже загруженным данным
        const filteredPosts = allPosts.filter(post => 
            post.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        UI.renderPosts(filteredPosts);
    }

    async function loadNextPage() {
        if (isLoading || !hasMorePosts) return;

        isLoading = true;
        UI.showLoading();
        UI.hideError();

        try {
            const newPosts = await Api.fetchPosts(currentPage, N_PER_FETCH);

            if (newPosts.length === 0) {
                hasMorePosts = false;
                UI.showEndMessage();
            } else {
                allPosts = [...allPosts, ...newPosts]; 
                currentPage++;
                applyFilterAndRender(); 
            }
        } catch (error) {
            UI.showError('Не удалось загрузить посты. Проверьте интернет и попробуйте снова.');
        } finally {
            isLoading = false;
            UI.hideLoading();
        }
    }

    function handleScroll() {
        if (isLoading || !hasMorePosts) return;

        const scrollBottom = window.innerHeight + window.scrollY;
        const bodyHeight = document.body.offsetHeight;

        if (bodyHeight - scrollBottom < SCROLL_THRESHOLD) {
            loadNextPage();
        }
    }

    function handleSearch(query) {
        searchQuery = query;
        applyFilterAndRender(); 
    }

    return {
        init() {
            
            UI.bindSearch(handleSearch, 300);

            window.addEventListener('scroll', handleScroll);
            
            loadNextPage();
        }
    };
})();


document.addEventListener('DOMContentLoaded', () => App.init());
