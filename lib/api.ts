import { categories, menuByRestaurant, restaurants } from "@/lib/mock-data";
import { MenuItem, Restaurant, UserCredentials } from "@/types";

const simulateNetwork = async <T,>(data: T, delay = 300): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), delay));

export const getCategories = async () => simulateNetwork(categories);

export const getRestaurants = async (): Promise<Restaurant[]> => simulateNetwork(restaurants);

export const getRestaurantById = async (restaurantId: string): Promise<Restaurant | null> => {
  const restaurant = restaurants.find((item) => item.id === restaurantId) ?? null;
  return simulateNetwork(restaurant);
};

export const getMenu = async (restaurantId: string): Promise<MenuItem[]> => {
  const menu = menuByRestaurant[restaurantId] ?? [];
  return simulateNetwork(menu);
};

export const loginUser = async (credentials: UserCredentials) => {
  if (!credentials.email || !credentials.password) {
    throw new Error("Email and password are required.");
  }

  return simulateNetwork({
    success: true,
    token: "mock-jwt-token",
    user: {
      id: "u1",
      name: credentials.email.split("@")[0],
      email: credentials.email,
    },
  });
};

export const signupUser = async (payload: { name: string } & UserCredentials) => {
  if (!payload.name || !payload.email || !payload.password) {
    throw new Error("Name, email, and password are required.");
  }

  return simulateNetwork({
    success: true,
    message: "Mock signup complete.",
  });
};
