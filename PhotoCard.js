/**
 * PhotoCard Component (Non-Accessible Version)
 *
 * This is the BEFORE version - it works visually but lacks
 * accessibility support. Compare with AccessiblePhotoCard
 * to see the improvements you'll make.
 *
 * Issues with this component:
 * - No accessibilityLabel (screen readers can't describe it)
 * - No accessibilityRole (unclear what type of element it is)
 * - No accessibilityState (selection not announced)
 * - Delete action not announced
 * - Touch targets may be too small
 */

import { View, Image, TouchableOpacity, Text, StyleSheet } from 'react-native';

function PhotoCard({ photo, onPress, onDelete, isSelected }) {
  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity
        onPress={onPress}
        style={[styles.card, isSelected && styles.cardSelected]}
      >
        <Image source={{ uri: photo.uri }} style={styles.thumbnail} />

        {isSelected && (
          <View style={styles.selectedBadge}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(photo.id)} style={styles.deleteButton}>
        <Text style={styles.deleteIcon}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    position: 'relative',
    margin: 4,
  },
  card: {
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardSelected: {
    borderColor: '#0066cc',
  },
  thumbnail: {
    width: 120,
    height: 120,
  },
  selectedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#0066cc',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  deleteButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteIcon: {
    fontSize: 16,
  },
});

export default PhotoCard;
