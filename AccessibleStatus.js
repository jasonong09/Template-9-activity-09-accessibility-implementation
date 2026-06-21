/**
 * AccessibleStatus
 *
 * TODO #4: Make state changes audible to a screen-reader user.
 *
 * Required:
 *  - Announce when loading begins (polite priority).
 *  - Announce when success arrives (polite priority).
 *  - Announce errors with assertive priority so they interrupt.
 *  - Tag each container with a sensible role (progress / alert) and live
 *    region so the system can re-announce on update.
 *
 * Verify: With VoiceOver on, the loading message is read once when it
 * appears. An error caused mid-flow interrupts whatever's being read; a
 * success message is announced when the user pauses.
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';

function AccessibleStatus({
  loading,
  error,
  success,
  loadingMessage = 'Loading...',
  successMessage,
  errorMessage,
}) {
  useEffect(() => {
    if (loading) {
      AccessibilityInfo.announceForAccessibility(loadingMessage);
    }
  }, [loading, loadingMessage]);

  useEffect(() => {
    if (success && successMessage) {
      AccessibilityInfo.announceForAccessibility(successMessage);
    }
  }, [success, successMessage]);

  useEffect(() => {
    if (error && errorMessage) {
      AccessibilityInfo.announceForAccessibility(`Error: ${errorMessage}`);
    }
  }, [error, errorMessage]);

  if (loading) {
    return (
      <View
        style={styles.statusContainer}
        accessibilityRole="progressbar"
        accessibilityLiveRegion="polite"
      >
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.statusText}>{loadingMessage}</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={[styles.statusContainer, styles.errorContainer]}
        accessibilityRole="alert"
        accessibilityLiveRegion="assertive"
      >
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{errorMessage}</Text>
      </View>
    );
  }

  if (success) {
    return (
      <View
        style={[styles.statusContainer, styles.successContainer]}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
      >
        <Text style={styles.successIcon}>✓</Text>
        <Text style={styles.successText}>{successMessage}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    margin: 16,
  },
  statusText: { marginLeft: 12, fontSize: 16, color: '#333333' },
  errorContainer: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#dc2626',
  },
  errorIcon: { fontSize: 24 },
  errorText: { marginLeft: 12, fontSize: 16, color: '#dc2626' },
  successContainer: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#22c55e',
  },
  successIcon: { fontSize: 24, color: '#22c55e' },
  successText: { marginLeft: 12, fontSize: 16, color: '#22c55e' },
});

export default AccessibleStatus;
