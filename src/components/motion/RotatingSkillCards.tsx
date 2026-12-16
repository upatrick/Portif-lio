/* From Uiverse.io by musashi-13 - https://uiverse.io/musashi-13/strange-eel-100
   MIT License, Copyright (c) musashi-13 (Karan Hathwar) */
import { Children, type CSSProperties, type ReactNode } from "react";
import "./rotating-skill-cards.css";

export default function RotatingSkillCards({ children }: { children: ReactNode }) {
  const cards = Children.toArray(children);

  return (
    <div className="skill-orbit mb-16">
      <div className="skill-orbit__ring grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <div
            key={index}
            className="skill-orbit__face"
            style={{ "--phase": index / cards.length } as CSSProperties}
          >
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}
