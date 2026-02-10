
import React from 'react';

interface CatProps {
  className?: string;
  pose?: 'sitting' | 'peeking' | 'sleeping';
}

export const CalicoCat: React.FC<CatProps> = ({ className = '', pose = 'sitting' }) => {
  if (pose === 'peeking') {
    return (
      <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="40" fill="white" stroke="#5d4037" strokeWidth="2"/>
        <path d="M20 25C20 15 30 10 35 20L20 25Z" fill="#ffb74d" stroke="#5d4037" strokeWidth="1.5"/>
        <path d="M80 25C80 15 70 10 65 20L80 25Z" fill="#424242" stroke="#5d4037" strokeWidth="1.5"/>
        <circle cx="35" cy="45" r="3" fill="#5d4037"/>
        <circle cx="65" cy="45" r="3" fill="#5d4037"/>
        <path d="M45 52C45 55 55 55 55 52" stroke="#5d4037" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M15 45H5M15 50H3M85 45H95M85 50H97" stroke="#5d4037" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    );
  }

  if (pose === 'sleeping') {
    return (
      <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="40" rx="45" ry="20" fill="white" stroke="#5d4037" strokeWidth="2"/>
        <path d="M15 30C12 20 25 15 28 25" fill="#424242" stroke="#5d4037" strokeWidth="1.5"/>
        <path d="M85 30C88 20 75 15 72 25" fill="#ffb74d" stroke="#5d4037" strokeWidth="1.5"/>
        <path d="M35 40Q40 45 45 40" stroke="#5d4037" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M55 40Q60 45 65 40" stroke="#5d4037" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M80 50C95 50 95 35 85 35" stroke="#5d4037" strokeWidth="2" strokeLinecap="round" fill="none"/>
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="90" rx="35" ry="30" fill="white" stroke="#5d4037" strokeWidth="2"/>
      <circle cx="50" cy="45" r="30" fill="white" stroke="#5d4037" strokeWidth="2"/>
      <path d="M25 25C20 10 40 10 40 25L25 25Z" fill="#ffb74d" stroke="#5d4037" strokeWidth="2"/>
      <path d="M75 25C80 10 60 10 60 25L75 25Z" fill="#424242" stroke="#5d4037" strokeWidth="2"/>
      <path d="M75 105C90 105 100 80 85 70" stroke="#5d4037" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <circle cx="40" cy="45" r="2.5" fill="#5d4037"/>
      <circle cx="60" cy="45" r="2.5" fill="#5d4037"/>
      <path d="M48 52L50 54L52 52" stroke="#f06292" strokeWidth="2" strokeLinecap="round"/>
      <path d="M10 45H2M10 52H4M90 45H98M90 52H96" stroke="#5d4037" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
};
