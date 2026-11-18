import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/livesplit-file-merger/",
  plugins: [react()],
  define: {
    __PROJECT_NAME__: JSON.stringify("LiveSplit File Merger"),
    __PROJECT_REPOSITORY__: JSON.stringify("https://github.com/aop-runs/livesplit-file-merger"),
    __AUTHOR__: JSON.stringify("AnOrdinaryPerson"),
    __AUTHOR_PROFILE__: JSON.stringify("https://github.com/aop-runs"),
    __TINY_URL_LINK__: JSON.stringify(JSON.stringify('https://tinyurl.com/2fe8stbn')),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().split("T")[0]),
  },
})
