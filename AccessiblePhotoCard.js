/**
 * AccessiblePhotoCard
 *
 * TODO #1: Make this card understandable to a VoiceOver / TalkBack user.
 *
 * Required:
 *  - Each photo announces its date (and album name when present).
 *  - The card exposes its selected/unselected state.
 *  - The delete button announces *which* photo it will delete.
 *  - Tapping delete fires a separate screen-reader announcement after the
 *    onDelete callback so the user knows the action succeeded.
 *  - The delete button's hit area is at least 44×44pt.
 *
 * Verify: With VoiceOver on, swiping the gallery names each photo, and
 * deleting one announces the removal without you re-reading the screen.
 */

import {
  View,
  Image,
  TouchableOpacity,
  Text,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';

function AccessiblePhotoCard({ photo, onPress, onDelete, isSelected }) {
  const photoDescription = getPhotoDescription(photo);

  const handleDelete = () => {
    onDelete(photo.id);
    // TODO #1: Announce the deletion via AccessibilityInfo so the user knows
    // the action succeeded.
    AccessibilityInfo.announceForAccessibility('Photo deleted');
  };

  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity
        onPress={onPress}
        style={[styles.card, isSelected && styles.cardSelected]}
        // TODO #1: Add the accessibility props that describe this card and
        // its selected state.
        accessibilityLabel={photoDescription}
        accessibilityRole="button"
        accessibilityState={{ selected: isSelected }}
      >
        <Image
          source={{ uri: photo.uri }}
          style={styles.thumbnail}
          // TODO #1: Make sure the image carries the same description.
          accessibilityLabel={photoDescription}
        />

        {isSelected && (
          <View style={styles.selectedBadge}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleDelete}
        // TODO #1: Add the accessibility props for the delete button. Make
        // sure the label includes the photo description so the user knows
        // *which* photo they're deleting.
        style={styles.deleteButton}
        accessibilityRole='button'
        accessibilityLabel={`Delete ${photoDescription}`}
        // TODO #1: Bump this up to a 44×44 hit target.
        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      >
        <Text style={styles.deleteIcon}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
}

function getPhotoDescription(photo) {
  const date = new Date(photo.createdAt);
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  // 1. 如果有相册，返回包含相册名的句子
  const album = photo.albumName || photo.album;
  if (album) {
    return `Photo taken on ${formattedDate} in album ${album}`;
  }
  // 2. 如果没有相册，返回原有的默认句子
  return `Photo taken on ${formattedDate}`;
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
    // TODO #1: Bump this up to a 44×44 hit target.
  },
  deleteIcon: {
    fontSize: 16,
  },
});

export default AccessiblePhotoCard;
