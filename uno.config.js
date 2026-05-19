import { defineConfig } from 'unocss'
import { presetUni } from '@uni-helper/unocss-preset-uni'

export default defineConfig({
  presets: [
    presetUni({
      uno: {
        important: '#app'
      }
    })
    //  presetUni({
    //   important: '#app'
    // })
  ],
  shortcuts: {
    'f-col': 'flex flex-col',
    'f-row': 'flex flex-row',
    'f-center': 'flex justify-center items-center',
    'section-title': 'text-[28rpx] font-semibold text-black mb-[16rpx] block',
  },
  theme: {
    //  platforms: {
    //   'my-cross': 'h5', // 自定义跨平台前缀
    // }
  },
  rules: [
    ['pt-safe', { 'padding-top': 'var(--status-bar-height)' }],
    ['pb-safe', { 'padding-bottom': 'var(--window-bottom)' }],
  ]
})
