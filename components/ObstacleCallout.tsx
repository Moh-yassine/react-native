import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Linking, Platform, StyleSheet, TouchableOpacity } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { Obstacle } from '@/types';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';

interface ObstacleCalloutProps {
  obstacle: Obstacle;
  onClose: () => void;
}

export function ObstacleCallout({ obstacle, onClose }: ObstacleCalloutProps) {
  const { colors } = useTheme();

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getObstacleIcon = (title: string) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('feu') || lowerTitle.includes('tricolore')) {
      return 'stop-circle';
    } else if (lowerTitle.includes('route') || lowerTitle.includes('coup')) {
      return 'road';
    } else if (lowerTitle.includes('ferrée') || lowerTitle.includes('train')) {
      return 'train';
    } else if (lowerTitle.includes('personne') || lowerTitle.includes('appel')) {
      return 'person';
    } else if (lowerTitle.includes('pont') || lowerTitle.includes('passage')) {
      return 'bridge';
    } else {
      return 'warning';
    }
  };

  const openInMaps = () => {
    if (obstacle.latitude && obstacle.longitude) {
      const url = `https://www.google.com/maps?q=${obstacle.latitude},${obstacle.longitude}`;
      if (Platform.OS === 'web') {
        window.open(url, '_blank');
      } else {
        Linking.openURL(url);
      }
    }
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.surface }]}>
      <ThemedView style={styles.header}>
        <ThemedView style={styles.titleContainer}>
          <Ionicons 
            name={getObstacleIcon(obstacle.title)} 
            size={24} 
            color={colors.primary} 
            style={styles.icon}
          />
          <ThemedText type="defaultSemiBold" style={[styles.title, { color: colors.text }]}>
            {obstacle.title}
          </ThemedText>
        </ThemedView>
        <TouchableOpacity
          onPress={onClose}
          style={[styles.closeButton, { backgroundColor: colors.error + '20' }]}
        >
          <Ionicons name="close" size={16} color={colors.error} />
        </TouchableOpacity>
      </ThemedView>
      
      <ThemedText style={[styles.description, { color: colors.textSecondary }]}>
        {obstacle.description}
      </ThemedText>
      
      {obstacle.latitude && obstacle.longitude && (
        <ThemedView style={styles.coordinatesSection}>
          <ThemedView style={[styles.coordinatesContainer, { backgroundColor: colors.primary + '20' }]}>
            <Ionicons name="location" size={16} color={colors.success} />
            <ThemedText style={[styles.coordinates, { color: colors.primary }]}>
              {obstacle.latitude.toFixed(6)}, {obstacle.longitude.toFixed(6)}
            </ThemedText>
          </ThemedView>
          
          <TouchableOpacity
            style={[styles.mapsButton, { backgroundColor: colors.primary }]}
            onPress={openInMaps}
          >
            <Ionicons name="navigate" size={16} color="white" />
            <ThemedText style={styles.mapsButtonText}>
              Ouvrir dans Maps
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      )}
      
      <ThemedView style={styles.footer}>
        <ThemedView style={styles.dateContainer}>
          <Ionicons name="time" size={14} color={colors.textSecondary} />
          <ThemedText style={[styles.date, { color: colors.textSecondary }]}>
            Ajouté le {formatDate(obstacle.createdAt)}
          </ThemedText>
        </ThemedView>
        {obstacle.latitude && obstacle.longitude && (
          <ThemedView style={styles.statusContainer}>
            <Ionicons name="checkmark-circle" size={14} color={colors.success} />
            <ThemedText style={[styles.status, { color: colors.success }]}>Localisé</ThemedText>
          </ThemedView>
        )}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 280,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    flex: 1,
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  coordinatesSection: {
    marginBottom: 12,
  },
  coordinatesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  coordinates: {
    fontSize: 12,
    marginLeft: 6,
    fontFamily: 'monospace',
  },
  mapsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 6,
    gap: 6,
  },
  mapsButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    fontSize: 12,
    marginLeft: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  status: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '600',
  },
});
