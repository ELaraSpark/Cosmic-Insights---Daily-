
export enum ZodiacSign {
  ARIES = "Aries",
  TAURUS = "Taurus",
  GEMINI = "Gemini",
  CANCER = "Cancer",
  LEO = "Leo",
  VIRGO = "Virgo",
  LIBRA = "Libra",
  SCORPIO = "Scorpio",
  SAGITTARIUS = "Sagittarius",
  CAPRICORN = "Capricorn",
  AQUARIUS = "Aquarius",
  PISCES = "Pisces",
}

export interface TarotCardData {
  cardName: string;
  interpretation: string;
  position?: string; // Optional: to describe the card's position in the spread
}

export interface HoroscopeData {
  text: string;
  sign: ZodiacSign;
}

export interface FlowerData {
  imageUrl: string; // base64 data URI
  sign: ZodiacSign;
}

export interface CosmicData {
  horoscope?: string;
  tarotCards?: TarotCardData[];
  flowerImageUrl?: string;
}

export interface ApiKeyError {
  message: string;
}
