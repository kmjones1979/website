export type Snack = {
    id: string;
    name: string;
    price: number;
    emoji: string;
    slot: string;
};

export const snacks: Snack[] = [
    { id: "1", name: "Classic Chips", price: 1.5, emoji: "🥔", slot: "A1" },
    { id: "2", name: "Chocolate Bar", price: 2.0, emoji: "🍫", slot: "A2" },
    { id: "3", name: "Gummy Bears", price: 1.25, emoji: "🐻", slot: "A3" },
    { id: "4", name: "Peanut M&Ms", price: 1.75, emoji: "🥜", slot: "A4" },
    { id: "5", name: "Trail Mix", price: 2.25, emoji: "🥜", slot: "B1" },
    { id: "6", name: "Popcorn", price: 1.5, emoji: "🍿", slot: "B2" },
    { id: "7", name: "Pretzels", price: 1.25, emoji: "🥨", slot: "B3" },
    { id: "8", name: "Cookies", price: 2.0, emoji: "🍪", slot: "B4" },
    { id: "9", name: "Granola Bar", price: 1.75, emoji: "🌾", slot: "C1" },
    { id: "10", name: "Skittles", price: 1.5, emoji: "🌈", slot: "C2" },
    { id: "11", name: "Rice Krispies", price: 1.25, emoji: "🍘", slot: "C3" },
    { id: "12", name: "Nut Mix", price: 2.5, emoji: "🥜", slot: "C4" },
];
