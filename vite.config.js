import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/livesplit-file-merger/",
  plugins: [react()],
  define: {
    __PROJECT_NAME__: JSON.stringify("LiveSplit File Merger"),
    __PROJECT_REPOSITORY__: JSON.stringify("https://github.com/ordinaryrta/livesplit-file-merger"),
    __AUTHOR__: JSON.stringify("OrdinaryRTA"),
    __AUTHOR_PROFILE__: JSON.stringify("https://github.com/ordinaryrta"),
    __TINY_URL_LINK__: JSON.stringify(JSON.stringify('https://tinyurl.com/hpjfm26h')),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().split("T")[0]),
  },
})
