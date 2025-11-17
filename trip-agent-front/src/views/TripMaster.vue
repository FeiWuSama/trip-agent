<template>
  <div class="chat-container">
    <header class="chat-header">
      <button class="back-button" @click="goBack">← 返回</button>
      <h1 class="chat-title">AI旅游规划大师</h1>
      <div class="chat-id">会话ID: {{ chatId }}</div>
    </header>
    
    <div class="chat-messages" ref="messagesContainer">
      <div 
        v-for="(message, index) in messages" 
        :key="index" 
        :class="['message', message.role === 'user' ? 'user-message' : 'ai-message']"
      >
        <div class="message-content">{{ message.content }}</div>
        <div class="message-time">{{ formatTime(message.timestamp) }}</div>
      </div>
      
      <div v-if="isTyping" class="message ai-message">
        <div class="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
    
    <div class="chat-input-container">
      <div class="input-wrapper">
        <textarea 
          v-model="inputMessage" 
          class="chat-input" 
          placeholder="请输入您的旅行需求..."
          rows="3"
          @keydown.enter.prevent="handleEnter"
          :disabled="isTyping"
        ></textarea>
        <button 
          class="send-button" 
          @click="sendMessage" 
          :disabled="!inputMessage.trim() || isTyping"
        >
          发送
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, nextTick, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { createSSE } from '../utils/api'

export default {
  name: 'TripMaster',
  setup() {
    const router = useRouter()
    const messages = ref([])
    const inputMessage = ref('')
    const isTyping = ref(false)
    const messagesContainer = ref(null)
    const chatId = ref('')
    let eventSource = null
    
    // 生成唯一的聊天ID
    const generateChatId = () => {
      return 'trip_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    }
    
    // 初始化聊天ID
    onMounted(() => {
      chatId.value = generateChatId()
      // 添加欢迎消息
      messages.value.push({
        role: 'ai',
        content: '您好！我是AI旅游规划大师，很高兴为您服务。请告诉我您的旅行需求，例如目的地、时间、预算等信息，我将为您制定详细的旅行计划。',
        timestamp: new Date()
      })
    })
    
    // 组件卸载时关闭SSE连接
    onUnmounted(() => {
      if (eventSource) {
        eventSource.close()
      }
    })
    
    // 发送消息
    const sendMessage = () => {
      if (!inputMessage.value.trim() || isTyping.value) return
      
      // 添加用户消息
      const userMessage = {
        role: 'user',
        content: inputMessage.value,
        timestamp: new Date()
      }
      messages.value.push(userMessage)
      
      // 清空输入框
      const messageContent = inputMessage.value
      inputMessage.value = ''
      
      // 滚动到底部
      scrollToBottom()
      
      // 显示AI正在输入
      isTyping.value = true
      
      // 创建AI消息占位符
      const aiMessageIndex = messages.value.length
      messages.value.push({
        role: 'ai',
        content: '',
        timestamp: new Date()
      })
      
      // 建立SSE连接
      if (eventSource) {
        eventSource.close()
      }
      
      eventSource = createSSE(
        '/api/ai/trip_master/chat/sse',
        {
          message: messageContent,
          chatId: chatId.value
        },
        // onMessage
        (data) => {
          // 更新AI消息内容
          messages.value[aiMessageIndex].content += data
          scrollToBottom()
        },
        // onError
        (error) => {
          console.error('SSE错误:', error)
          isTyping.value = false
          messages.value[aiMessageIndex].content = '抱歉，连接服务器时出现错误，请稍后再试。'
        },
        // onClose
        () => {
          isTyping.value = false
          console.log('SSE连接已关闭')
        }
      )
    }
    
    // 处理回车键
    const handleEnter = (event) => {
      if (!event.shiftKey) {
        sendMessage()
      }
    }
    
    // 滚动到底部
    const scrollToBottom = () => {
      nextTick(() => {
        if (messagesContainer.value) {
          messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
        }
      })
    }
    
    // 格式化时间
    const formatTime = (timestamp) => {
      const date = new Date(timestamp)
      return date.toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }
    
    // 返回主页
    const goBack = () => {
      router.push('/')
    }
    
    return {
      messages,
      inputMessage,
      isTyping,
      messagesContainer,
      chatId,
      sendMessage,
      handleEnter,
      formatTime,
      goBack
    }
  }
}
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f5f5;
}

.chat-header {
  display: flex;
  align-items: center;
  padding: 1rem;
  background-color: #4a6cf7;
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.back-button {
  background: none;
  border: none;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  margin-right: 1rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.back-button:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.chat-title {
  flex: 1;
  font-size: 1.2rem;
  margin: 0;
}

.chat-id {
  font-size: 0.8rem;
  opacity: 0.8;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.message {
  max-width: 80%;
  padding: 0.75rem 1rem;
  border-radius: 18px;
  position: relative;
}

.user-message {
  align-self: flex-end;
  background-color: #4a6cf7;
  color: white;
  border-bottom-right-radius: 4px;
}

.ai-message {
  align-self: flex-start;
  background-color: white;
  color: #333;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.message-content {
  white-space: pre-wrap;
  word-wrap: break-word;
}

.message-time {
  font-size: 0.7rem;
  margin-top: 0.25rem;
  opacity: 0.7;
  text-align: right;
}

.user-message .message-time {
  color: rgba(255, 255, 255, 0.7);
}

.ai-message .message-time {
  color: rgba(0, 0, 0, 0.5);
}

.typing-indicator {
  display: flex;
  gap: 0.25rem;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background-color: #888;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes typing {
  0%, 80%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.chat-input-container {
  padding: 1rem;
  background-color: white;
  border-top: 1px solid #e0e0e0;
}

.input-wrapper {
  display: flex;
  gap: 0.5rem;
  align-items: flex-end;
}

.chat-input {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 18px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  resize: none;
  outline: none;
  font-family: inherit;
  max-height: 120px;
}

.chat-input:focus {
  border-color: #4a6cf7;
}

.send-button {
  background-color: #4a6cf7;
  color: white;
  border: none;
  border-radius: 18px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.send-button:hover:not(:disabled) {
  background-color: #3a5ce5;
}

.send-button:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
}
</style>