import * as Location from 'expo-location';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';

import { MobileMap } from '@/components/MobileMap';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/contexts/ThemeContext';
import { StorageService } from '@/services/storage';
import { Obstacle } from '@/types';

export default function MapScreen() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [userLocation, setUserLocation] = useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedObstacle, setSelectedObstacle] = useState<Obstacle | null>(null);
  const { colors, toggleTheme } = useTheme();

  useEffect(() => {
    loadData();
  }, []);

  // Recharger les données quand on revient sur cette page
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    try {
      // Charger les obstacles
      const loadedObstacles = await StorageService.loadObstacles();
      setObstacles(loadedObstacles);

      // Obtenir la position de l'utilisateur
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        setUserLocation(location);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      Alert.alert('Erreur', 'Impossible de charger les données de la carte');
    } finally {
      setLoading(false);
    }
  };


  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText style={styles.loadingText}>Chargement de la carte...</ThemedText>
      </ThemedView>
    );
  }

  // Afficher un message pour le web car react-native-maps ne fonctionne pas sur le web
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <ThemedView style={[styles.header, { backgroundColor: colors.primary }]}>
          <ThemedText style={[styles.title, { color: 'white' }]}>
            Carte des Obstacles
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: 'rgba(255,255,255,0.8)' }]}>
            {obstacles.length} obstacle{obstacles.length > 1 ? 's' : ''} localisé{obstacles.length > 1 ? 's' : ''}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.webContainer}>
          <ThemedView style={[styles.webMessage, { backgroundColor: colors.surface }]}>
            <ThemedText style={[styles.webTitle, { color: colors.text }]}>
              📱 Carte disponible sur mobile uniquement
            </ThemedText>
            <ThemedText style={[styles.webDescription, { color: colors.textSecondary }]}>
              La carte interactive n'est disponible que sur les appareils mobiles. 
              Utilisez l'application Expo Go sur votre téléphone pour voir la carte avec les obstacles.
            </ThemedText>
            
            <ThemedView style={styles.obstaclesList}>
              <ThemedText style={[styles.listTitle, { color: colors.text }]}>
                Obstacles localisés :
              </ThemedText>
              {obstacles
                .filter(obstacle => obstacle.latitude && obstacle.longitude)
                .map((obstacle) => (
                  <ThemedView key={obstacle.id} style={[styles.obstacleItem, { backgroundColor: colors.card }]}>
                    <ThemedText style={[styles.obstacleTitle, { color: colors.text }]}>
                      {obstacle.title}
                    </ThemedText>
                    <ThemedText style={[styles.obstacleCoords, { color: colors.textSecondary }]}>
                      📍 {obstacle.latitude?.toFixed(6)}, {obstacle.longitude?.toFixed(6)}
                    </ThemedText>
                  </ThemedView>
                ))}
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ThemedView style={[styles.header, { backgroundColor: colors.primary }]}>
        <ThemedText style={[styles.title, { color: 'white' }]}>
          Carte des Obstacles
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: 'rgba(255,255,255,0.8)' }]}>
          {obstacles.length} obstacle{obstacles.length > 1 ? 's' : ''} localisé{obstacles.length > 1 ? 's' : ''}
        </ThemedText>
      </ThemedView>

      {Platform.OS === 'web' ? (
        <ThemedView style={styles.webContainer}>
          <ThemedView style={[styles.webMessage, { backgroundColor: colors.surface }]}>
            <ThemedText style={[styles.webTitle, { color: colors.text }]}>
              📱 Carte disponible sur mobile uniquement
            </ThemedText>
            <ThemedText style={[styles.webDescription, { color: colors.textSecondary }]}>
              La carte interactive n'est disponible que sur les appareils mobiles. 
              Utilisez l'application Expo Go sur votre téléphone pour voir la carte avec les obstacles.
            </ThemedText>
            
            <ThemedView style={styles.obstaclesList}>
              <ThemedText style={[styles.listTitle, { color: colors.text }]}>
                Obstacles localisés :
              </ThemedText>
              {obstacles
                .filter(obstacle => obstacle.latitude && obstacle.longitude)
                .map((obstacle) => (
                  <ThemedView key={obstacle.id} style={[styles.obstacleItem, { backgroundColor: colors.card }]}>
                    <ThemedText style={[styles.obstacleTitle, { color: colors.text }]}>
                      {obstacle.title}
                    </ThemedText>
                    <ThemedText style={[styles.obstacleCoords, { color: colors.textSecondary }]}>
                      📍 {obstacle.latitude?.toFixed(6)}, {obstacle.longitude?.toFixed(6)}
                    </ThemedText>
                  </ThemedView>
                ))}
            </ThemedView>
          </ThemedView>
        </ThemedView>
      ) : (
        <>
          <MobileMap
            obstacles={obstacles}
            userLocation={userLocation}
            selectedObstacle={selectedObstacle}
            onObstacleSelect={setSelectedObstacle}
            onObstacleClose={() => setSelectedObstacle(null)}
          />

          {/* Légende */}
          <ThemedView style={[styles.legend, { backgroundColor: colors.surface }]}>
            <ThemedText style={[styles.legendTitle, { color: colors.text }]}>
              Légende
            </ThemedText>
            <View style={styles.legendItems}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#FF9800' }]} />
                <ThemedText style={[styles.legendText, { color: colors.textSecondary }]}>
                  Feux tricolores
                </ThemedText>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#f44336' }]} />
                <ThemedText style={[styles.legendText, { color: colors.textSecondary }]}>
                  Routes coupées
                </ThemedText>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#9C27B0' }]} />
                <ThemedText style={[styles.legendText, { color: colors.textSecondary }]}>
                  Voies ferrées
                </ThemedText>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#4CAF50' }]} />
                <ThemedText style={[styles.legendText, { color: colors.textSecondary }]}>
                  Autres
                </ThemedText>
              </View>
            </View>
          </ThemedView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 25,
    paddingTop: 60,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.9,
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
  legend: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  legendTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 15,
  },
  legendItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    width: '48%',
  },
  legendColor: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  legendText: {
    fontSize: 13,
    flex: 1,
    fontWeight: '500',
  },
  webContainer: {
    flex: 1,
    padding: 20,
  },
  webMessage: {
    padding: 30,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  webTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
  },
  webDescription: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  obstaclesList: {
    marginTop: 20,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  obstacleItem: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  obstacleTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  obstacleCoords: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
});
