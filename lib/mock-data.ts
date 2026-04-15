import { Category, MenuItem, Restaurant } from "@/types";

export const categories: Category[] = [
  { id: "pizza", name: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop" },
  { id: "burger", name: "Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop" },
  { id: "biryani", name: "Biryani", image: "/images/biryani.svg" },
  { id: "chinese", name: "Chinese", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop" },
  { id: "desserts", name: "Desserts", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200&auto=format&fit=crop" },
  { id: "healthy", name: "Healthy", image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1200&auto=format&fit=crop" },
];

export const restaurants: Restaurant[] = [
  {
    id: "r1",
    name: "FireCrust Pizza",
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1400&auto=format&fit=crop",
    rating: 4.6,
    deliveryTime: "25-30 min",
    cuisine: ["Pizza", "Italian"],
    location: "Indiranagar",
    priceForTwo: 500,
    description: "Wood-fired pizzas, garlic knots, and classic pasta bowls.",
  },
  {
    id: "r2",
    name: "Burger Station",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1400&auto=format&fit=crop",
    rating: 4.4,
    deliveryTime: "20-25 min",
    cuisine: ["Burger", "Fast Food"],
    location: "Koramangala",
    priceForTwo: 400,
    description: "Loaded burgers, crispy fries, and signature sauces.",
  },
  {
    id: "r3",
    name: "Royal Biryani House",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1400&auto=format&fit=crop",
    rating: 4.7,
    deliveryTime: "30-35 min",
    cuisine: ["Biryani", "North Indian"],
    location: "BTM Layout",
    priceForTwo: 600,
    description: "Dum biryani, kebabs, and rich curry gravies.",
  },
  {
    id: "r4",
    name: "Wok Republic",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1400&auto=format&fit=crop",
    rating: 4.3,
    deliveryTime: "28-32 min",
    cuisine: ["Chinese", "Asian"],
    location: "HSR Layout",
    priceForTwo: 550,
    description: "Noodles, dim sums, and wok-tossed specialties.",
  },
  {
    id: "r5",
    name: "Green Bowl Co.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1400&auto=format&fit=crop",
    rating: 4.5,
    deliveryTime: "18-22 min",
    cuisine: ["Healthy", "Salads"],
    location: "Jayanagar",
    priceForTwo: 450,
    description: "Protein bowls, salads, and low-carb meal plans.",
  },
  {
    id: "r6",
    name: "Sweet Theory",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1400&auto=format&fit=crop",
    rating: 4.2,
    deliveryTime: "22-27 min",
    cuisine: ["Desserts", "Bakery"],
    location: "Whitefield",
    priceForTwo: 350,
    description: "Cakes, waffles, and handcrafted dessert jars.",
  },
];

export const menuByRestaurant: Record<string, MenuItem[]> = {
  r1: [
    { id: "m1", restaurantId: "r1", name: "Margherita Pizza", description: "Fresh basil, mozzarella, and tomato sauce.", price: 299, image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m2", restaurantId: "r1", name: "Farmhouse Pizza", description: "Bell peppers, onion, olives, and sweet corn.", price: 379, image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m3", restaurantId: "r1", name: "Chicken Supreme", description: "Chicken chunks, onion, capsicum, and cheese.", price: 429, image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=900&auto=format&fit=crop", isVeg: false },
  ],
  r2: [
    { id: "m4", restaurantId: "r2", name: "Classic Cheeseburger", description: "Juicy patty, cheddar, lettuce, tomato.", price: 249, image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=900&auto=format&fit=crop", isVeg: false },
    { id: "m5", restaurantId: "r2", name: "Veggie Crunch Burger", description: "Crispy veggie patty with spicy mayo.", price: 219, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m6", restaurantId: "r2", name: "Peri Peri Fries", description: "Crispy fries tossed in peri peri seasoning.", price: 139, image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=900&auto=format&fit=crop", isVeg: true },
  ],
  r3: [
    { id: "m7", restaurantId: "r3", name: "Hyderabadi Chicken Biryani", description: "Aromatic basmati and tender chicken pieces.", price: 349, image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?q=80&w=900&auto=format&fit=crop", isVeg: false },
    { id: "m8", restaurantId: "r3", name: "Paneer Biryani", description: "Spiced paneer cubes layered with rice.", price: 299, image: "https://images.unsplash.com/photo-1701579231267-c830aed56d3f?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m9", restaurantId: "r3", name: "Mutton Seekh Kebab", description: "Smoky skewers with mint chutney.", price: 319, image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?q=80&w=900&auto=format&fit=crop", isVeg: false },
  ],
  r4: [
    { id: "m10", restaurantId: "r4", name: "Veg Hakka Noodles", description: "Wok-tossed noodles with crunchy vegetables.", price: 229, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m11", restaurantId: "r4", name: "Chicken Manchurian", description: "Crispy chicken in spicy soy garlic sauce.", price: 279, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=900&auto=format&fit=crop", isVeg: false },
    { id: "m12", restaurantId: "r4", name: "Veg Dim Sum", description: "Steamed dumplings with sesame dip.", price: 199, image: "https://images.unsplash.com/photo-1596797038530-2c107aa2d6c5?q=80&w=900&auto=format&fit=crop", isVeg: true },
  ],
  r5: [
    { id: "m13", restaurantId: "r5", name: "Grilled Chicken Bowl", description: "Chicken, quinoa, greens, and herb dressing.", price: 329, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=900&auto=format&fit=crop", isVeg: false },
    { id: "m14", restaurantId: "r5", name: "Mediterranean Veg Bowl", description: "Falafel, hummus, veggies, and pita chips.", price: 299, image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m15", restaurantId: "r5", name: "Protein Smoothie", description: "Banana, oats, peanut butter, and whey.", price: 179, image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=900&auto=format&fit=crop", isVeg: true },
  ],
  r6: [
    { id: "m16", restaurantId: "r6", name: "Chocolate Truffle Pastry", description: "Rich chocolate sponge with ganache.", price: 149, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m17", restaurantId: "r6", name: "Belgian Waffle", description: "Crispy waffle with maple and berries.", price: 199, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?q=80&w=900&auto=format&fit=crop", isVeg: true },
    { id: "m18", restaurantId: "r6", name: "Tiramisu Jar", description: "Coffee-soaked sponge and mascarpone cream.", price: 229, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=900&auto=format&fit=crop", isVeg: true },
  ],
};
