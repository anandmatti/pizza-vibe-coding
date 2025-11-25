import { BrandVoice, PizzaSpecial, StyleSettings } from './types';

export const INITIAL_PIZZA_STATE: PizzaSpecial = {
  name: '',
  ingredients: '',
  price: '',
  theme: '',
};

export const INITIAL_STYLE_STATE: StyleSettings = {
  voice: BrandVoice.CASUAL,
  humorLevel: 5,
  useTrends: true,
};

export const MOCK_CAPTIONS = [
  {
    content: "🍕 Introducing the 'Spicy Sunset' special! Loaded with jalapeños and pepperoni. Grab a slice for just $5 today! #SpicyLife #PizzaTime",
    tone: "Casual",
    hashtags: ["#PizzaLover", "#DailySpecial"]
  },
  {
    content: "WARNING: This pizza is hotter than your ex. 🔥 The Spicy Sunset is here to ruin your diet in the best way possible.",
    tone: "Edgy",
    hashtags: ["#SorryNotSorry", "#Spicy"]
  }
];