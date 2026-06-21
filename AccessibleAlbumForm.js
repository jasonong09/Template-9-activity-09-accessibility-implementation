/**
 * AccessibleAlbumForm
 *
 * TODO #3: Make the form usable with a screen reader only.
 *
 * Required:
 *  - The title announces as a heading.
 *  - Each TextInput links to its visible label (the labels already have
 *    `nativeID`s — wire them up).
 *  - Required vs optional fields are announced.
 *  - Validation errors are announced as soon as they appear, with focus
 *    moved back to the field that's wrong.
 *  - Successful create is announced.
 *  - The error container exposes itself as an alert / live region so it's
 *    re-read whenever the message changes.
 *  - Cancel / Submit buttons announce what they do.
 *
 * Verify: With VoiceOver on, an empty submit announces the error within a
 * second; focus returns to the album-name field; correcting the value and
 * re-submitting announces success.
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';

function AccessibleAlbumForm({ onSubmit, onCancel }) {
  const [albumName, setAlbumName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const nameInputRef = useRef(null);
  const descriptionInputRef = useRef(null);

  const validateAndSubmit = () => {
    setError('');

    if (!albumName.trim()) {
      const errorMessage = 'Album name is required';
      setError(errorMessage);
      AccessibilityInfo.announceForAccessibility(errorMessage);
      nameInputRef.current?.focus();
      return;
    }

    if (albumName.length > 50) {
      const errorMessage = 'Album name must be 50 characters or less';
      setError(errorMessage);
      AccessibilityInfo.announceForAccessibility(errorMessage);
      nameInputRef.current?.focus();
      return;
    }

    onSubmit({ name: albumName.trim(), description: description.trim() });
    AccessibilityInfo.announceForAccessibility(`Album ${albumName.trim()} created`);
  };

  return (
    <View style={styles.form}>
      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        Create New Album
      </Text>

      <View style={styles.fieldContainer}>
        <Text style={styles.label} nativeID="album-name-label">
          Album Name *
        </Text>

        <TextInput
          ref={nameInputRef}
          value={albumName}
          onChangeText={setAlbumName}
          placeholder="Enter album name"
          maxLength={50}
          accessibilityLabel="Album name, required"
          accessibilityLabelledBy="album-name-label"
          style={[styles.input, error && styles.inputError]}
          returnKeyType="next"
          onSubmitEditing={() => descriptionInputRef.current?.focus()}
        />

        <Text
          style={styles.charCount}
          accessibilityLabel={`${albumName.length} of 50 characters used`}
        >
          {albumName.length}/50
        </Text>
      </View>

      <View style={styles.fieldContainer}>
        <Text style={styles.label} nativeID="album-description-label">
          Description (optional)
        </Text>

        <TextInput
          ref={descriptionInputRef}
          value={description}
          onChangeText={setDescription}
          placeholder="Add a description"
          multiline
          numberOfLines={3}
          accessibilityLabel="Album description, optional"
          accessibilityLabelledBy="album-description-label"
          style={[styles.input, styles.textArea]}
          returnKeyType="done"
          onSubmitEditing={validateAndSubmit}
        />
      </View>

      {error ? (
        <View
          style={styles.errorContainer}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          <Text style={styles.errorText}>⚠ {error}</Text>
        </View>
      ) : null}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={onCancel}
          accessibilityRole="button"
          accessibilityLabel="Cancel"
          accessibilityHint="Discards changes and closes the form"
          style={[styles.button, styles.cancelButton]}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={validateAndSubmit}
          accessibilityRole="button"
          accessibilityLabel="Create Album"
          accessibilityHint="Saves the new album with the provided details"
          style={[styles.button, styles.submitButton]}
        >
          <Text style={styles.submitButtonText}>Create Album</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 20, backgroundColor: '#ffffff', borderRadius: 12 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a' },
  fieldContainer: { marginBottom: 16 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#333333' },
  input: {
    borderWidth: 2, borderColor: '#cccccc', borderRadius: 8, padding: 12,
    fontSize: 16, color: '#1a1a1a', backgroundColor: '#f9f9f9',
  },
  inputError: { borderColor: '#dc2626' },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  charCount: { fontSize: 12, color: '#666666', textAlign: 'right', marginTop: 4 },
  errorContainer: {
    backgroundColor: '#fef2f2', padding: 12, borderRadius: 8,
    marginBottom: 16, borderLeftWidth: 4, borderLeftColor: '#dc2626',
  },
  errorText: { color: '#dc2626', fontSize: 14 },
  buttonRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  button: {
    paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8,
    minWidth: 100, alignItems: 'center', minHeight: 44,
  },
  cancelButton: { backgroundColor: '#e5e5e5' },
  cancelButtonText: { color: '#333333', fontSize: 16, fontWeight: '600' },
  submitButton: { backgroundColor: '#0066cc' },
  submitButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});

export default AccessibleAlbumForm;
