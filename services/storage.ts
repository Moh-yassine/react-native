import AsyncStorage from '@react-native-async-storage/async-storage';
import { Obstacle } from '../types';

const OBSTACLES_KEY = 'obstacles';

export const StorageService = {
  // Sauvegarder les obstacles
  async saveObstacles(obstacles: Obstacle[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(obstacles);
      await AsyncStorage.setItem(OBSTACLES_KEY, jsonValue);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des obstacles:', error);
      throw error;
    }
  },

  // Charger les obstacles
  async loadObstacles(): Promise<Obstacle[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(OBSTACLES_KEY);
      if (jsonValue !== null) {
        const obstacles = JSON.parse(jsonValue);
        // Convertir les dates string en objets Date
        return obstacles.map((obstacle: any) => ({
          ...obstacle,
          createdAt: new Date(obstacle.createdAt)
        }));
      }
      return [];
    } catch (error) {
      console.error('Erreur lors du chargement des obstacles:', error);
      return [];
    }
  },

  // Ajouter un obstacle
  async addObstacle(obstacle: Omit<Obstacle, 'id' | 'createdAt'>): Promise<Obstacle> {
    const obstacles = await this.loadObstacles();
    const newObstacle: Obstacle = {
      ...obstacle,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    obstacles.push(newObstacle);
    await this.saveObstacles(obstacles);
    return newObstacle;
  },

  // Supprimer un obstacle
  async deleteObstacle(id: string): Promise<void> {
    const obstacles = await this.loadObstacles();
    const filteredObstacles = obstacles.filter(obstacle => obstacle.id !== id);
    await this.saveObstacles(filteredObstacles);
  },

  // Mettre à jour un obstacle
  async updateObstacle(id: string, updates: Partial<Obstacle>): Promise<void> {
    const obstacles = await this.loadObstacles();
    const index = obstacles.findIndex(obstacle => obstacle.id === id);
    if (index !== -1) {
      obstacles[index] = { ...obstacles[index], ...updates };
      await this.saveObstacles(obstacles);
    }
  }
};
