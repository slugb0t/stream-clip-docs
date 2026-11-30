import { defineConfig, type DefaultTheme } from 'vitepress'

const repo = 'https://github.com/slugb0t/stream-clips'

const userSidebar: DefaultTheme.SidebarItem[] = [
  {
    text: 'Get started',
    items: [
      { text: 'Before you install', link: '/guide/requirements' },
      { text: 'Install', link: '/guide/install' },
      { text: 'Connect Twitch and add streamers', link: '/guide/first-run' }
    ]
  },
  {
    text: 'Use the app',
    items: [
      { text: 'Tour the app', link: '/guide/interface' },
      { text: 'Review and post clips', link: '/guide/daily-use' },
      { text: 'Edit a clip', link: '/guide/editing' },
      { text: 'Publishing accounts', collapsed: true, items: [
        { text: 'Overview', link: '/guide/connections' },
        { text: 'Instagram', link: '/guide/instagram' },
        { text: 'Facebook', link: '/guide/facebook' },
        { text: 'YouTube Shorts', link: '/guide/youtube-shorts' },
        { text: 'TikTok', link: '/guide/tiktok' }
      ] },
      { text: 'Find streamers', link: '/guide/scout' },
      { text: 'Results and feedback', link: '/guide/results' },
      { text: 'Troubleshooting', link: '/guide/troubleshooting' }
    ]
  }
]

const operationsSidebar: DefaultTheme.SidebarItem[] = [
  {
    text: 'Run your instance',
    items: [
      { text: 'Security and responsible use', link: '/operations/security' },
      { text: 'Commands', link: '/operations/commands' },
      { text: 'Deploy and roll back', link: '/operations/deploy' },
      { text: 'Files and backups', link: '/operations/files' }
    ]
  }
]

const referenceSidebar: DefaultTheme.SidebarItem[] = [
  {
    text: 'Technical reference',
    items: [
      { text: 'How the pipeline works', link: '/reference/pipeline' },
      { text: 'Captions and speaker checks', link: '/reference/captions' },
      { text: 'Post desk and ranking', link: '/reference/post-desk' },
      { text: 'Recording and clean-up', link: '/reference/recording' },
      { text: 'Publishing and notifications', link: '/reference/publishing' },
      { text: 'Web app and API', link: '/reference/api' },
      { text: 'Tighter-cut experiment', link: '/reference/cuts' },
      { text: 'Contributing', link: '/contributing' }
    ]
  }
]

export default defineConfig({
  title: 'stream-clips',
  description: 'Set up your own Twitch clip pipeline, review clips, and choose what to publish.',
  lang: 'en-US',
  // Set DOCS_BASE=/stream-clip-docs/ for GitHub project Pages, or another hosting subpath.
  base: process.env.DOCS_BASE || '/',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${process.env.DOCS_BASE || '/'}favicon.svg` }]],
  lastUpdated: true,
  appearance: true,
  ignoreDeadLinks: false,
  srcExclude: ['maintainers/**'],
  markdown: {
    lineNumbers: true,
    config(md) {
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, index, options, env, renderer) => {
        if (tokens[index].info.trim() === 'mermaid') {
          return `<MermaidDiagram source="${encodeURIComponent(tokens[index].content)}" />`
        }
        return fence(tokens, index, options, env, renderer)
      }
    }
  },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'stream-clips',
    nav: [
      { text: 'User guide', link: '/guide/requirements', activeMatch: '^/guide/' },
      { text: 'Operations', link: '/operations/commands', activeMatch: '^/operations/' },
      { text: 'Developer reference', link: '/reference/pipeline', activeMatch: '^/(reference/|contributing)' }
    ],
    sidebar: {
      '/guide/': userSidebar,
      '/operations/': operationsSidebar,
      '/reference/': referenceSidebar,
      '/contributing': referenceSidebar
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: repo }],
    editLink: { pattern: 'https://github.com/slugb0t/stream-clip-docs/edit/main/docs/:path', text: 'Edit this page on GitHub' },
    outline: { level: [2, 3] },
    footer: {
      message: `Released under the <a href="${repo}/blob/main/LICENSE">MIT License</a>.`
    }
  }
})
