/**
 * AccessibleIconButton
 *
 * TODO #2: Make the icon button understandable on its own.
 *
 * Required:
 *  - Announces its purpose (use `label`).
 *  - Announces what tapping it does (use `hint`).
 *  - Exposes its disabled state to screen readers.
 *  - Stays at a 44×44 minimum hit target (the smallest size already does;
 *    don't shrink it).
 *
 * Verify: With VoiceOver on, focusing the button announces both the label
 * and what activating it will do; in disabled state the screen reader says
 * "dimmed" / "disabled".
 */

import { TouchableOpacity, Text, StyleSheet } from 'react-native';

function AccessibleIconButton({
  icon,
  label,
  hint,
  onPress,
  disabled = false,
  size = 'medium',
}) {
  const buttonSizes = {
    small: { width: 44, height: 44, fontSize: 18 },
    medium: { width: 56, height: 56, fontSize: 24 },
    large: { width: 72, height: 72, fontSize: 32 },
  };

  const sizeConfig = buttonSizes[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled }}
      // TODO #2: Add the accessibility props that describe this button and
      // its current disabled state.
      style={[
        styles.button,
        { width: sizeConfig.width, height: sizeConfig.height },
        disabled && styles.buttonDisabled,
      ]}
    >
      <Text
        style={[
          styles.icon,
          { fontSize: sizeConfig.fontSize },
          disabled && styles.iconDisabled,
        ]}
      >
        {icon}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0066cc',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    minHeight: 44,
  },
  buttonDisabled: {
    backgroundColor: '#cccccc',
  },
  icon: {
    color: '#ffffff',
  },
  iconDisabled: {
    color: '#666666',
  },
});

export default AccessibleIconButton;
