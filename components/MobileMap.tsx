import * as Location from 'expo-location';
import React from 'react';
import { View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { useTheme } from '@/contexts/ThemeContext';
import { Obstacle } from '@/types';
import { ObstacleCallout } from './ObstacleCallout';

interface MobileMapProps {
  obstacles: Obstacle[];
  userLocation: Location.LocationObject | null;
  selectedObstacle: Obstacle | null;
  onObstacleSelect: (obstacle: Obstacle) => void;
  onObstacleClose: () => void;
}

export function MobileMap({ 
  obstacles, 
  userLocation, 
  selectedObstacle, 
  onObstacleSelect, 
  onObstacleClose 
}: MobileMapProps) {
  const { colors } = useTheme();

  const getMarkerColor = (title: string) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('feu') || lowerTitle.includes('tricolore')) {
      return '#FF9800'; // Orange
    } else if (lowerTitle.includes('route') || lowerTitle.includes('coup')) {
      return '#f44336'; // Rouge
    } else if (lowerTitle.includes('ferrée') || lowerTitle.includes('train')) {
      return '#9C27B0'; // Violet
    } else if (lowerTitle.includes('personne') || lowerTitle.includes('appel')) {
      return '#2196F3'; // Bleu
    } else if (lowerTitle.includes('pont') || lowerTitle.includes('passage')) {
      return '#4CAF50'; // Vert
    } else {
      return '#FF5722'; // Rouge-orange
    }
  };

  const initialRegion = userLocation ? {
    latitude: userLocation.coords.latitude,
    longitude: userLocation.coords.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  } : {
    latitude: 48.8566, // Paris par défaut
    longitude: 2.3522,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  };

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={initialRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
        mapType={colors.background === '#121212' ? 'dark' : 'standard'}
      >
        {/* Marqueur de l'utilisateur */}
        {userLocation && (
          <Marker
            coordinate={{
              latitude: userLocation.coords.latitude,
              longitude: userLocation.coords.longitude,
            }}
            title="Votre position"
            description="Position actuelle"
            pinColor={colors.success}
          />
        )}

        {/* Marqueurs des obstacles */}
        {obstacles
          .filter(obstacle => obstacle.latitude && obstacle.longitude)
          .map((obstacle) => (
            <Marker
              key={obstacle.id}
              coordinate={{
                latitude: obstacle.latitude!,
                longitude: obstacle.longitude!,
              }}
              title={obstacle.title}
              description={obstacle.description}
              pinColor={getMarkerColor(obstacle.title)}
              onPress={() => onObstacleSelect(obstacle)}
            />
          ))}
      </MapView>

      {/* Aperçu de l'obstacle sélectionné */}
      {selectedObstacle && (
        <View style={{
          position: 'absolute',
          top: 100,
          left: 20,
          right: 20,
          alignItems: 'center',
        }}>
          <ObstacleCallout
            obstacle={selectedObstacle}
            onClose={onObstacleClose}
          />
        </View>
      )}
    </View>
  );
}
