// src/hooks/useTimer.js
// Odaklanma (Pomodoro) zamanlayıcısı ve süre dolunca verilen XP/kupa ödülü.

import { useState, useEffect } from 'react';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { addXp } from '../utils/xpUtils';

export const useTimer = ({
  user, xp, setXp, level, setLevel, trophies, setTrophies,
}) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    if (!isTimerActive) return;

    // Her saniye geri sayar; süre dolduğunda XP ve kupa ödülünü verir.
    const timeout = setTimeout(() => {
      if (timeLeft <= 1) {
        setIsTimerActive(false);

        const { xp: newXp, level: newLevel } = addXp(xp, level, 25);
        const newTrophies = trophies + 5;

        setXp(newXp);
        setLevel(newLevel);
        setTrophies(newTrophies);

        if (user) {
          updateDoc(doc(db, 'users', user.uid), { xp: newXp, level: newLevel, trophies: newTrophies })
            .catch((err) => console.error(err));
        }

        alert('Odaklanma süresi tamamlandı! +25 XP ve +5 Kupa kazandın.');
        setTimeLeft(25 * 60);
      } else {
        setTimeLeft(timeLeft - 1);
      }
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isTimerActive, timeLeft, xp, level, trophies, user, setXp, setLevel, setTrophies]);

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
