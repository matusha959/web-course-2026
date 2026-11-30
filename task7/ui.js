export const UI = (() => {
    const postListEl = document.getElementById('post-list');
    const loadingEl = document.getElementById('loading-indicator');
    const endMessageEl = document.getElementById('end-message');
    const errorEl = document.getElementById('error-message');
    const searchInputEl = document.getElementById('search-input');

    // Приватный метод создания карточки
    function createCard(post) {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <div class="author">ID автора: ${post.userId}</div>
        `;
        return card;
    }

    // Публичный API интерфейса
    return {
        showLoading() { loadingEl.classList.remove('hidden'); },
        hideLoading() { loadingEl.classList.add('hidden'); },
        
        showError(message) {
            errorEl.textContent = message;
            errorEl.classList.remove('hidden');
        },
        hideError() { errorEl.classList.add('hidden'); },
        
        showEndMessage() { endMessageEl.classList.remove('hidden'); },

        renderPosts(posts) {
            postListEl.innerHTML = ''; 
            
            if (posts.length === 0) {
                postListEl.innerHTML = '<p style="text-align:center; color:#777;">По вашему запросу ничего не найдено.</p>';
                return;
            }

            const fragment = document.createDocumentFragment();
            posts.forEach(post => fragment.appendChild(createCard(post)));
            postListEl.appendChild(fragment);
        },

   
        bindSearch(onSearchCallback, delay = 300) {
            let timeoutId;
            searchInputEl.addEventListener('input', (event) => {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    onSearchCallback(event.target.value);
                }, delay);
            });
        }
    };
})();
