export interface MemoryCard {
  instanceId: number,
  id: number;
  elementName: string;
  image: string;
}

export interface MemoryGame {
  level: number;
  cards: MemoryCard[];
}