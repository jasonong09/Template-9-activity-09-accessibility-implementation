/**
// claude-template-fix: codeblock-v2
 * GalleryScreen - Main photo gallery screen
 *
 * This screen is already accessible in basic ways, but uses
 * the PhotoCard component (non-accessible version).
 *
 * When you complete the TODOs, swap PhotoCard for AccessiblePhotoCard
 * to see the accessibility improvements!
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Modal,
  Alert,
  Platform,
} from 'react-native';

// Cross-platform alert utility (works on web, iOS, and Android)
const showAlert = (title, message, buttons = [{ text: 'OK' }]) => {
  if (Platform.OS === 'web') {
    const result = window.confirm(`${title}\n\n${message}`);
    const okButton = buttons.find(b => b.text === 'OK' || b.style !== 'cancel');
    const cancelButton = buttons.find(b => b.style === 'cancel');
    if (result && okButton?.onPress) okButton.onPress();
    if (!result && cancelButton?.onPress) cancelButton.onPress();
  } else {
    Alert.alert(title, message, buttons);
  }
};

import AccessiblePhotoCard from '../AccessiblePhotoCard';
import AccessibleIconButton from '../AccessibleIconButton';
import AccessibleAlbumForm from '../AccessibleAlbumForm';
import AccessibleStatus from '../AccessibleStatus';
import { SAMPLE_PHOTOS } from '../utils/SamplePhotos';

function GalleryScreen() {
  const [photos, setPhotos] = useState(SAMPLE_PHOTOS);
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [showAlbumForm, setShowAlbumForm] = useState(false);
  const [status, setStatus] = useState({ loading: false, error: null, success: null });

  const togglePhotoSelection = (photoId) => {
    setSelectedPhotos(prev =>
      prev.includes(photoId)
        ? prev.filter(id => id !== photoId)
        : [...prev, photoId]
    );
  };

  const handleDeletePhoto = (photoId) => {
    showAlert(
      'Delete Photo',
      'Are you sure you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setPhotos(prev => prev.filter(p => p.id !== photoId));
            setSelectedPhotos(prev => prev.filter(id => id !== photoId));
            setStatus({
              loading: false,
              error: null,
              success: true,
            });
            setTimeout(() => setStatus({ loading: false, error: null, success: null }), 3000);
          },
        },
      ]
    );
  };

  const handleCreateAlbum = (albumData) => {
    setShowAlbumForm(false);
    setStatus({ loading: true, error: null, success: null });

    // Simulate API call
    setTimeout(() => {
      setStatus({
        loading: false,
        error: null,
        success: true,
      });
      setTimeout(() => setStatus({ loading: false, error: null, success: null }), 3000);
    }, 1500);
  };

  const renderPhotoItem = ({ item }) => (
    <AccessiblePhotoCard
      photo={item}
      onPress={() => togglePhotoSelection(item.id)}
      onDelete={handleDeletePhoto}
      isSelected={selectedPhotos.includes(item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text
          style={styles.title}
          accessibilityRole="header"
        >
          Creative Studio
        </Text>
        <Text style={styles.subtitle}>
          {photos.length} photos • {selectedPhotos.length} selected
        </Text>
      </View>

      {/* Status indicator */}
      <AccessibleStatus
        loading={status.loading}
        error={!!status.error}
        success={!!status.success}
        loadingMessage="Creating album..."
        successMessage="Photo deleted successfully!"
        errorMessage={status.error}
      />

      {/* Photo Grid */}
      <FlatList
        data={photos}
        renderItem={renderPhotoItem}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={styles.photoGrid}
        accessible={true}
        accessibilityLabel={`Photo gallery with ${photos.length} photos`}
      />

      {/* Action Button */}
      <View style={styles.actionButton}>
        <AccessibleIconButton
          icon="📁"
          label="Create album"
          hint="Opens form to create a new photo album"
          onPress={() => setShowAlbumForm(true)}
          size="large"
          disabled={selectedPhotos.length === 0}
        />
      </View>

      {/* Album Creation Modal */}
      <Modal
        visible={showAlbumForm}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAlbumForm(false)}
        accessible={true}
        accessibilityViewIsModal={true}
      >
        <View style={styles.modalOverlay}>
          <AccessibleAlbumForm
            onSubmit={handleCreateAlbum}
            onCancel={() => setShowAlbumForm(false)}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  photoGrid: {
    padding: 8,
  },
  actionButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});

export default GalleryScreen;
