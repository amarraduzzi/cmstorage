export type StorageType = 'positive' | 'negative' | 'sec';

export interface StorageSpace {
  id: StorageType;
  title: string;
  subtitle: string;
  temperature: string;
  tempCategory: string;
  totalCapacity: number; // in pallets
  availableCapacity: number; // in pallets
  minCommitment: string;
  pricePerPalletMonth: number; // in MAD
  shortTermAvailable: boolean;
  idealUseCases: string[];
  specs: {
    temperaturePrecision: string;
    haccpCertified: boolean;
    backupGenerator: string;
    loadingDock: string;
    security: string;
    accessHours: string;
    floorLoadCapacity: string;
  };
  description: string;
  image: string;
}

export interface QuoteRequest {
  restaurantName: string;
  contactName: string;
  phone: string;
  email: string;
  storageType: StorageType;
  palletCount: number;
  durationMonths: number;
  startDate: string;
  needsHandling: boolean;
  needsTempLogs: boolean;
  message: string;
}
