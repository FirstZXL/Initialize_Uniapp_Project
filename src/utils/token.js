const TOKEN_KEY = 'token'
const USER_INFO_KEY = 'userInfo'

/** 获取 token */
export const getToken = () => {
  return uni.getStorageSync(TOKEN_KEY) || ''
}

/** 设置 token */
export const setToken = (token) => {
  uni.setStorageSync(TOKEN_KEY, token)
}

/** 清除 token */
export const clearToken = () => {
  uni.removeStorageSync(TOKEN_KEY)
  uni.removeStorageSync(USER_INFO_KEY)
}

/** 获取用户信息 */
export const getUserInfo = () => {
  try {
    return uni.getStorageSync(USER_INFO_KEY) || null
  } catch {
    return null
  }
}

/** 设置用户信息 */
export const setUserInfo = (userInfo) => {
  uni.setStorageSync(USER_INFO_KEY, userInfo)
}

/** 清除用户信息 */
export const clearUserInfo = () => {
  uni.removeStorageSync(USER_INFO_KEY)
}

/** 跳转到登录页 */
export const jumpToLogin = (delay = 1500) => {
  setTimeout(() => {
    uni.navigateTo({
      url: '/pages/login/login'
    })
  }, delay)
}
