import { mockRestaurants } from "./mockData";

export const fetchRestaurants = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(mockRestaurants.slice()), 400); 
  });

export const fetchRestaurantById = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const r = mockRestaurants.find((x) => x.id === id);
      r ? resolve(r) : reject(new Error("Not found"));
    }, 300);
  });
