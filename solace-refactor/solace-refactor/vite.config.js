import { defineConfig } from 'vite'
import pandacss from '@pandacss/vite'


// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [pandacss({ transform: true })]

})
