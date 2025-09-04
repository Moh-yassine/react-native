import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { Obstacle } from '@/types';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';

interface ObstacleCardProps {
  obstacle: Obstacle;
  onDelete: (id: string) => void;
}

export function ObstacleCard({ obstacle, onDelete }: ObstacleCardProps) {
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

  return (
    <ThemedView style={[
      styles.card, 
      { 
        backgroundColor: colors.card,
        borderLeftColor: colors.primary
      }
    ]}>
      <ThemedView style={styles.cardHeader}>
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
          onPress={() => onDelete(obstacle.id)}
          style={[styles.deleteButton, { backgroundColor: colors.error + '20' }]}
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
        </TouchableOpacity>
      </ThemedView>
      
      <ThemedText style={[styles.description, { color: colors.textSecondary }]}>
        {obstacle.description}
      </ThemedText>
      
      {obstacle.latitude && obstacle.longitude && (
        <ThemedView style={[styles.coordinatesContainer, { backgroundColor: colors.primary + '20' }]}>
          <Ionicons name="location" size={16} color={colors.success} />
          <ThemedText style={[styles.coordinates, { color: colors.primary }]}>
            {obstacle.latitude.toFixed(6)}, {obstacle.longitude.toFixed(6)}
          </ThemedText>
        </ThemedView>
      )}
      
      <ThemedView style={styles.footer}>
        <ThemedView style={styles.dateContainer}>
          <Ionicons name="time" size={14} color={colors.textSecondary} />
          <ThemedText style={[styles.date, { color: colors.textSecondary }]}>
            {formatDate(obstacle.createdAt)}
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
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderLeftWidth: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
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
  deleteButton: {
    padding: 8,
    borderRadius: 6,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  coordinatesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
  },
  coordinates: {
    fontSize: 12,
    marginLeft: 6,
    fontFamily: 'monospace',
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
