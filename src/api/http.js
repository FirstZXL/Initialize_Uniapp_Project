import { BASE_URL, APP_ID, TIMEOUT, SUCCESS_CODE, TOKEN_INVALID } from './config'

import { getToken, jumpToLogin } from '@/utils/token'
import { showLoading, hideLoading, showError, logRequest, logResponse } from '@/utils'

const buildHeader = (isForm, ignoreToken = false) => {
  const header = {
    'appId': APP_ID
  }

  if (isForm) {
    header['content-type'] = 'application/x-www-form-urlencoded'
  } else {
    header['content-type'] = 'application/json'
  }

  if (!ignoreToken) {
    const token = getToken()
    if (token) {
      header['token'] = token
    }
  }

  return header
}

export const request = (options) => {
  return new Promise((resolve, reject) => {
    const {
      url,
      method = 'POST',
      data,
      params,
      isForm = true,
      showLoading: needLoading = false,
      loadingText,
      ignoreToken = false,
      ignoreError = false
    } = options

    if (needLoading) {
      showLoading(loadingText)
    }

    let fullUrl = url.startsWith('http') ? url : BASE_URL + url

    let requestBody = { ...data, appId: APP_ID }
    let requestHeader = buildHeader(isForm, ignoreToken)

    if (method === 'GET') {
      const parts = []
      for (const key in requestBody) {
        if (requestBody[key] !== undefined && requestBody[key] !== null) {
          parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(requestBody[key]))}`)
        }
      }
      if (parts.length) {
        fullUrl += (fullUrl.includes('?') ? '&' : '?') + parts.join('&')
      }
      requestBody = undefined
    }
    else if (isForm) {
      const formData = new URLSearchParams()
      for (const key in requestBody) {
        if (requestBody[key] !== undefined && requestBody[key] !== null) {
          formData.append(key, String(requestBody[key]))
        }
      }
      requestBody = formData.toString()
    }

    logRequest(fullUrl, method, requestHeader, requestBody)

    uni.request({
      url: fullUrl,
      method,
      header: requestHeader,
      data: requestBody,
      timeout: TIMEOUT,
      success: (res) => {
        logResponse(fullUrl, res.statusCode, res.data)

        if (needLoading) {
          hideLoading()
        }

        if (res.statusCode !== 200) {
          if (!ignoreError) {
            showError(`网络错误: ${res.statusCode}`)
          }
          reject({ code: -1, msg: `网络错误: ${res.statusCode}` })
          return
        }

        const response = res.data

        if (response.code === TOKEN_INVALID) {
          if (!ignoreError && response.msg) {
            showError(response.msg)
          }
          // jumpToLogin()
          reject(response)
          return
        }

        if (response.code === SUCCESS_CODE) {
          resolve(response.data)
        } else {
          if (!ignoreError && response.msg) {
            showError(response.msg)
          }
          reject(response)
        }
      },
      fail: (err) => {
        if (needLoading) {
          hideLoading()
        }

        console.error('请求失败:', fullUrl, err)

        if (!ignoreError) {
          showError(err.errMsg || '网络请求失败')
        }

        reject({ code: -1, msg: err.errMsg || '网络请求失败' })
      }
    })
  })
}
