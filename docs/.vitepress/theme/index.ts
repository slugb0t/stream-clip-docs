import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import MermaidDiagram from './MermaidDiagram.vue'
import ProductHome from './ProductHome.vue'
import AppScreenshot from './AppScreenshot.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('MermaidDiagram', MermaidDiagram)
    app.component('ProductHome', ProductHome)
    app.component('AppScreenshot', AppScreenshot)
  }
} satisfies Theme
