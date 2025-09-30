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
            id: 'social',
            name: '社交媒体',
            icon: '💬',
            bookmarks: [
                {
                    name: 'YouTube',
                    url: 'https://www.youtube.com',
                    icon: 'https://www.youtube.com/favicon.ico'
                },
                {
                    name: 'Twitter',
                    url: 'https://twitter.com',
                    icon: 'https://abs.twimg.com/favicons/twitter.3.ico'
                },
                {
                    name: 'Reddit',
                    url: 'https://www.reddit.com',
                    icon: 'https://www.redditstatic.com/desktop2x/img/favicon/favicon-32x32.png'
                },
                {
                    name: 'Instagram',
                    url: 'https://www.instagram.com',
                    icon: 'https://www.instagram.com/static/images/ico/favicon-192.png/68d99ba29cc8.png'
                },
                {
                    name: 'Bilibili',
                    url: 'https://www.bilibili.com',
                    icon: 'https://www.bilibili.com/favicon.ico'
                }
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
                    name: 'Stack Overflow',
                    url: 'https://stackoverflow.com',
                    icon: 'https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico'
                },
                {
                    name: 'MDN',
                    url: 'https://developer.mozilla.org',
                    icon: 'https://developer.mozilla.org/favicon-48x48.cbbd161b.png'
                },
                {
                    name: 'npm',
                    url: 'https://www.npmjs.com',
                    icon: 'https://static-production.npmjs.com/58a19602036db1daee0d7863c94673a4.png'
                },
                {
                    name: 'CodePen',
                    url: 'https://codepen.io',
                    icon: 'https://cpwebassets.codepen.io/assets/favicon/favicon-aec34940fbc1a6e787974dcd360f2c6b63348d4b1f4e06c77743096d55480f33.ico'
                },
                {
                    name: 'JSFiddle',
                    url: 'https://jsfiddle.net',
                    icon: 'https://jsfiddle.net/img/favicon.png'
                }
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
                    name: '少数派',
                    url: 'https://sspai.com',
                    icon: 'https://cdn.sspai.com/sspai/assets/img/favicon.ico'
                }
            ]
        },
        {
            id: 'design',
            name: '设计资源',
            icon: '🎨',
            bookmarks: [
                {
                    name: 'Dribbble',
                    url: 'https://dribbble.com',
                    icon: 'https://cdn.dribbble.com/assets/favicon-b38525134603b9513174ec887944bde1a869eb6cd414f4d640ee48ab2a15a26b.ico'
                },
                {
                    name: 'Behance',
                    url: 'https://www.behance.net',
                    icon: 'https://a5.behance.net/2cb1b01e76f2e371ef20b0e683f1c4c65e5e248f/img/site/favicon.ico'
                },
                {
                    name: 'Figma',
                    url: 'https://www.figma.com',
                    icon: 'https://static.figma.com/app/icon/1/favicon.svg'
                },
                {
                    name: 'Unsplash',
                    url: 'https://unsplash.com',
                    icon: 'https://unsplash.com/favicon-32x32.png'
                }
            ]
        },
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
                    name: 'DeepL',
                    url: 'https://www.deepl.com',
                    icon: 'https://static.deepl.com/img/favicon/favicon_32.png'
                },
                {
                    name: 'Notion',
                    url: 'https://www.notion.so',
                    icon: 'https://www.notion.so/images/favicon.ico'
                },
                {
                    name: 'Gmail',
                    url: 'https://mail.google.com',
                    icon: 'https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico'
                }
            ]
        }
    ],

    // 主题配置（可选，用于未来扩展）
    theme: {
        primaryColor: '#6b9bd1',
        secondaryColor: '#8ab4d8',
        accentColor: '#a8d5ba'
    }
};

// 导出配置（用于模块化，如果不需要可以删除）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
}
