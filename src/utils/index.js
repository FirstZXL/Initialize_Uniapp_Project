// ==================== Loading 控制 ====================

let loadingCount = 0
let loadingTimer = null

/**
 * 显示 loading
 * @param {string} text loading 文字
 * @param {number} delay 延迟显示（ms），避免一闪而过
 */
export const showLoading = (text, delay = 200) => {
  if (loadingCount === 0) {
    loadingTimer = setTimeout(() => {
      uni.showLoading({
        title: text || '加载中...',
        mask: true
      })
    }, delay)
  }
  loadingCount++
}

/**
 * 隐藏 loading
 * @param {boolean} immediate 是否立即隐藏（跳过延迟）
 */
export const hideLoading = (immediate = false) => {
  loadingCount--
  if (loadingCount <= 0) {
    loadingCount = 0
    if (loadingTimer) {
      clearTimeout(loadingTimer)
      loadingTimer = null
    }
    if (immediate) {
      uni.hideLoading()
    } else {
      setTimeout(() => {
        uni.hideLoading()
      }, 100)
    }
  }
}

// ==================== 提示相关 ====================

/** 显示成功提示 */
export const showSuccess = (title, duration = 1500) => {
  uni.showToast({
    title,
    icon: 'success',
    duration
  })
}

/** 显示错误提示 */
export const showError = (title, duration = 2000) => {
  uni.showToast({
    title,
    icon: 'none',
    duration
  })
}

/** 显示普通提示 */
export const showToast = (title, duration = 1500) => {
  uni.showToast({
    title,
    icon: 'none',
    duration
  })
}

/** 显示加载中提示（不可关闭） */
export const showLoadingModal = (title = '加载中...') => {
  uni.showLoading({
    title,
    mask: true
  })
}

/** 隐藏加载提示 */
export const hideLoadingModal = () => {
  uni.hideLoading()
}

// ==================== 工具函数 ====================

/**
 * 将对象转换为 URL 查询字符串
 */
export const encodeParams = (params) => {
  const parts = []
  for (const key in params) {
    if (params[key] !== undefined && params[key] !== null) {
      const value = typeof params[key] === 'object'
        ? JSON.stringify(params[key])
        : String(params[key])
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    }
  }
  return parts.join('&')
}

/**
 * 获取应用版本
 */
export const getAppVersion = () => {
  // #ifdef APP-PLUS
  const appInfo = plus.runtime.getProperty(plus.runtime.appid)
  return appInfo?.version || '1.0.0'
  // #endif
  // #ifndef APP-PLUS
  return '1.0.0'
  // #endif
}

/**
 * 打印日志（仅开发环境）
 */
export const log = (...args) => {
  // #ifdef H5
  if (import.meta.env.DEV) {
    console.log('[LOG]', ...args)
  }
  // #endif
}

/**
 * 打印请求日志
 */
export const logRequest = (url, method, header, body) => {
  // #ifdef H5
  if (import.meta.env.DEV) {
    console.log('========== 请求 ==========')
    console.log('URL:', url)
    // console.log('Method:', method)
    console.log('Headers:', header)
    if (body) console.log('Body:', body)
    console.log('===========================')
  }
  // #endif
}

/**
 * 打印响应日志
 */
export const logResponse = (url, statusCode, data) => {
  // #ifdef H5
  if (import.meta.env.DEV) {
    console.log('========== 响应 ==========')
    console.log('URL:', url)
    console.log('Status:', statusCode)
    console.log('Data:', data)
    console.log('===========================')
  }
  // #endif
}
