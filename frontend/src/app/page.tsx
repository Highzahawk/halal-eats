// "use client"; // Required for client-side fetching

// import { useEffect, useState } from "react";
// import { api } from  "@/utils/api"; // Ensure this path matches your project

// type Restaurant = {
//   id: string;
//   name: string;
//   location: string;
//   cuisine: string;
//   rating: number;
// };

// export default function Home() {
//   const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function fetchRestaurants() {
//       try {
//         const response = await api.get("/restaurants");
//         setRestaurants(response.data);
//       } catch (error) {
//         console.error("Error fetching restaurants:", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchRestaurants();
//   }, []);

//   return (
//     <main className="p-6">
//       <h1 className="text-2xl font-bold">Restaurants</h1>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <ul className="mt-4">
//           {restaurants.map((restaurant) => (
//             <li key={restaurant.id} className="p-4 border-b">
//               <h2 className="text-xl font-semibold">{restaurant.name}</h2>
//               <p>{restaurant.location}</p>
//               <p>{restaurant.cuisine} - ⭐ {restaurant.rating}</p>
//             </li>
//           ))}
//         </ul>
//       )}
//     </main>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { api } from "@/utils/api"; // Adjust if your path is different

type Restaurant = {
  id: string;
  name: string;
  location: string;
  cuisine: string;
  rating: number;
};

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRestaurants() {
      try {
        const response = await api.get("/restaurants");
        setRestaurants(response.data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurants();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Restaurants</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="space-y-2">
          {restaurants.map((r) => (
            <li key={r.id} className="border p-4 rounded">
              <h2 className="text-lg font-semibold">{r.name}</h2>
              <p>{r.location} – {r.cuisine}</p>
              <p>⭐ {r.rating}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
