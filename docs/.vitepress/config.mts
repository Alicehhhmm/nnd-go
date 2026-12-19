import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: 'NND-Go(Golang) 学习资料库',
  description: '从零基础到生产级后端的 Go 系统学习资料库。',
  head: [
    [
      'link',
      {
        rel: 'icon',
        type: 'image/svg+xml',
        sizes: 'any',
        href: '/favicon-gopher.svg'
      }
    ]
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '学习指南', link: '/guide/' },
      { text: '教程', link: '/tutorial/' },
      { text: '推荐书籍', link: '/books/' },
      {
        text: '更多资源',
        items: [
          {
            text: 'Go 相关资源',
            items:[
                {
                    text: 'Go 官方文档',
                    link: 'https://go.dev/doc'
                },
                {
                    text: 'Go 官方规范',
                    link: 'https://go.dev/ref/spec',
                },
            ]
          },
          {
            text: '本站制作资源',
            items:[
                {
                    text: '插画风格',
                    link: 'https://x.com/liu10102525/article/2070395461891199121'
                },
                {
                    text: '插图Skill',
                    link: 'https://github.com/op7418/guizang-material-illustration',
                },
            ]
          }
        ]
      }
    ],

    sidebar: {
       '/guide/': [
        {
          text: 'Go 快速入门',
          items: [
            { text: '学习路线', link: '/guide/' },
            { text: '环境与第一个程序', link: '/guide/getting-started' },
            { text: '语法与核心类型', link: '/guide/language-basics' },
            { text: '并发编程', link: '/guide/concurrency' },
            { text: '模块、测试与项目组织', link: '/guide/engineering' }
          ]
        }
      ],
      '/tutorial/': [
        {
          text: '开始学习',
          items: [
            { text: '学习地图与使用方式', link: '/tutorial/' }
          ]
        },
        {
          text: '八阶段主线',
          items: [
            { text: '0 · 前置知识与工具链', link: '/tutorial/00-prerequisites' },
            { text: '1 · 语法与内置数据结构', link: '/tutorial/01-basics' },
            { text: '2 · 类型、接口与组合', link: '/tutorial/02-types-interfaces' },
            { text: '3 · 标准库与 I/O', link: '/tutorial/03-standard-library' },
            { text: '4 · 并发编程', link: '/tutorial/04-concurrency' },
            { text: '5 · 工程化与代码质量', link: '/tutorial/05-engineering' },
            { text: '6 · Web、数据库与项目实战', link: '/tutorial/06-web-backend' },
            { text: '7 · Go 设计理念总结', link: '/tutorial/07-design-philosophy' }
          ]
        },
        {
          text: '课程附录',
          items: [
            { text: '配图 Shot List 汇总', link: '/tutorial/illustrations' },
            { text: 'Go 核心思想总结', link: '/tutorial/core-ideas' },
            { text: '后续学习路线', link: '/tutorial/further-learning' }
          ]
        }
      ],
     
      '/books/': [
        {
          text: '参考资料',
          items: [
            { text: 'Go 书籍推荐', link: '/books/' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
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
