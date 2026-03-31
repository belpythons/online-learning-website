// Local Storage utility functions for progress tracking

const STORAGE_KEYS = {
  PROGRESS: 'learning_progress',
  CERTIFICATES: 'certificates',
  USER_PROFILE: 'user_profile',
};

// Progress tracking functions
export const getProgress = (programId) => {
  const progress = localStorage.getItem(STORAGE_KEYS.PROGRESS);
  if (!progress) return { completedModules: [], completedCourses: [] };
  
  try {
    const parsed = JSON.parse(progress);
    return parsed[programId] || { completedModules: [], completedCourses: [] };
  } catch (error) {
    console.error('Error parsing learning progress from local storage:', error);
    return { completedModules: [], completedCourses: [] };
  }
};

export const saveProgress = (programId, moduleId = null, courseId = null) => {
  let allProgress = {};
  try {
    allProgress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '{}');
  } catch (error) {
    console.error('Error parsing learning progress from local storage:', error);
  }
  
  if (!allProgress[programId]) {
    allProgress[programId] = { completedModules: [], completedCourses: [] };
  }
  
  if (moduleId && !allProgress[programId].completedModules.includes(moduleId)) {
    allProgress[programId].completedModules.push(moduleId);
  }
  
  if (courseId && !allProgress[programId].completedCourses.includes(courseId)) {
    allProgress[programId].completedCourses.push(courseId);
  }
  
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(allProgress));
};

export const calculateProgress = (programId, totalModules, totalCourses) => {
  const progress = getProgress(programId);
  const totalItems = totalModules + totalCourses;
  const completedItems = progress.completedModules.length + progress.completedCourses.length;
  
  return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
};

// Certificate functions
export const saveCertificate = (programId, certificateData) => {
  let certificates = {};
  try {
    certificates = JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES) || '{}');
  } catch (error) {
    console.error('Error parsing certificates from local storage:', error);
  }
  certificates[programId] = {
    ...certificateData,
    earnedDate: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certificates));
};

export const getCertificate = (programId) => {
  let certificates = {};
  try {
    certificates = JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES) || '{}');
  } catch (error) {
    console.error('Error parsing certificates from local storage:', error);
  }
  return certificates[programId] || null;
};

export const hasCertificate = (programId) => {
  return getCertificate(programId) !== null;
};

// User profile functions (for forum usage)
export const saveUserProfile = (userData) => {
  localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(userData));
};

export const getUserProfile = () => {
  const profile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
  try {
    return profile ? JSON.parse(profile) : null;
  } catch (error) {
    console.error('Error parsing user profile from local storage:', error);
    return null;
  }
};

export const clearUserData = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};
