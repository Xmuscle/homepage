// 搜索引擎配置
const searchEngines = {
    google: {
        name: 'Google',
        searchUrl: 'https://www.google.com/search?q=',
        suggestUrl: 'https://suggestqueries.google.com/complete/search?client=firefox&q=',
        jsonp: true
    },
    bing: {
        name: 'Bing',
        searchUrl: 'https://www.bing.com/search?q=',
        suggestUrl: 'https://api.bing.com/osjson.aspx?query=',
        jsonp: true
    },
    baidu: {
        name: '百度',
        searchUrl: 'https://www.baidu.com/s?wd=',
        suggestUrl: 'https://suggestion.baidu.com/su?wd=',
        jsonp: true
    }
};

// 当前选中的搜索引擎
let currentEngine = 'google';

// DOM 元素
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const suggestionsDiv = document.getElementById('suggestions');
const tabBtns = document.querySelectorAll('.tab-btn');
const bookmarksGrid = document.getElementById('bookmarksGrid');
const addBookmarkBtn = document.getElementById('addBookmarkBtn');
const modal = document.getElementById('addBookmarkModal');
const bookmarkForm = document.getElementById('bookmarkForm');
const cancelBtn = document.getElementById('cancelBtn');

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 切换搜索引擎
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentEngine = btn.dataset.engine;
        searchInput.focus();
        
        // 如果搜索框有内容，自动获取新搜索引擎的建议
        const query = searchInput.value.trim();
        if (query) {
            fetchSuggestions(query);
        } else {
            suggestionsDiv.classList.remove('show');
            suggestionsDiv.innerHTML = '';
        }
    });
});

// 执行搜索
function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
        const searchUrl = searchEngines[currentEngine].searchUrl + encodeURIComponent(query);
        window.open(searchUrl, '_blank');
    }
}

// 搜索按钮点击
searchBtn.addEventListener('click', performSearch);

// 回车搜索
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const firstSuggestion = suggestionsDiv.querySelector('.suggestion-item');
        if (firstSuggestion) {
            firstSuggestion.focus();
        }
    } else if (e.key === 'Escape') {
        suggestionsDiv.classList.remove('show');
        suggestionsDiv.innerHTML = '';
    }
});

// 获取搜索建议 - Google
function getGoogleSuggestions(query) {
    return new Promise((resolve, reject) => {
        const callbackName = 'googleSuggestCallback_' + Date.now();
        window[callbackName] = function(data) {
            resolve(data[1] || []);
            delete window[callbackName];
        };

        const script = document.createElement('script');
        script.src = `https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}&callback=${callbackName}`;
        script.onerror = () => {
            delete window[callbackName];
            reject(new Error('Failed to load suggestions'));
        };
        document.body.appendChild(script);
        setTimeout(() => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        }, 100);
    });
}

// 获取搜索建议 - Bing
function getBingSuggestions(query) {
    return new Promise((resolve, reject) => {
        const callbackName = 'bingSuggestCallback_' + Date.now();
        window[callbackName] = function(data) {
            // Bing返回的数据格式: [query, [suggestions], [descriptions], [urls]]
            const suggestions = data[1] || [];
            resolve(suggestions);
            delete window[callbackName];
        };

        const script = document.createElement('script');
        script.src = `https://api.bing.com/osjson.aspx?query=${encodeURIComponent(query)}&JsonType=callback&JsonCallback=${callbackName}`;
        script.onerror = () => {
            delete window[callbackName];
            console.log('Bing suggestions not available');
            resolve([]); // 失败时返回空数组而不是reject
        };
        document.body.appendChild(script);
        setTimeout(() => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        }, 100);
    });
}

// 获取搜索建议 - 百度
function getBaiduSuggestions(query) {
    return new Promise((resolve, reject) => {
        const callbackName = 'baiduSuggestCallback_' + Date.now();
        window[callbackName] = function(data) {
            const suggestions = data.s || [];
            resolve(suggestions);
            delete window[callbackName];
        };

        const script = document.createElement('script');
        script.src = `https://suggestion.baidu.com/su?wd=${encodeURIComponent(query)}&cb=${callbackName}`;
        script.onerror = () => {
            delete window[callbackName];
            reject(new Error('Failed to load suggestions'));
        };
        document.body.appendChild(script);
        setTimeout(() => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        }, 100);
    });
}

// 获取搜索建议
async function fetchSuggestions(query) {
    if (!query.trim()) {
        suggestionsDiv.classList.remove('show');
        suggestionsDiv.innerHTML = '';
        return;
    }

    try {
        let suggestions = [];
        
        switch (currentEngine) {
            case 'google':
                suggestions = await getGoogleSuggestions(query);
                break;
            case 'bing':
                suggestions = await getBingSuggestions(query);
                break;
            case 'baidu':
                suggestions = await getBaiduSuggestions(query);
                break;
        }

        displaySuggestions(suggestions.slice(0, 8)); // 限制显示8条建议
    } catch (error) {
        console.error('Error fetching suggestions:', error);
    }
}

