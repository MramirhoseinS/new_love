"use client";
import { useEffect, useState } from "react";
import { Flower2, Sakura } from "./ee";
import { flowersAll } from "./qq";

const emojis = ["sd", "ds", "sds"];

type Flower = {
  id: string;
  left: number;
  emoji: any;
  duration: number;
  size: number;
};

export default function EmojiRain({ trigger = false }) {
  const [flowers, setFlowers] = useState<Flower[]>([]);

  useEffect(() => {
    const intervalTime = 80;

    const interval = setInterval(() => {
      const id = Math.random().toString(36).slice(2);

      setFlowers((prev) => [
        ...prev,
        {
          id,
          left: Math.random() * 100,
          emoji: flowersAll[Math.floor(Math.random() * flowersAll.length)],
          duration: 4 + Math.random() * 3,
          size: 14 + Math.random() * 22,
        },
      ]);

      setTimeout(() => {
        setFlowers((prev) => prev.filter((f) => f.id !== id));
      }, 7000);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [trigger]);

  return (
    <div className="emoji-container">
      {flowers.map((f) => {
        const Flower = f.emoji;
        return (
          <span
            key={f.id}
            className="emoji"
            style={{
              left: `${f.left}%`,
              animationDuration: `${f.duration}s`,
              fontSize: `${f.size}px`,
            }}
          >
            <Flower size={f.size} />  
          </span>
        );
      })}
    </div>
  );
}
