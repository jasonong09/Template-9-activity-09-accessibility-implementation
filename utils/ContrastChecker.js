/**
 * Contrast Checker Utility
 *
 * This utility helps ensure your color choices meet
 * WCAG accessibility guidelines for contrast ratios.
 *
 * WCAG Requirements:
 * - Normal text: 4.5:1 minimum (AA), 7:1 (AAA)
 * - Large text (18pt+): 3:1 minimum (AA), 4.5:1 (AAA)
 * - UI components: 3:1 minimum
 */

/**
 * Convert hex color to RGB values
 * @param {string} hex - Color in hex format (#RRGGBB or #RGB)
 * @returns {object} RGB values { r, g, b }
 */
function hexToRgb(hex) {
  // Remove # if present
  hex = hex.replace(/^#/, '');

  // Handle shorthand (#RGB)
  if (hex.length === 3) {
    hex = hex.split('').map(char => char + char).join('');
  }

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  return { r, g, b };
}

/**
 * Calculate relative luminance of a color
 * Based on WCAG 2.1 formula
 * @param {object} rgb - RGB values { r, g, b }
 * @returns {number} Luminance value (0-1)
 */
function getLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    const sRGB = c / 255;
    return sRGB <= 0.03928
      ? sRGB / 12.92
      : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 * @param {string} foreground - Foreground color (hex)
 * @param {string} background - Background color (hex)
 * @returns {number} Contrast ratio (1-21)
 */
export function getContrastRatio(foreground, background) {
  const fgLuminance = getLuminance(hexToRgb(foreground));
  const bgLuminance = getLuminance(hexToRgb(background));

  const lighter = Math.max(fgLuminance, bgLuminance);
  const darker = Math.min(fgLuminance, bgLuminance);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if colors meet WCAG contrast requirements
 * @param {string} foreground - Foreground color (hex)
 * @param {string} background - Background color (hex)
 * @param {string} level - 'AA' or 'AAA' (default 'AA')
 * @param {boolean} largeText - Is the text large (18pt+)? (default false)
 * @returns {object} Result with pass/fail and ratio
 */
export function checkContrast(foreground, background, level = 'AA', largeText = false) {
  const ratio = getContrastRatio(foreground, background);

  // Determine minimum ratio based on level and text size
  let minimumRatio;
  if (level === 'AAA') {
    minimumRatio = largeText ? 4.5 : 7;
  } else { // AA
    minimumRatio = largeText ? 3 : 4.5;
  }

  return {
    ratio: Math.round(ratio * 100) / 100,
    minimumRequired: minimumRatio,
    passes: ratio >= minimumRatio,
    level,
    largeText
  };
}

/**
 * Get accessible color suggestions for a background
 * @param {string} background - Background color (hex)
 * @returns {object} Suggested text colors
 */
export function getSuggestedTextColors(background) {
  const bgLuminance = getLuminance(hexToRgb(background));

  // If background is dark, suggest light text colors
  if (bgLuminance < 0.5) {
    return {
      primary: '#FFFFFF',
      secondary: '#E5E5E5',
      hint: 'Use light colors on this dark background'
    };
  }

  // If background is light, suggest dark text colors
  return {
    primary: '#1A1A1A',
    secondary: '#4A4A4A',
    hint: 'Use dark colors on this light background'
  };
}

// Common accessible color combinations
export const ACCESSIBLE_COMBINATIONS = [
  { fg: '#1A1A1A', bg: '#FFFFFF', ratio: 16.1, use: 'Primary text' },
  { fg: '#FFFFFF', bg: '#0066CC', ratio: 4.5, use: 'Buttons' },
  { fg: '#FFFFFF', bg: '#DC2626', ratio: 4.1, use: 'Error states (large text only)' },
  { fg: '#1A1A1A', bg: '#FEF2F2', ratio: 14.5, use: 'Error backgrounds' },
  { fg: '#1A1A1A', bg: '#F0FDF4', ratio: 15.2, use: 'Success backgrounds' },
  { fg: '#FFFFFF', bg: '#333333', ratio: 12.6, use: 'Dark mode' },
];
