export interface UserPreferences {
    roleKeywords: string[];
    preferredLocations: string[];
    preferredMode: string[]; // 'Remote', 'Hybrid', 'Onsite'
    experienceLevel: string; // 'Fresher', '0-1', '1-3', '3-5'
    skills: string[];
    minMatchScore: number;
}

export const STORAGE_KEY = 'jobTrackerPreferences';

export const getPreferences = (): UserPreferences | null => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
};

export const savePreferences = (preferences: UserPreferences) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
};
