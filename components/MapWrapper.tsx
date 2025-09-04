import React, { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';

interface MapWrapperProps {
  children: React.ReactNode;
}

export function MapWrapper({ children }: MapWrapperProps) {
  const [MapComponent, setMapComponent] = useState<any>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      // Charger react-native-maps seulement sur mobile
      import('react-native-maps').then((maps) => {
        setMapComponent(maps.default);
      }).catch((error) => {
        console.error('Erreur lors du chargement de react-native-maps:', error);
      });
    }
  }, []);

  if (Platform.OS === 'web' || !MapComponent) {
    return <View style={{ flex: 1 }}>{children}</View>;
  }

  return <MapComponent style={{ flex: 1 }}>{children}</MapComponent>;
}
