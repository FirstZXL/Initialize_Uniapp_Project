import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import UniKuRoot from '@uni-ku/root'
import path from 'path'

// https://vitejs.dev/config/
export default async () => {
  // UnoCSS 是一个原子 CSS 引擎, 动态导入 UnoCSS 插件，兼容 HBuilderX
  const UnoCSS = (await import('unocss/vite')).default

  return defineConfig({
    plugins: [
      UniKuRoot(),
      uni(),
      UnoCSS({ mode: 'per-module' })
    ], 
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    }
  });
}
