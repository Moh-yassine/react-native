import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

import { ObstacleCard } from '@/components/ObstacleCard';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/contexts/ThemeContext';
import { FIXED_CONTACTS } from '@/data/contacts';
import { StorageService } from '@/services/storage';
import { Obstacle } from '@/types';

export default function HomeScreen() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { colors } = useTheme();

  useEffect(() => {
    loadObstacles();
  }, []);

  // Recharger les obstacles quand on revient sur cette page
  useFocusEffect(
    useCallback(() => {
      loadObstacles();
    }, [])
  );

  const loadObstacles = async () => {
    try {
      const loadedObstacles = await StorageService.loadObstacles();
      setObstacles(loadedObstacles);
    } catch (error) {
      console.error('Erreur lors du chargement des obstacles:', error);
      Alert.alert('Erreur', 'Impossible de charger les obstacles');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteObstacle = (id: string) => {
    Alert.alert(
      'Supprimer l\'obstacle',
      'Êtes-vous sûr de vouloir supprimer cet obstacle ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await StorageService.deleteObstacle(id);
              setObstacles(prev => prev.filter(obstacle => obstacle.id !== id));
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer l\'obstacle');
            }
          }
        }
      ]
    );
  };

  const handleCallContact = (phone: string) => {
    const phoneNumber = phone.replace(/\s/g, '');
    Linking.openURL(`tel:${phoneNumber}`);
  };


  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText style={styles.loadingText}>Chargement...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ThemedView style={styles.addButtonContainer}>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={() => router.push('/add-obstacle')}
        >
          <Ionicons name="add" size={24} color="white" />
          <ThemedText style={styles.addButtonText}>Ajouter un obstacle</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={[styles.sectionTitle, { color: colors.text }]}>
          Obstacles ({obstacles.length})
        </ThemedText>
        {obstacles.length === 0 ? (
          <ThemedView style={[styles.emptyState, { 
            backgroundColor: colors.surface,
            borderColor: colors.border 
          }]}>
            <Ionicons name="warning-outline" size={48} color={colors.textSecondary} />
            <ThemedText style={[styles.emptyText, { color: colors.text }]}>
              Aucun obstacle enregistré
            </ThemedText>
            <ThemedText style={[styles.emptySubtext, { color: colors.textSecondary }]}>
              Appuyez sur "Ajouter un obstacle" pour commencer
            </ThemedText>
          </ThemedView>
        ) : (
          obstacles.map((obstacle) => (
            <ObstacleCard
              key={obstacle.id}
              obstacle={obstacle}
              onDelete={handleDeleteObstacle}
            />
          ))
        )}
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={[styles.sectionTitle, { color: colors.text }]}>
          Contacts utiles
        </ThemedText>
        {FIXED_CONTACTS.map((contact) => (
          <ThemedView key={contact.id} style={[styles.contactCard, { backgroundColor: colors.card }]}>
            <ThemedView style={styles.contactInfo}>
              <ThemedText type="defaultSemiBold" style={[styles.contactName, { color: colors.text }]}>
                {contact.name}
              </ThemedText>
              <ThemedText style={[styles.contactRole, { color: colors.textSecondary }]}>
                {contact.role}
              </ThemedText>
            </ThemedView>
            <TouchableOpacity
              style={[styles.callButton, { backgroundColor: colors.success }]}
              onPress={() => handleCallContact(contact.phone)}
            >
              <Ionicons name="call" size={20} color="white" />
              <ThemedText style={styles.callButtonText}>
                {contact.phone}
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addButtonContainer: {
    padding: 20,
    paddingTop: 20,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    margin: 20,
    marginTop: 10,
  },
  sectionTitle: {
    marginBottom: 20,
    fontSize: 20,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    padding: 50,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
  },
  contactRole: {
    fontSize: 14,
    marginTop: 4,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    gap: 6,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  callButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  },
});