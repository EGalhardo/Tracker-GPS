import * as faceapi from '@vladmandic/face-api';
import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'GeoTrackBioDB';
const STORE_NAME = 'face_descriptors';

interface FaceData {
  id: string;
  name: string;
  descriptor: Float32Array;
  timestamp: number;
}

class FaceService {
  private db: Promise<IDBPDatabase>;

  constructor() {
    this.db = openDB(DB_NAME, 1, {
      upgrade(db) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      },
    });
  }

  async loadModels() {
    // Carregando de um CDN público estável para garantir que funciona sem ficheiros locais
    const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';
    try {
      if (!faceapi || !faceapi.nets) {
        throw new Error('face-api não carregado corretamente');
      }
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
      return true;
    } catch (error) {
      console.error('Erro ao carregar modelos do CDN:', error);
      return false;
    }
  }

  async getFullFaceDescription(blob: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement) {
    if (!faceapi.TinyFaceDetectorOptions) {
      console.warn('TinyFaceDetectorOptions not available');
      const detections = await faceapi
        .detectAllFaces(blob as any)
        .withFaceLandmarks()
        .withFaceDescriptors();
      return detections;
    }
    const options = new faceapi.TinyFaceDetectorOptions({ inputSize: 160, scoreThreshold: 0.5 });
    const detections = await faceapi
      .detectAllFaces(blob, options)
      .withFaceLandmarks()
      .withFaceDescriptors();
    return detections;
  }

  async saveFace(name: string, descriptor: Float32Array) {
    const db = await this.db;
    const id = 'user_biometric_profile'; // For simple single-user bio, or use auth UID
    await db.put(STORE_NAME, {
      id,
      name,
      descriptor: Array.from(descriptor),
      timestamp: Date.now(),
    });
  }

  async getSavedFace() {
    const db = await this.db;
    const data = await db.get(STORE_NAME, 'user_biometric_profile');
    if (data) {
      return {
        ...data,
        descriptor: new Float32Array(data.descriptor),
      };
    }
    return null;
  }

  async matchFace(descriptor: Float32Array, threshold = 0.6) {
    const saved = await this.getSavedFace();
    if (!saved) return { matched: false, distance: 1 };

    const distance = faceapi.euclideanDistance(descriptor, saved.descriptor);
    return {
      matched: distance < threshold,
      distance,
    };
  }
}

export const faceService = new FaceService();
