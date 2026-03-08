
// Using Vite's environment variable for reliable production detection
// Safely check if import.meta.env exists before accessing DEV to avoid runtime errors
const IS_DEV = import.meta.env?.DEV ?? false;

export const logger = {
  log: (...args: any[]) => { if (IS_DEV) console.log(...args); },
  warn: (...args: any[]) => { if (IS_DEV) console.warn(...args); },
  error: (...args: any[]) => { if (IS_DEV) console.error(...args); }
};
