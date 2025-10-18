const isProduction = import.meta.env.PROD;

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LogLevelValue: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const currentLogLevel: LogLevel = isProduction ? 'info' : 'debug';

export const createLogger = (name: string) => {
  const log = (level: LogLevel, ...args: any[]) => {
    if (LogLevelValue[level] >= LogLevelValue[currentLogLevel]) {
      console[level](`[${name}]`, ...args);
    }
  };

  return {
    debug: (...args: any[]) => log('debug', ...args),
    info: (...args: any[]) => log('info', ...args),
    warn: (...args: any[]) => log('warn', ...args),
    error: (...args: any[]) => log('error', ...args),
  };
};