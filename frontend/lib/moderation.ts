
/**
 * Moderation Utility: Handles word censoring and profanity filtering.
 */

// Default common profanity list (expandable)
const DEFAULT_FORBIDDEN_WORDS = [
  'argo1', 'küfür1', 'kötükelime', 'istenmeyen'
];

/**
 * Censories words in a message based on a list of blocked words.
 */
export const censorText = (text: string, customWords: string[] = []): string => {
  const allForbidden = [...DEFAULT_FORBIDDEN_WORDS, ...customWords];
  if (allForbidden.length === 0) return text;

  // Create a regex that searches for these words (case-insensitive and word-bound)
  const regex = new RegExp(`\\b(${allForbidden.join('|')})\\b`, 'gi');

  return text.replace(regex, (match) => {
    // Keep first and last characters, mask the rest with '*'
    if (match.length <= 2) return '*'.repeat(match.length);
    return match[0] + '*'.repeat(match.length - 2) + match[match.length - 1];
  });
};
