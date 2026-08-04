import { defineConfig } from 'vitepress'

// 站点基础信息 —— 买家改内容主要改这里和 docs/index.md
const siteTitle = '阿川 Blog | Agent 学习、内容创作与知识管理的个人博客'
const siteDescription =
  '阿川 Blog 是阿川的个人博客，一名软件工程专业的在校大学生。这里持续记录他在 Agent 学习、AI 工具实践、内容创作与知识管理方面的真实经验，也分享个人成长路上的思考，帮助读者更全面地了解这位博主。'

export default defineConfig({
  lang: 'zh-CN',
  title: '阿川 Blog',
  description: siteDescription,
  cleanUrls: true,
  lastUpdated: true,
  // GitHub Pages 项目页部署路径；改仓库名或改用自定义域名时同步修改
  base: '/blog-vitepress/',

  head: [
    ['meta', { name: 'author', content: '阿川' }],
    ['meta', { property: 'og:title', content: siteTitle }],
    ['meta', { property: 'og:description', content: siteDescription }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: '/logo.jpg' }],
    ['meta', { name: 'twitter:card', content: 'summary' }]
  ],

  themeConfig: {
    // 站点 logo，同时用作首页 Hero 头像（替换 docs/public/logo.jpg 即可）
    logo: '/logo.jpg',
    siteTitle: '阿川 Blog',

    nav: [
      { text: '首页', link: '/' },
      {
        text: 'AI Agent',
        items: [
          { text: '一个面向 2030 年的 AI 操作系统', link: '/ai-agent/cola-agent' },
          { text: '聊聊我和 AI 的这一年', link: '/ai-agent/ai-year-review' },
          { text: 'Claude Code 还是 Codex？', link: '/ai-agent/cc-vs-codex' },
          { text: 'Claude Design 改写设计行业格局', link: '/ai-agent/claude-design' },
          { text: 'Claude Code 老用户初次体验 Codex', link: '/ai-agent/codex-first-use' },
          { text: 'Google Stitch：AI 设计工具新标杆', link: '/ai-agent/google-stitch' },
          { text: 'Hermes Agent 接入 xAI', link: '/ai-agent/hermes-agent' }
        ]
      },
      {
        text: '内容创作',
        items: [
          { text: '工具从来不是终点，而是起点', link: '/content-creation/typora-to-obsidian' },
          { text: '关于 Typeless 的一点思考', link: '/content-creation/typeless-reflection' },
          { text: 'Typeless 1.0 正式上线', link: '/content-creation/typeless-v2' }
        ]
      },
      {
        text: '知识管理',
        items: [
          { text: '在 Obsidian 里直接跑终端', link: '/knowledge-management/obsidian-terminal' },
          { text: '给博客添加 RSS 订阅', link: '/knowledge-management/rss-blog' },
          { text: '语雀笔记批量下载到本地', link: '/knowledge-management/yuque-export' }
        ]
      },
      {
        text: '效率工具',
        items: [
          { text: 'Claude Code CLI 多行粘贴方案', link: '/efficiency-tools/cli-paste' },
          { text: '跨设备剪贴板同步 Syncnboard', link: '/efficiency-tools/clipboard-syncnboard' },
          { text: '第一次上手 Codex CLI', link: '/efficiency-tools/codex-cli' },
          { text: '开源绘图 Skill 推荐', link: '/efficiency-tools/png-skill' }
        ]
      },
      {
        text: '个人成长',
        items: [
          { text: '05 年，20 岁，还是没能脱下孔乙己的长衫', link: '/personal-growth/20-years-old' },
          { text: '成长历程', link: '/personal-growth/growth-journey' }
        ]
      },
      { text: '开源项目', link: '/works/' },
      { text: '工具推荐', link: '/tools' }
    ],

    sidebar: {
      '/ai-agent/': [
        {
          text: '🤖 AI Agent',
          items: [
            { text: '一个面向 2030 年的 AI 操作系统', link: '/ai-agent/cola-agent' },
            { text: '聊聊我和 AI 的这一年', link: '/ai-agent/ai-year-review' },
            { text: 'Claude Code 还是 Codex？', link: '/ai-agent/cc-vs-codex' },
            { text: 'Claude Design 改写设计行业格局', link: '/ai-agent/claude-design' },
            { text: 'Claude Code 老用户初次体验 Codex', link: '/ai-agent/codex-first-use' },
            { text: 'Google Stitch：AI 设计工具新标杆', link: '/ai-agent/google-stitch' },
            { text: 'Hermes Agent 接入 xAI', link: '/ai-agent/hermes-agent' }
          ]
        }
      ],
      '/content-creation/': [
        {
          text: '✍️ 内容创作',
          items: [
            { text: '工具从来不是终点，而是起点', link: '/content-creation/typora-to-obsidian' },
            { text: '关于 Typeless 的一点思考', link: '/content-creation/typeless-reflection' },
            { text: 'Typeless 1.0 正式上线', link: '/content-creation/typeless-v2' }
          ]
        }
      ],
      '/knowledge-management/': [
        {
          text: '📚 知识管理',
          items: [
            { text: '在 Obsidian 里直接跑终端', link: '/knowledge-management/obsidian-terminal' },
            { text: '给博客添加 RSS 订阅', link: '/knowledge-management/rss-blog' },
            { text: '语雀笔记批量下载到本地', link: '/knowledge-management/yuque-export' }
          ]
        }
      ],
      '/efficiency-tools/': [
        {
          text: '🛠️ 效率工具',
          items: [
            { text: 'Claude Code CLI 多行粘贴方案', link: '/efficiency-tools/cli-paste' },
            { text: '跨设备剪贴板同步 Syncnboard', link: '/efficiency-tools/clipboard-syncnboard' },
            { text: '第一次上手 Codex CLI', link: '/efficiency-tools/codex-cli' },
            { text: '开源绘图 Skill 推荐', link: '/efficiency-tools/png-skill' }
          ]
        }
      ],
      '/personal-growth/': [
        {
          text: '🌱 个人成长',
          items: [
            { text: '05 年，20 岁，还是没能脱下孔乙己的长衫', link: '/personal-growth/20-years-old' },
            { text: '成长历程', link: '/personal-growth/growth-journey' }
          ]
        }
      ],
      '/works/': [
        {
          text: '💻 开源项目',
          items: [
            { text: '项目总览', link: '/works/' },
            { text: '计算机网络可视化 Skill', link: '/works/claude-netphase-visualize' },
            { text: '计算机组成原理可视化 Skill', link: '/works/claude-computer-organization-visualize' },
            { text: '操作系统可视化 Skill', link: '/works/claude-os-visualize' },
            { text: 'X 文章发布插件', link: '/works/x-article-publish' },
            { text: 'ModelScope Z-Image-Turbo Skill', link: '/works/modelscope-z-image-turbo-skill' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/zzylanmengqingchuan' },
      { icon: 'x', link: 'https://x.com/zzy17813100102' }
    ],

    // 内置本地搜索，快捷键 Ctrl+K / Cmd+K
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
              modal: {
                noResultsText: '没有找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    },

    outline: { label: 'On this page' },
    lastUpdated: { text: '最后更新' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题切换',

    footer: {
      message: '关注 AI、内容创作与知识管理',
      copyright: 'Copyright © 2023-至今 阿川 Blog'
    }
  }
})
