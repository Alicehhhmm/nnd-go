import DefaultTheme from 'vitepress/theme'
// @ts-expect-error Vite handles CSS imports at runtime.
import './custom.css'

export default DefaultTheme
