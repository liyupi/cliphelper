// Works both when installed standalone via npm/npx (@cliphelper/ai-text-cleaner)
// and when executed directly from a fresh git clone with zero npm install.
let cleanerModule;
try {
  cleanerModule = await import('@cliphelper/ai-text-cleaner');
} catch {
  cleanerModule = await import('../../ai-text-cleaner/src/index.mjs');
}

export const {
  cleanAiText,
  detectAnomalies,
  redactSecrets,
  stripUrlTrackingParams,
} = cleanerModule;
