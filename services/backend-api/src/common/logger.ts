export interface LogContext {
  correlationId?: string;
  userId?: string;
  role?: string;
  endpoint?: string;
  [key: string]: any;
}

export class Logger {
  private static sanitize(obj: any): any {
    if (!obj || typeof obj !== 'object') return obj;
    const sensitiveKeys = ['password', 'otp', 'code', 'token', 'refreshToken', 'secret', 'keySecret', 'cvv', 'cardNumber'];
    const sanitized: any = Array.isArray(obj) ? [] : {};

    for (const key of Object.keys(obj)) {
      if (sensitiveKeys.some((s) => key.toLowerCase().includes(s.toLowerCase()))) {
        sanitized[key] = '[REDACTED]';
      } else if (typeof obj[key] === 'object') {
        sanitized[key] = Logger.sanitize(obj[key]);
      } else {
        sanitized[key] = obj[key];
      }
    }
    return sanitized;
  }

  static info(message: string, context?: LogContext) {
    console.log(
      JSON.stringify({
        level: 'INFO',
        timestamp: new Date().toISOString(),
        message,
        context: Logger.sanitize(context),
      })
    );
  }

  static warn(message: string, context?: LogContext) {
    console.warn(
      JSON.stringify({
        level: 'WARN',
        timestamp: new Date().toISOString(),
        message,
        context: Logger.sanitize(context),
      })
    );
  }

  static error(message: string, error?: any, context?: LogContext) {
    console.error(
      JSON.stringify({
        level: 'ERROR',
        timestamp: new Date().toISOString(),
        message,
        error: error?.message || error,
        stack: error?.stack,
        context: Logger.sanitize(context),
      })
    );
  }
}
