// 从配置文件读取搜索引擎配置
const searchEngines = config.searchEngines;

// 当前选中的搜索引擎
let currentEngine = config.defaultSearchEngine || 'google';

// DOM 元素
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const suggestionsDiv = document.getElementById('suggestions');
const tabBtns = document.querySelectorAll('.tab-btn');
const bookmarksContainer = document.getElementById('bookmarksContainer');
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
let customBookmarks = {};

// 初始化书签分类
function initBookmarks() {
    bookmarksContainer.innerHTML = '';
    
    // 从配置文件读取分类
    config.bookmarkCategories.forEach(category => {
        renderCategory(category);
    });
}

// 渲染书签分类
function renderCategory(category) {
    const categorySection = document.createElement('div');
    categorySection.className = 'category-section';
    categorySection.innerHTML = `
        <div class="category-header">
            <span class="category-icon">${category.icon}</span>
            <h2 class="section-title">${category.name}</h2>
        </div>
        <div class="bookmarks-grid" data-category="${category.id}"></div>
    `;
    
    bookmarksContainer.appendChild(categorySection);
    
    const grid = categorySection.querySelector('.bookmarks-grid');
    
    // 渲染预设书签
    category.bookmarks.forEach(bookmark => {
        const card = createBookmarkCard(bookmark.name, bookmark.url, bookmark.icon, false);
        grid.appendChild(card);
    });
    
    // 渲染自定义书签
    if (customBookmarks[category.id]) {
        customBookmarks[category.id].forEach((bookmark, index) => {
            const card = createBookmarkCard(bookmark.name, bookmark.url, bookmark.icon, true, category.id, index);
            grid.appendChild(card);
        });
    }
    
    // 添加"添加书签"按钮
    const addBtn = createAddBookmarkButton(category.id, category.name);
    grid.appendChild(addBtn);
}

// 加载自定义书签
function loadCustomBookmarks() {
    const saved = localStorage.getItem('customBookmarks');
    if (saved) {
        customBookmarks = JSON.parse(saved);
    }
}

// 保存自定义书签
function saveCustomBookmarks() {
    localStorage.setItem('customBookmarks', JSON.stringify(customBookmarks));
}

// 创建书签卡片
function createBookmarkCard(name, url, icon, isCustom = false, categoryId = null, index = -1) {
    const card = document.createElement('div');
    card.className = 'bookmark-card glass-card';
    card.dataset.url = url;
    
    if (isCustom) {
        card.dataset.custom = 'true';
        card.dataset.category = categoryId;
        card.dataset.index = index;
    }

    // 使用自定义图标或网站图标
    let iconHtml;
    if (icon) {
        // 判断是 Emoji 还是 URL
        if (icon.startsWith('http://') || icon.startsWith('https://')) {
            // URL 形式的图标
            iconHtml = `<img src="${icon}" alt="${name}" class="bookmark-icon" 
                         onerror="this.src='${getFaviconUrl(url)}'">`;
        } else if (icon.length <= 2) {
            // Emoji 图标
            iconHtml = `<div class="bookmark-icon bookmark-emoji">${icon}</div>`;
        } else {
            // 其他情况，使用文本或自动获取
            iconHtml = `<img src="${getFaviconUrl(url)}" alt="${name}" class="bookmark-icon" 
                         onerror="this.src='data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><text y=\\'.9em\\' font-size=\\'90\\'>🔖</text></svg>'">`;
        }
    } else {
        // 没有指定图标，自动获取网站图标
        const favicon = getFaviconUrl(url);
        iconHtml = `<img src="${favicon}" alt="${name}" class="bookmark-icon" 
                     onerror="this.src='data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><text y=\\'.9em\\' font-size=\\'90\\'>🔖</text></svg>'">`;
    }

    card.innerHTML = `
        ${iconHtml}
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
            deleteCustomBookmark(categoryId, index);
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

// 创建"添加书签"按钮
function createAddBookmarkButton(categoryId, categoryName) {
    const btn = document.createElement('button');
    btn.className = 'add-bookmark-btn glass-card';
    btn.innerHTML = `
        <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
        </svg>
    `;
    
    btn.addEventListener('click', () => {
        showAddBookmarkModal(categoryId, categoryName);
    });
    
    return btn;
}

// 显示添加书签对话框
function showAddBookmarkModal(categoryId, categoryName) {
    // 设置当前分类
    modal.dataset.category = categoryId;
    
    // 更新对话框标题
    const modalTitle = modal.querySelector('h3');
    modalTitle.textContent = `添加书签到"${categoryName}"`;
    
    modal.classList.add('show');
    document.getElementById('bookmarkName').focus();
}

// 删除自定义书签
function deleteCustomBookmark(categoryId, index) {
    if (confirm('确定要删除这个书签吗？')) {
        customBookmarks[categoryId].splice(index, 1);
        if (customBookmarks[categoryId].length === 0) {
            delete customBookmarks[categoryId];
        }
        saveCustomBookmarks();
        initBookmarks();
    }
}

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
    const categoryId = modal.dataset.category;

    if (name && url && categoryId) {
        // 确保URL有协议
        let formattedUrl = url;
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            formattedUrl = 'https://' + url;
        }

        // 初始化分类数组（如果不存在）
        if (!customBookmarks[categoryId]) {
            customBookmarks[categoryId] = [];
        }

        // 添加书签（默认使用网站图标）
        customBookmarks[categoryId].push({ 
            name, 
            url: formattedUrl,
            icon: null // 将自动获取 favicon
        });
        
        saveCustomBookmarks();
        initBookmarks();
        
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
loadCustomBookmarks();
initBookmarks();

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
});
