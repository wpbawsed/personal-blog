import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'My Documentation',
  description: '我的文檔站點',
  
  themeConfig: {
    nav: [
      { text: '首頁', link: '/' },
      { text: '指南', link: '/guide/' }
    ],

    sidebar: [
      {
        text: '指南',
        items: [
          { text: '介紹', link: '/guide/' },
          { text: '快速開始', link: '/guide/getting-started' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com' }
    ]
  }
})
