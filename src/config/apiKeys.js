// Load Gemini API keys from localStorage
export const getGeminiApiKeys = () => {
  try {
    const savedKeys = localStorage.getItem('gemini_api_keys');
    if (savedKeys) {
      const keys = JSON.parse(savedKeys);
      return keys.map(keyObj => keyObj.key).filter(Boolean);
    }
  } catch (error) {
    console.error('Error loading Gemini API keys:', error);
  }
  return [];
};

export const GEMINI_API_KEYS = getGeminiApiKeys();

export default GEMINI_API_KEYS;