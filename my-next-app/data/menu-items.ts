export interface MenuItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  spiceLevel: string;
  allergens: string[];
  image: string;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
  image: string;
}

export interface MenuSpread {
  categories: MenuCategory[];
}

const items: MenuItem[] = [
  { id: 1, name: "California Roll", category: "Rolki", description: "Paluszek krabowy, awokado i ogórek", price: 32, spiceLevel: "Brak", allergens: ["skorupiaki", "soja", "sezam"], image: "https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 2, name: "Spicy Tuna Roll", category: "Rolki", description: "Świeży tuńczyk z ostrym majonezem", price: 36, spiceLevel: "Średni", allergens: ["ryby", "jajko", "soja", "sezam"], image: "https://images.pexels.com/photos/3338497/pexels-photo-3338497.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 3, name: "Salmon Avocado Roll", category: "Rolki", description: "Łosoś i awokado zawinięte w ryż i nori", price: 34, spiceLevel: "Brak", allergens: ["ryby", "sezam"], image: "https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 4, name: "Dragon Roll", category: "Rolki Specjalne", description: "Węgorz i ogórek z awokado i sosem teriyaki", price: 55, spiceLevel: "Brak", allergens: ["ryby", "soja", "sezam"], image: "https://images.pexels.com/photos/8951199/pexels-photo-8951199.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 5, name: "Rainbow Roll", category: "Rolki Specjalne", description: "California roll z mixem sashimi na wierzchu", price: 58, spiceLevel: "Brak", allergens: ["ryby", "skorupiaki", "soja", "sezam"], image: "https://images.pexels.com/photos/3298180/pexels-photo-3298180.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 6, name: "Philadelphia Roll", category: "Rolki", description: "Wędzony łosoś, serek kremowy i ogórek", price: 38, spiceLevel: "Brak", allergens: ["ryby", "nabiał", "sezam"], image: "https://images.pexels.com/photos/3338498/pexels-photo-3338498.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 7, name: "Shrimp Tempura Roll", category: "Rolki", description: "Krewetki w tempurze z awokado i sosem teriyaki", price: 42, spiceLevel: "Brak", allergens: ["skorupiaki", "gluten", "jajko", "soja", "sezam"], image: "https://images.pexels.com/photos/3763816/pexels-photo-3763816.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 8, name: "Sashimi z Tuńczyka", category: "Sashimi", description: "Świeże plastry surowego tuńczyka", price: 48, spiceLevel: "Brak", allergens: ["ryby"], image: "https://images.pexels.com/photos/8951562/pexels-photo-8951562.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 9, name: "Sashimi z Łososia", category: "Sashimi", description: "Świeże plastry surowego łososia", price: 44, spiceLevel: "Brak", allergens: ["ryby"], image: "https://images.pexels.com/photos/3296398/pexels-photo-3296398.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 10, name: "Sashimi z Yellowtail", category: "Sashimi", description: "Plastry świeżej ryby yellowtail", price: 52, spiceLevel: "Brak", allergens: ["ryby"], image: "https://images.pexels.com/photos/3297907/pexels-photo-3297907.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 11, name: "Nigiri z Łososia", category: "Nigiri", description: "Łosoś na porcjowanym ryżu (2 szt.)", price: 18, spiceLevel: "Brak", allergens: ["ryby"], image: "https://images.pexels.com/photos/3338499/pexels-photo-3338499.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 12, name: "Nigiri z Tuńczyka", category: "Nigiri", description: "Tuńczyk na porcjowanym ryżu (2 szt.)", price: 20, spiceLevel: "Brak", allergens: ["ryby"], image: "https://images.pexels.com/photos/3338500/pexels-photo-3338500.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 13, name: "Nigiri z Węgorza", category: "Nigiri", description: "Grillowany węgorz z sosem słodkim (2 szt.)", price: 22, spiceLevel: "Brak", allergens: ["ryby", "soja"], image: "https://images.pexels.com/photos/6249501/pexels-photo-6249501.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 14, name: "Zupa Miso", category: "Zupy", description: "Tradycyjna zupa miso z tofu i wodorostami", price: 12, spiceLevel: "Brak", allergens: ["soja"], image: "https://images.pexels.com/photos/3659862/pexels-photo-3659862.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 15, name: "Edamame", category: "Przystawki", description: "Gotowane ziarna soi z solą morską", price: 14, spiceLevel: "Brak", allergens: ["soja"], image: "https://images.pexels.com/photos/6541799/pexels-photo-6541799.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 16, name: "Gyoza", category: "Przystawki", description: "Smażone pierożki z wieprzowiną", price: 26, spiceLevel: "Brak", allergens: ["gluten", "soja", "jajko"], image: "https://images.pexels.com/photos/7363671/pexels-photo-7363671.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 17, name: "Sałatka z Wodorostów", category: "Przystawki", description: "Sałatka z marynowanych wodorostów", price: 18, spiceLevel: "Brak", allergens: ["sezam", "soja"], image: "https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 18, name: "Chicken Teriyaki", category: "Dania Główne", description: "Grillowana pierś kurczaka z sosem teriyaki i ryżem", price: 42, spiceLevel: "Brak", allergens: ["soja", "gluten"], image: "https://images.pexels.com/photos/5836649/pexels-photo-5836649.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 19, name: "Salmon Teriyaki", category: "Dania Główne", description: "Grillowany łosoś z sosem teriyaki i ryżem", price: 48, spiceLevel: "Brak", allergens: ["ryby", "soja", "gluten"], image: "https://images.pexels.com/photos/3655916/pexels-photo-3655916.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 20, name: "Tempura Warzywna", category: "Dania Główne", description: "Warzywa sezonowe w lekkim cieście tempura", price: 34, spiceLevel: "Brak", allergens: ["gluten", "jajko"], image: "https://images.pexels.com/photos/6249477/pexels-photo-6249477.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 21, name: "Zielona Herbata", category: "Napoje", description: "Tradycyjna japońska zielona herbata", price: 8, spiceLevel: "Brak", allergens: [], image: "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 22, name: "Sake", category: "Napoje", description: "Japońskie wino ryżowe serwowane na ciepło lub zimno", price: 24, spiceLevel: "Brak", allergens: [], image: "https://images.pexels.com/photos/5439139/pexels-photo-5439139.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 23, name: "Lody Mochi", category: "Desery", description: "Słodkie ciastko ryżowe z lodami w środku", price: 16, spiceLevel: "Brak", allergens: ["nabiał", "gluten"], image: "https://images.pexels.com/photos/5702783/pexels-photo-5702783.jpeg?auto=compress&cs=tinysrgb&w=600" },
];

export const menuSpreads: MenuSpread[] = [
  {
    categories: [
      {
        name: "Rolki",
        items: items.filter((i) => i.category === "Rolki"),
        image: "https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
      {
        name: "Rolki Specjalne",
        items: items.filter((i) => i.category === "Rolki Specjalne"),
        image: "https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    categories: [
      {
        name: "Sashimi",
        items: items.filter((i) => i.category === "Sashimi"),
        image: "https://images.pexels.com/photos/8951562/pexels-photo-8951562.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    categories: [
      {
        name: "Nigiri",
        items: items.filter((i) => i.category === "Nigiri"),
        image: "https://images.pexels.com/photos/3338499/pexels-photo-3338499.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    categories: [
      {
        name: "Zupy",
        items: items.filter((i) => i.category === "Zupy"),
        image: "https://images.pexels.com/photos/3659862/pexels-photo-3659862.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
      {
        name: "Przystawki",
        items: items.filter((i) => i.category === "Przystawki"),
        image: "https://images.pexels.com/photos/3659862/pexels-photo-3659862.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    categories: [
      {
        name: "Dania Główne",
        items: items.filter((i) => i.category === "Dania Główne"),
        image: "https://images.pexels.com/photos/2323398/pexels-photo-2323398.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    categories: [
      {
        name: "Napoje",
        items: items.filter((i) => i.category === "Napoje"),
        image: "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
      {
        name: "Desery",
        items: items.filter((i) => i.category === "Desery"),
        image: "https://images.pexels.com/photos/5702783/pexels-photo-5702783.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
];

export const popularItems = [
  items[3], // Dragon Roll
  items[4], // Rainbow Roll
  items[7], // Sashimi z Tuńczyka
  items[6], // Shrimp Tempura Roll
];

export const allCategories = [
  "Rolki",
  "Rolki Specjalne",
  "Sashimi",
  "Nigiri",
  "Zupy",
  "Przystawki",
  "Dania Główne",
  "Napoje",
  "Desery",
];

export { items as menuItems };
