"use client";
import React from "react";
import type { CharacterAnimationState, CharacterId } from "@aetheria/shared-types";
import { ACADEMY_CHARACTERS, CHARACTER_STATE_SPECS } from "@aetheria/animation-engine";

export interface CharacterAvatarProps {
  character: CharacterId;
  state?: CharacterAnimationState;
  size?: number;
  className?: string;
}

export function CharacterAvatar({
  character,
  state = "Idle",
  size = 88,
  className = "",
}: CharacterAvatarProps) {
  const profile = ACADEMY_CHARACTERS[character];
  const spec = CHARACTER_STATE_SPECS[state];

  const renderEyes = (y: number, leftX: number, rightX: number) => {
    if (spec.eyeExpression === "blink" || spec.eyeExpression === "sleep") {
      return (
        <>
          <path d={`M ${leftX - 5} ${y} Q ${leftX} ${y + 4} ${leftX + 5} ${y}`} stroke="#243447" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d={`M ${rightX - 5} ${y} Q ${rightX} ${y + 4} ${rightX + 5} ${y}`} stroke="#243447" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );
    }
    if (spec.eyeExpression === "happy") {
      return (
        <>
          <path d={`M ${leftX - 5} ${y + 2} Q ${leftX} ${y - 5} ${leftX + 5} ${y + 2}`} stroke="#243447" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d={`M ${rightX - 5} ${y + 2} Q ${rightX} ${y - 5} ${rightX + 5} ${y + 2}`} stroke="#243447" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );
    }
    const r = spec.eyeExpression === "wide" ? 5.2 : 4;
    return (
      <>
        <circle cx={leftX} cy={y} r={r} fill="#243447" />
        <circle cx={leftX - 1.4} cy={y - 1.5} r={1.4} fill="#FFF8E7" />
        <circle cx={rightX} cy={y} r={r} fill="#243447" />
        <circle cx={rightX - 1.4} cy={y - 1.5} r={1.4} fill="#FFF8E7" />
      </>
    );
  };

  const renderStateOverlay = () => {
    if (state === "Sleeping") {
      return (
        <g aria-hidden="true">
          <text x="86" y="34" fontSize="10" fontWeight="bold" fill="#C9B6E4">Z</text>
          <text x="96" y="23" fontSize="12" fontWeight="bold" fill="#A9D9EE">z</text>
          <text x="106" y="15" fontSize="8" fontWeight="bold" fill="#F6CD91">z</text>
        </g>
      );
    }
    if (state === "Thinking" || state === "Confused") {
      return (
        <g aria-hidden="true">
          <circle cx="92" cy="36" r="3" fill="#FFF8E7" stroke="#C99A43" strokeWidth="1.2" />
          <circle cx="100" cy="24" r="9" fill="#FFF8E7" stroke="#C99A43" strokeWidth="1.5" />
          <text x="100" y="28" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#8C3B47">
            {state === "Confused" ? "?" : "..."}
          </text>
        </g>
      );
    }
    if (state === "Celebrating" || state === "Discovering" || state === "Happy") {
      return (
        <g aria-hidden="true">
          <polygon points="18,24 21,30 27,31 22,35 23,41 18,38 13,41 14,35 9,31 15,30" fill="#F6CD91" stroke="#C99A43" strokeWidth="1" />
          <circle cx="102" cy="26" r="3" fill="#A9D9EE" />
          <circle cx="24" cy="88" r="2.5" fill="#B8D8B2" />
        </g>
      );
    }
    if (state === "Surprised") {
      return (
        <text x="101" y="34" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#8C3B47" aria-hidden="true">!</text>
      );
    }
    if (state === "Pointing" || state === "Explaining") {
      return (
        <path d="M 96 48 L 109 41" stroke="#C99A43" strokeWidth="3" strokeLinecap="round" aria-hidden="true" />
      );
    }
    return null;
  };

  if (character === "lumi") {
    return (
      <div
        className={`relative inline-flex items-center justify-center shrink-0 select-none ${spec.cssAnimation} ${className}`}
        style={{ width: size, height: size }}
        aria-label={`${profile.nameVi} (${spec.labelVi})`}
      >
        <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="Linh vật cú Lumi">
          <defs>
            <radialGradient id="lumiAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C9B6E4" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFF8E7" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="54" fill="url(#lumiAura)" />
          {/* Navy graduation cape */}
          <path d="M 28 72 Q 60 62 92 72 L 98 104 Q 60 112 22 104 Z" fill="#243447" stroke="#C99A43" strokeWidth="2.5" />
          {/* Cream owl body */}
          <ellipse cx="60" cy="68" rx="30" ry="34" fill="#FFF4D6" stroke="#74513C" strokeWidth="2.2" />
          {/* Belly feather tuft */}
          <ellipse cx="60" cy="79" rx="18" ry="17" fill="#F4E4C1" />
          {/* Owl ear tufts */}
          <path d="M 35 42 L 26 24 L 46 34 Z" fill="#E8D2A4" stroke="#74513C" strokeWidth="2" />
          <path d="M 85 42 L 94 24 L 74 34 Z" fill="#E8D2A4" stroke="#74513C" strokeWidth="2" />
          {/* Graduation cap */}
          <polygon points="60,12 90,23 60,33 30,23" fill="#243447" stroke="#C99A43" strokeWidth="2" />
          <line x1="84" y1="25" x2="91" y2="39" stroke="#C99A43" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="91" cy="41" r="3" fill="#C99A43" />
          {/* Eyes */}
          {renderEyes(54, 48, 72)}
          {/* Golden round glasses */}
          <circle cx="48" cy="54" r="10.5" fill="none" stroke="#C99A43" strokeWidth="2.8" />
          <circle cx="72" cy="54" r="10.5" fill="none" stroke="#C99A43" strokeWidth="2.8" />
          <line x1="58.5" y1="54" x2="61.5" y2="54" stroke="#C99A43" strokeWidth="2.6" />
          {/* Beak */}
          <polygon points="56,62 64,62 60,70" fill="#D98B3A" stroke="#74513C" strokeWidth="1.4" />
          {/* Cream wings (spread wider when Flying/Celebrating) */}
          {(state === "Flying" || state === "Celebrating") && (
            <g>
              <path d="M 32 72 Q 8 54 14 82 Q 24 88 32 82 Z" fill="#FFF4D6" stroke="#74513C" strokeWidth="2" />
              <path d="M 88 72 Q 112 54 106 82 Q 96 88 88 82 Z" fill="#FFF4D6" stroke="#74513C" strokeWidth="2" />
            </g>
          )}
          {/* Small floating notebook */}
          <g transform="translate(86, 62) rotate(-10)">
            <rect x="0" y="0" width="22" height="26" rx="3" fill="#FFF8E7" stroke="#C99A43" strokeWidth="2" />
            <line x1="5" y1="7" x2="17" y2="7" stroke="#243447" strokeWidth="1.5" />
            <line x1="5" y1="13" x2="15" y2="13" stroke="#8C3B47" strokeWidth="1.5" />
            <line x1="5" y1="19" x2="14" y2="19" stroke="#426B57" strokeWidth="1.5" />
          </g>
          {renderStateOverlay()}
        </svg>
        <span className="absolute -top-1 -right-1 rounded-full bg-[#243447] px-1.5 py-0.5 text-[10px] font-semibold text-[#FFF8E7] border border-[#C99A43]">
          {spec.badgeIcon}
        </span>
      </div>
    );
  }

  // Human chibi academy professors (Aurelius, Rosalie, Fibonaccius, Flora)
  const hairColors: Record<Exclude<CharacterId, "lumi">, string> = {
    aurelius: "#D8DCE3",
    rosalie: "#7D4E38",
    fibonaccius: "#5C4332",
    flora: "#3A5A40",
  };
  const coatColors: Record<Exclude<CharacterId, "lumi">, string> = {
    aurelius: "#243447",
    rosalie: "#FFF8E7",
    fibonaccius: "#74513C",
    flora: "#426B57",
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${spec.cssAnimation} ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${profile.nameVi} (${spec.labelVi})`}
    >
      <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={profile.nameVi}>
        <circle cx="60" cy="60" r="54" fill={profile.secondaryColor} fillOpacity="0.32" stroke="#C99A43" strokeWidth="2" />
        {/* Coat / Torso */}
        <path d="M 28 108 Q 32 76 60 76 Q 88 76 92 108 Z" fill={coatColors[character]} stroke="#243447" strokeWidth="2.2" />
        {/* Scarf / Collar */}
        <path d="M 48 77 L 60 90 L 72 77 Z" fill="#F4E4C1" stroke="#C99A43" strokeWidth="1.5" />
        {/* Back hair for Rosalie & Flora */}
        {(character === "rosalie" || character === "flora") && (
          <circle cx="60" cy="52" r="32" fill={hairColors[character]} />
        )}
        {/* Chibi face */}
        <circle cx="60" cy="52" r="24" fill="#FFE6CC" stroke="#74513C" strokeWidth="2" />
        {/* Soft blush cheeks */}
        <ellipse cx="44" cy="58" rx="4.5" ry="2.6" fill="#F3B8B8" opacity="0.75" />
        <ellipse cx="76" cy="58" rx="4.5" ry="2.6" fill="#F3B8B8" opacity="0.75" />
        {/* Top hair */}
        <path d="M 35 48 Q 38 22 60 22 Q 82 22 85 48 Q 74 34 60 36 Q 46 34 35 48 Z" fill={hairColors[character]} stroke="#243447" strokeWidth="1.5" />
        {/* Eyes */}
        {renderEyes(52, 50, 70)}
        {/* Glasses / Goggles for Aurelius & Rosalie */}
        {character === "aurelius" && (
          <>
            <circle cx="50" cy="52" r="8" fill="none" stroke="#C99A43" strokeWidth="2.2" />
            <circle cx="70" cy="52" r="8" fill="none" stroke="#C99A43" strokeWidth="2.2" />
            <line x1="58" y1="52" x2="62" y2="52" stroke="#C99A43" strokeWidth="2" />
          </>
        )}
        {character === "rosalie" && (
          <>
            <rect x="40" y="45" width="18" height="13" rx="5" fill="#A9D9EE" fillOpacity="0.25" stroke="#8C3B47" strokeWidth="2" />
            <rect x="62" y="45" width="18" height="13" rx="5" fill="#A9D9EE" fillOpacity="0.25" stroke="#8C3B47" strokeWidth="2" />
            <line x1="58" y1="51" x2="62" y2="51" stroke="#8C3B47" strokeWidth="2" />
          </>
        )}
        {/* Mouth */}
        {spec.mouthExpression === "surprised" ? (
          <circle cx="60" cy="64" r="3.5" fill="#8C3B47" />
        ) : spec.mouthExpression === "thinking" ? (
          <line x1="55" y1="64" x2="65" y2="63" stroke="#74513C" strokeWidth="2.2" strokeLinecap="round" />
        ) : (
          <path d="M 53 62 Q 60 69 67 62" stroke="#74513C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        )}
        {/* Signature prop badge */}
        {character === "aurelius" && (
          <g transform="translate(84, 78)">
            <circle cx="10" cy="10" r="10" fill="#F6CD91" stroke="#74513C" strokeWidth="2" />
            <line x1="10" y1="10" x2="10" y2="4" stroke="#243447" strokeWidth="1.8" />
            <line x1="10" y1="10" x2="15" y2="12" stroke="#8C3B47" strokeWidth="1.8" />
          </g>
        )}
        {character === "rosalie" && (
          <g transform="translate(84, 74)">
            <path d="M 8 2 L 12 2 L 12 8 L 19 20 Q 10 23 1 20 L 8 8 Z" fill="#F3B8B8" stroke="#8C3B47" strokeWidth="1.8" />
          </g>
        )}
        {character === "fibonaccius" && (
          <g transform="translate(84, 74)">
            <path d="M 10 2 L 3 22 M 10 2 L 17 22 M 6 14 L 14 14" stroke="#C99A43" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
        {character === "flora" && (
          <g transform="translate(84, 74)">
            <path d="M 4 20 Q 4 4 18 4 Q 18 18 4 20 Z" fill="#B8D8B2" stroke="#426B57" strokeWidth="1.8" />
          </g>
        )}
        {renderStateOverlay()}
      </svg>
      <span className="absolute -top-1 -right-1 rounded-full bg-[#243447] px-1.5 py-0.5 text-[10px] font-semibold text-[#FFF8E7] border border-[#C99A43]">
        {spec.badgeIcon}
      </span>
    </div>
  );
}
