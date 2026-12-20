/**
 * @description 拦截器
 */

import axios, { type InternalAxiosRequestConfig, type AxiosResponse } from 'axios'
import myMessage from '@/utils/myMessage'

// axios实例
const instance = axios.create({
  timeout: 5000
})

instance.interceptors.request.use(
  (request: InternalAxiosRequestConfig) => {
    const timestamp = new Date().getTime()
    // 添加时间戳

    request.params = {
      _: timestamp,
      ...request.params
    }

    return request
  },
  (error) => {
    return Promise.reject(error)
  }
)

instance.interceptors.response.use(
  (response: AxiosResponse) => {
    const data = response.data

    if (data && typeof data === 'object') {
      if (
        data.status === false ||
        (data.status === undefined && typeof data.code === 'number')
      ) {
        return Promise.reject(data)
      }
    }
    return response
  },
  (error) => {
    const message = error?.response?.data?.msg || error?.msg || '请求失败'
    myMessage({
      type: 'error',
      message
    })
    return Promise.reject(error?.response?.data || error)
  }
)

export default instance
