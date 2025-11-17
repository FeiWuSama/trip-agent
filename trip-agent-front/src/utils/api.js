import axios from 'axios'

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 30000
})

// 请求拦截器
api.interceptors.request.use(
  config => {
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    return response
  },
  error => {
    return Promise.reject(error)
  }
)

// SSE请求方法
export function createSSE(url, params, onMessage, onError, onClose) {
  // 构建查询字符串，确保参数正确编码
  const searchParams = new URLSearchParams()
  
  // 添加参数到URLSearchParams对象
  Object.keys(params).forEach(key => {
    if (params[key] !== undefined && params[key] !== null) {
      searchParams.append(key, params[key])
    }
  })
  
  // 构建完整URL，直接使用传入的URL
  const fullUrl = `${url}?${searchParams.toString()}`
  console.log('SSE连接URL:', fullUrl)
  
  // 创建EventSource对象
  const eventSource = new EventSource(fullUrl)
  
  // 添加一个标志，防止重复调用回调
  let isClosed = false
  
  // 监听消息
  eventSource.onmessage = (event) => {
    console.log('SSE收到原始事件:', event)
    console.log('SSE收到消息:', event.data)
    
    // 检查是否是结束标记
    if (event.data === '[DONE]' || 
        event.data === 'DONE' || 
        event.data === '[END]' || 
        event.data === 'END' ||
        event.data === '' ||
        (event.data.includes('"finish": true'))) {
      console.log('SSE流结束，检测到结束标记:', event.data)
      if (!isClosed) {
        isClosed = true
        eventSource.close()
        if (onClose && typeof onClose === 'function') {
          onClose()
        }
      }
      return
    }
    
    if (!isClosed && onMessage && typeof onMessage === 'function') {
      console.log('调用onMessage回调，数据:', event.data)
      onMessage(event.data)
    }
  }
  
  // 监听错误
  eventSource.onerror = (error) => {
    console.error('SSE错误:', error)
    console.log('EventSource readyState:', eventSource.readyState)
    
    // 立即关闭连接，防止自动重试
    if (!isClosed) {
      isClosed = true
      eventSource.close()
      
      // 检查是否是正常结束
      if (eventSource.readyState === EventSource.CLOSED) {
        console.log('SSE连接正常结束')
        if (onClose && typeof onClose === 'function') {
          onClose()
        }
      } else {
        console.log('SSE连接异常')
        if (onError && typeof onError === 'function') {
          onError(error)
        }
      }
    }
  }
  
  // 监听连接打开
  eventSource.onopen = () => {
    console.log('SSE连接已建立')
  }
  
  // 返回一个带有close方法的对象
  return {
    close: () => {
      if (!isClosed) {
        isClosed = true
        eventSource.close()
        console.log('SSE连接已手动关闭')
      }
    },
    readyState: eventSource.readyState,
    CONNECTING: EventSource.CONNECTING,
    OPEN: EventSource.OPEN,
    CLOSED: EventSource.CLOSED
  }
}

// 普通API请求方法
export function request(config) {
  return api(config)
}

export default api