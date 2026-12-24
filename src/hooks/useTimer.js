// src/hooks/useTimer.js
// Odaklanma (Pomodoro) zamanlayıcısı ve süre dolunca verilen XP/kupa ödülü.

import { useState, useEffect } from 'react';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

export const useTimer = ({
  user, xp, setXp, level, setLevel, trophies, setTrophies,
}) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isTimerActive) {
      setIsTimerActive(false);
      clearInterval(interval);

      let newXp = xp + 25;
      let newLevel = level;
      const newTrophies = trophies + 5;
      if (newXp >= 250) { newLevel += 1; newXp -= 250; }

      setXp(newXp); setLevel(newLevel); setTrophies(newTrophies);
      if (user) {
        updateDoc(doc(db, 'users', user.uid), { xp: newXp, level: newLevel, trophies: newTrophies })
          .catch((err) => console.error(err));
      }
      alert('Odaklanma süresi tamamlandı! +25 XP ve +5 Kupa kazandın.');
      setTimeLeft(25 * 60);
    }

    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft, xp, level, trophies, user]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return {
    timeLeft, setTimeLeft,
    isTimerActive, setIsTimerActive,
    formatTime,
  };
};