// 显示搜索建议
function displaySuggestions(suggestions) {
    suggestionsDiv.innerHTML = '';

    if (suggestions.length === 0) {
        suggestionsDiv.classList.remove('show');
        return;
    }

    suggestions.forEach((suggestion, index) => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.tabIndex = 0;
        item.innerHTML = `
            <svg viewBox="0 0 24 24" width="18" height="18">
                <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <span>${suggestion}</span>
        `;

        item.addEventListener('click', () => {
            searchInput.value = suggestion;
            performSearch();
            suggestionsDiv.classList.remove('show');
        });

        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                searchInput.value = suggestion;
                performSearch();
                suggestionsDiv.classList.remove('show');
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = item.nextElementSibling;
                if (next) next.focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prev = item.previousElementSibling;
                if (prev) {
                    prev.focus();
                } else {
                    searchInput.focus();
                }
            } else if (e.key === 'Escape') {
                suggestionsDiv.classList.remove('show');
                searchInput.focus();
            }
        });

        suggestionsDiv.appendChild(item);
    });

    suggestionsDiv.classList.add('show');
}

// 监听输入框输入
const debouncedFetchSuggestions = debounce(fetchSuggestions, 300);
searchInput.addEventListener('input', (e) => {
    debouncedFetchSuggestions(e.target.value);
});

// 点击外部关闭建议
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box') && !e.target.closest('.suggestions')) {
        suggestionsDiv.classList.remove('show');
    }
});

// 书签管理
let bookmarks = [];

// 加载书签
function loadBookmarks() {
    const savedBookmarks = localStorage.getItem('customBookmarks');
    if (savedBookmarks) {
        bookmarks = JSON.parse(savedBookmarks);
        renderCustomBookmarks();
    }
}

// 保存书签
function saveBookmarks() {
    localStorage.setItem('customBookmarks', JSON.stringify(bookmarks));
}

// 渲染自定义书签
function renderCustomBookmarks() {
    // 移除之前添加的自定义书签
    const customBookmarks = bookmarksGrid.querySelectorAll('.bookmark-card[data-custom="true"]');
    customBookmarks.forEach(bookmark => bookmark.remove());

    // 添加新的自定义书签
    bookmarks.forEach((bookmark, index) => {
        const card = createBookmarkCard(bookmark.name, bookmark.url, true, index);
        bookmarksGrid.appendChild(card);
    });
}

// 创建书签卡片
function createBookmarkCard(name, url, isCustom = false, index = -1) {
    const card = document.createElement('div');
    card.className = 'bookmark-card glass-card';
    card.dataset.url = url;
    if (isCustom) {
        card.dataset.custom = 'true';
        card.dataset.index = index;
    }

    // 获取网站图标
    const favicon = getFaviconUrl(url);

    card.innerHTML = `
        <img src="${favicon}" alt="${name}" class="bookmark-icon" 
             onerror="this.src='data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><text y=\\'.9em\\' font-size=\\'90\\'>🔖</text></svg>'">
        <span class="bookmark-name">${name}</span>
        ${isCustom ? '<button class="delete-bookmark-btn" aria-label="删除">×</button>' : ''}
    `;

    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('delete-bookmark-btn')) {
            window.open(url, '_blank');
        }
    });

    if (isCustom) {
        const deleteBtn = card.querySelector('.delete-bookmark-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteBookmark(index);
        });
    }

    return card;
}

// 获取网站图标URL
function getFaviconUrl(url) {
    try {
        const urlObj = new URL(url);
        return `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`;
    } catch (error) {
        return "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔖</text></svg>";
    }
}

// 删除书签
function deleteBookmark(index) {
    if (confirm('确定要删除这个书签吗？')) {
        bookmarks.splice(index, 1);
        saveBookmarks();
        renderCustomBookmarks();
    }
}

// 默认书签点击事件
document.querySelectorAll('.bookmark-card:not([data-custom="true"])').forEach(card => {
    card.addEventListener('click', () => {
        const url = card.dataset.url;
        if (url) {
            window.open(url, '_blank');
        }
    });
});

// 添加书签按钮
addBookmarkBtn.addEventListener('click', () => {
    modal.classList.add('show');
    document.getElementById('bookmarkName').focus();
});

// 取消按钮
cancelBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    bookmarkForm.reset();
});

// 点击模态框外部关闭
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
        bookmarkForm.reset();
    }
});

// 提交表单
bookmarkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('bookmarkName').value.trim();
    const url = document.getElementById('bookmarkUrl').value.trim();

    if (name && url) {
        // 确保URL有协议
        let formattedUrl = url;
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            formattedUrl = 'https://' + url;
        }

        bookmarks.push({ name, url: formattedUrl });
        saveBookmarks();
        renderCustomBookmarks();
        
        modal.classList.remove('show');
        bookmarkForm.reset();
    }
});

// ESC键关闭模态框
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        modal.classList.remove('show');
        bookmarkForm.reset();
    }
});

// 添加删除按钮样式
const style = document.createElement('style');
style.textContent = `
    .delete-bookmark-btn {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 24px;
        height: 24px;
        border: none;
        background: rgba(255, 59, 48, 0.9);
        color: white;
        border-radius: 50%;
        font-size: 18px;
        line-height: 1;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
    }

    .bookmark-card[data-custom="true"]:hover .delete-bookmark-btn {
        opacity: 1;
    }

    .delete-bookmark-btn:hover {
        transform: scale(1.1);
        background: rgba(255, 59, 48, 1);
    }
`;
document.head.appendChild(style);

// 初始化
loadBookmarks();

// 页面加载时聚焦搜索框
window.addEventListener('load', () => {
    searchInput.focus();
});

// 快捷键支持
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K 聚焦搜索框
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
    }

    // Ctrl/Cmd + B 打开添加书签
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        addBookmarkBtn.click();
    }
});
