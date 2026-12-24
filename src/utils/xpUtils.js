// src/utils/xpUtils.js
// XP, kupa ve seviye atlama kuralları. useTodos ve useTimer tarafından kullanılır.

// Her seviye atlamak için gereken XP miktarı.
export const XP_PER_LEVEL = 250;

// Görev önceliğine göre kazanılacak XP miktarını döndürür.
export const getXpByPriority = (priority) => {
  if (priority === 'Destansı') return 25;
  if (priority === 'Önemli') return 15;
  return 10;
};

// Görev önceliğine göre kazanılacak kupa miktarını döndürür.
export const getTrophiesByPriority = (priority) => {
  if (priority === 'Destansı') return 5;
  if (priority === 'Önemli') return 3;
  return 2;
};

// Mevcut XP'ye ekleme yapar; sınır dolarsa seviyeyi bir artırır.
export const addXp = (currentXp, currentLevel, amount) => {
  let xp = currentXp + amount;
  let level = currentLevel;

  if (xp >= XP_PER_LEVEL) {
    level += 1;
    xp -= XP_PER_LEVEL;
  }

  return { xp, level };
};

// Mevcut XP'den düşer; 0'ın altına inerse (1. seviyenin üstündeyse) seviye düşürür.
export const removeXp = (currentXp, currentLevel, amount) => {
  let xp = currentXp - amount;
  let level = currentLevel;

  if (xp < 0 && level > 1) {
    level -= 1;
    xp += XP_PER_LEVEL;
  } else if (xp < 0) {
    xp = 0;
  }

  return { xp, level };
};
