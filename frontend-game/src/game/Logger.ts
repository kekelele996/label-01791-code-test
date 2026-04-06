// 日志级别
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3
}

// 日志配置
const config = {
  level: LogLevel.INFO,
  prefix: '[ArrowSword]',
  enableConsole: true
}

// 日志记录
const logs: { level: LogLevel; message: string; timestamp: Date; data?: unknown }[] = []
const MAX_LOGS = 100

function formatMessage(level: string, message: string): string {
  const time = new Date().toLocaleTimeString()
  return `${config.prefix} [${time}] [${level}] ${message}`
}

function addLog(level: LogLevel, message: string, data?: unknown): void {
  logs.push({ level, message, timestamp: new Date(), data })
  if (logs.length > MAX_LOGS) {
    logs.shift()
  }
}

export const Logger = {
  setLevel(level: LogLevel): void {
    config.level = level
  },

  debug(message: string, data?: unknown): void {
    if (config.level <= LogLevel.DEBUG) {
      addLog(LogLevel.DEBUG, message, data)
      if (config.enableConsole) {
        console.debug(formatMessage('DEBUG', message), data ?? '')
      }
    }
  },

  info(message: string, data?: unknown): void {
    if (config.level <= LogLevel.INFO) {
      addLog(LogLevel.INFO, message, data)
      if (config.enableConsole) {
        console.info(formatMessage('INFO', message), data ?? '')
      }
    }
  },

  warn(message: string, data?: unknown): void {
    if (config.level <= LogLevel.WARN) {
      addLog(LogLevel.WARN, message, data)
      if (config.enableConsole) {
        console.warn(formatMessage('WARN', message), data ?? '')
      }
    }
  },

  error(message: string, error?: unknown): void {
    if (config.level <= LogLevel.ERROR) {
      addLog(LogLevel.ERROR, message, error)
      if (config.enableConsole) {
        console.error(formatMessage('ERROR', message), error ?? '')
      }
    }
  },

  getLogs(): typeof logs {
    return [...logs]
  },

  clearLogs(): void {
    logs.length = 0
  }
}
