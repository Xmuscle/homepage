// 主页配置文件
const config = {
    // 默认搜索引擎：'google', 'bing', 'baidu'
    defaultSearchEngine: 'google',

    // 搜索引擎配置
    searchEngines: {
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
    },

    // 书签分类配置
    bookmarkCategories: [
        {
            id: 'tools',
            name: '实用工具',
            icon: '🔧',
            bookmarks: [
                {
                    name: 'ChatGPT',
                    url: 'https://chat.openai.com',
                    icon: 'https://cdn.oaistatic.com/assets/favicon-o20kmmos.svg'
                },
                {
                    name: 'Gemini',
                    url: 'https://gemini.google.com',
                    icon: 'https://img.icons8.com/?size=512&id=mrNoLXFmvXDX&format=png'
                },
                {
                    name: 'GitHub下载',
                    url: 'https://github.808680.xyz/',
                    icon: 'https://cdn-icons-png.flaticon.com/512/3502/3502477.png'
                },
                {
                    name: '身份证水印',
                    url: 'https://sfz.808680.xyz/',
                    icon: 'https://cdn-icons-png.flaticon.com/512/4855/4855034.png'
                }
            ]
        },
        {
            id: 'mail',
            name: '邮箱',
            icon: '✉️',
            bookmarks: [
                {
                    name: 'Gmail',
                    url: 'https://mail.google.com',
                    icon: 'https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico'
                },
                {
                    name: 'Outlook',
                    url: 'https://outlook.live.com/',
                    icon: 'https://outlook.live.com/favicon.ico'
                },
            ]
        },
        {
            id: 'dev',
            name: '开发工具',
            icon: '💻',
            bookmarks: [
                {
                    name: 'GitHub',
                    url: 'https://github.com',
                    icon: 'https://github.githubassets.com/favicons/favicon.svg'
                },
                {
                    name: 'cloudflare',
                    url: 'https://dash.cloudflare.com/',
                    icon: 'https://cdn-icons-png.flaticon.com/512/5969/5969018.png'
                },
            ]
        },
        {
            id: 'news',
            name: '新闻资讯',
            icon: '📰',
            bookmarks: [
                {
                    name: 'Hacker News',
                    url: 'https://news.ycombinator.com',
                    icon: 'https://news.ycombinator.com/favicon.ico'
                },
                {
                    name: '知乎',
                    url: 'https://www.zhihu.com',
                    icon: 'https://static.zhihu.com/heifetz/favicon.ico'
                },
                {
                    name: 'V2EX',
                    url: 'https://www.v2ex.com',
                    icon: 'https://www.v2ex.com/static/icon-192.png'
                },
                {
                    name: 'Linux.do',
                    url: 'https://linux.do/',
                    icon: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/linuxdo.svg'
                }
            ]
        },
        {
            id: 'social',
            name: '社交媒体',
            icon: '💬',
            bookmarks: [
                {
                    name: 'YouTube',
                    url: 'https://www.youtube.com',
                    icon: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png'
                },
                {
                    name: 'X',
                    url: 'https://X.com',
                    icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968830.png'
                },
                {
                    name: 'Reddit',
                    url: 'https://www.reddit.com',
                    icon: 'https://cdn-icons-png.flaticon.com/512/15707/15707772.png'
                },
                {
                    name: 'Bilibili',
                    url: 'https://www.bilibili.com',
                    icon: 'https://www.bilibili.com/favicon.ico'
                }
            ]
        },
        {
            id: 'inter',
            name: '内网',
            icon: '🌐',
            bookmarks: [
                {
                    name: '主路由',
                    url: 'https://192.168.6.1/',
                    icon: 'https://cdn-icons-png.flaticon.com/512/2876/2876838.png'
                },
                {
                    name: '旁路由',
                    url: 'https://192.168.6.241/',
                    icon: 'https://cdn-icons-png.flaticon.com/512/443/443784.png'
                },
                {
                    name: 'DSM',
                    url: 'https://192.168.6.242/',
                    icon: 'https://cdn-icons-png.flaticon.com/128/10633/10633671.png'
                }
            ]
        }
    ],

    // 主题配置（可选，用于未来扩展）
    theme: {
        primaryColor: '#7D8E95',
        secondaryColor: '#FFBB98',
        accentColor: '#FFBB98',
        bgStart: '#FBE0C3',
        bgEnd: '#f5e5d3',
        textPrimary: '#344648',
        textSecondary: '#7D8E95'
    }
};

// 导出配置（用于模块化，如果不需要可以删除）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
}
