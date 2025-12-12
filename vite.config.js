import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  //配置支持别名
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  server:{
    hmr: true,
    //主动开启热更新
  }
})
