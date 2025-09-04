import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/contexts/ThemeContext';
import { StorageService } from '@/services/storage';

export default function AddObstacleScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { colors } = useTheme();

  const handleGetCurrentLocation = async () => {
    try {
      setLoading(true);
      
      // Demander les permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission refusée',
          'L\'accès à la localisation est nécessaire pour obtenir vos coordonnées actuelles.'
        );
        return;
      }

      // Obtenir la position actuelle
      const location = await Location.getCurrentPositionAsync({});
      setLatitude(location.coords.latitude.toString());
      setLongitude(location.coords.longitude.toString());
      
      Alert.alert('Succès', 'Coordonnées GPS récupérées avec succès !');
    } catch (error) {
      console.error('Erreur lors de la récupération de la position:', error);
      Alert.alert(
        'Erreur',
        'Impossible de récupérer votre position. Vérifiez que le GPS est activé.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    // Validation
    if (!title.trim()) {
      Alert.alert('Erreur', 'Le titre est obligatoire');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Erreur', 'La description est obligatoire');
      return;
    }

    // Validation des coordonnées si fournies
    let lat: number | undefined;
    let lng: number | undefined;

    if (latitude.trim() || longitude.trim()) {
      if (!latitude.trim() || !longitude.trim()) {
        Alert.alert('Erreur', 'Veuillez fournir les deux coordonnées (latitude et longitude)');
        return;
      }

      const latNum = parseFloat(latitude);
      const lngNum = parseFloat(longitude);

      if (isNaN(latNum) || isNaN(lngNum)) {
        Alert.alert('Erreur', 'Les coordonnées doivent être des nombres valides');
        return;
      }

      if (latNum < -90 || latNum > 90) {
        Alert.alert('Erreur', 'La latitude doit être comprise entre -90 et 90');
        return;
      }

      if (lngNum < -180 || lngNum > 180) {
        Alert.alert('Erreur', 'La longitude doit être comprise entre -180 et 180');
        return;
      }

      lat = latNum;
      lng = lngNum;
    }

    try {
      setLoading(true);
      await StorageService.addObstacle({
        title: title.trim(),
        description: description.trim(),
        latitude: lat,
        longitude: lng,
      });

      Alert.alert(
        'Succès',
        'Obstacle ajouté avec succès !',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      Alert.alert('Erreur', 'Impossible de sauvegarder l\'obstacle');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        <ThemedView style={[styles.header, { backgroundColor: colors.primary }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <ThemedText type="title" style={[styles.title, { color: 'white' }]}>
            Nouvel Obstacle
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.form}>
          <ThemedView style={styles.inputGroup}>
            <ThemedText style={[styles.label, { color: colors.text }]}>Titre *</ThemedText>
            <TextInput
              style={[styles.input, { 
                backgroundColor: colors.surface,
                borderColor: colors.border,
                color: colors.text 
              }]}
              value={title}
              onChangeText={setTitle}
              placeholder="Ex: Feu tricolore à démonter"
              placeholderTextColor={colors.textSecondary}
            />
          </ThemedView>

          <ThemedView style={styles.inputGroup}>
            <ThemedText style={[styles.label, { color: colors.text }]}>Description *</ThemedText>
            <TextInput
              style={[styles.input, styles.textArea, { 
                backgroundColor: colors.surface,
                borderColor: colors.border,
                color: colors.text 
              }]}
              value={description}
              onChangeText={setDescription}
              placeholder="Décrivez l'obstacle en détail..."
              placeholderTextColor={colors.textSecondary}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </ThemedView>

          <ThemedView style={styles.coordinatesSection}>
            <ThemedView style={styles.sectionHeader}>
              <Ionicons name="location" size={20} color={colors.primary} />
              <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Coordonnées géographiques</ThemedText>
            </ThemedView>
            <ThemedText style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
              Optionnel - Permet de localiser précisément l'obstacle
            </ThemedText>

            <TouchableOpacity
              style={[styles.gpsButton, { backgroundColor: colors.success }]}
              onPress={handleGetCurrentLocation}
              disabled={loading}
            >
              <Ionicons name="location" size={20} color="white" />
              <ThemedText style={styles.gpsButtonText}>
                {loading ? 'Récupération...' : 'Utiliser ma position actuelle'}
              </ThemedText>
            </TouchableOpacity>

            <ThemedView style={styles.coordinatesInputs}>
              <ThemedView style={styles.coordinateInput}>
                <ThemedText style={[styles.label, { color: colors.text }]}>Latitude</ThemedText>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text 
                  }]}
                  value={latitude}
                  onChangeText={setLatitude}
                  placeholder="Ex: 48.8566"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="numeric"
                />
              </ThemedView>

              <ThemedView style={styles.coordinateInput}>
                <ThemedText style={[styles.label, { color: colors.text }]}>Longitude</ThemedText>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text 
                  }]}
                  value={longitude}
                  onChangeText={setLongitude}
                  placeholder="Ex: 2.3522"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="numeric"
                />
              </ThemedView>
            </ThemedView>
          </ThemedView>

          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: colors.primary }, loading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}
          >
            <Ionicons name="save" size={20} color="white" />
            <ThemedText style={styles.saveButtonText}>
              {loading ? 'Sauvegarde...' : 'Sauvegarder l\'obstacle'}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  backButton: {
    marginRight: 15,
  },
  title: {
    flex: 1,
  },
  form: {
    padding: 25,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  input: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textArea: {
    height: 120,
  },
  coordinatesSection: {
    marginBottom: 35,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 10,
  },
  sectionSubtitle: {
    fontSize: 15,
    marginBottom: 20,
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 16,
    marginBottom: 25,
    gap: 12,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  gpsButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  coordinatesInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  coordinateInput: {
    flex: 1,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
