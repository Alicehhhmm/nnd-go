import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: 'NND-Go(Golang) 学习资料库',
  description: 'Go 语言学习与知识库',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '学习指南', link: '/guide/' },
      { text: '推荐书籍', link: '/books/' }
    ],

    sidebar: [
      {
        text: 'Go 入门',
        items: [
          { text: '学习路线', link: '/guide/' },
          { text: '环境与第一个程序', link: '/guide/getting-started' }
        ]
      },
      {
        text: '语言基础',
        items: [
          { text: '语法与核心类型', link: '/guide/language-basics' }
        ]
      },
      {
        text: '核心主题',
        items: [
          { text: '并发编程', link: '/guide/concurrency' }
        ]
      },
      {
        text: '工程实践',
        items: [
          { text: '模块、测试与项目组织', link: '/guide/engineering' }
        ]
      }
    ],

    outline: {
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026-present NND, Norush',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Alicehhhmm/nnd-go.git' }
    ]
  }
})
