import React, { createContext, useContext, useMemo, useState, ReactNode } from "react";
import house1 from "@/assets/house-1.jpg";
import house2 from "@/assets/house-2.jpg";
import house3 from "@/assets/house-3.jpg";

export type Comment = {
  id: string;
  text: string;
  createdAt: number;
};

export type House = {
  id: string;
  title: string;
  price: number;
  location: string;
  description: string;
  imageUrls: string[];
  videoUrl?: string;
  likes: number;
  liked: boolean;
  favorited: boolean;
  comments: Comment[];
  sold: boolean;
  soldAt?: number;
};

export type NewHouseInput = {
  title: string;
  price: number;
  location: string;
  description: string;
  imageUrls: string[];
  videoUrl?: string;
};

export type EditHouseInput = {
  id: string;
  title: string;
  price: number;
  location: string;
  description: string;
  imageUrls: string[];
  videoUrl?: string;
};

function formatPrice(n: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);
}

const initialHouses: House[] = [
  {
    id: crypto.randomUUID(),
    title: "Minimalist Modern Home",
    price: 725000,
    location: "Downtown, City Center",
    description: "Bright, open floor plan with designer finishes and landscaped yard.",
    imageUrls: [house1],
    likes: 12,
    liked: false,
    favorited: false,
    comments: [],
    sold: false,
  },
  {
    id: crypto.randomUUID(),
    title: "Contemporary Suburban Retreat",
    price: 865000,
    location: "Suburban Heights, Quiet Neighborhood",
    description: "Crisp lines, warm interiors, and a peaceful cul-de-sac location.",
    imageUrls: [house2],
    likes: 8,
    liked: false,
    favorited: false,
    comments: [],
    sold: false,
  },
  {
    id: crypto.randomUUID(),
    title: "Scandinavian Cottage",
    price: 489000,
    location: "Riverside District, Nature Area",
    description: "Cozy charm meets modern comfort with abundant natural light.",
    imageUrls: [house3],
    likes: 21,
    liked: false,
    favorited: false,
    comments: [],
    sold: false,
  },
];

interface HousesContextValue {
  houses: House[];
  formatPrice: (n: number) => string;
  addHouse: (input: NewHouseInput) => void;
  editHouse: (input: EditHouseInput) => void;
  deleteHouse: (id: string) => void;
  toggleSold: (id: string) => void;
  toggleLike: (id: string) => void;
  toggleFavorite: (id: string) => void;
  addComment: (id: string, text: string) => void;
}

const HousesContext = createContext<HousesContextValue | undefined>(undefined);

export const HousesProvider = ({ children }: { children: ReactNode }) => {
  const [houses, setHouses] = useState<House[]>(initialHouses);

  const addHouse = (input: NewHouseInput) => {
    setHouses((prev) => [
      {
        id: crypto.randomUUID(),
        title: input.title.trim(),
        price: input.price,
        location: input.location.trim(),
        description: input.description.trim(),
        imageUrls: input.imageUrls,
        videoUrl: input.videoUrl,
        likes: 0,
        liked: false,
        favorited: false,
        comments: [],
        sold: false,
      },
      ...prev,
    ]);
  };

  const editHouse = (input: EditHouseInput) => {
    setHouses((prev) =>
      prev.map((h) =>
        h.id === input.id
          ? {
              ...h,
              title: input.title.trim(),
              price: input.price,
              location: input.location.trim(),
              description: input.description.trim(),
              imageUrls: input.imageUrls,
              videoUrl: input.videoUrl,
            }
          : h
      )
    );
  };

  const deleteHouse = (id: string) => {
    setHouses((prev) => prev.filter((h) => h.id !== id));
  };

  const toggleSold = (id: string) => {
    setHouses((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              sold: !h.sold,
              soldAt: !h.sold ? Date.now() : undefined,
            }
          : h
      )
    );
  };

  const toggleLike = (id: string) => {
    setHouses((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              liked: !h.liked,
              likes: h.liked ? Math.max(0, h.likes - 1) : h.likes + 1,
            }
          : h
      )
    );
  };

  const toggleFavorite = (id: string) => {
    setHouses((prev) => prev.map((h) => (h.id === id ? { ...h, favorited: !h.favorited } : h)));
  };

  const addComment = (id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setHouses((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              comments: [
                { id: crypto.randomUUID(), text: trimmed, createdAt: Date.now() },
                ...h.comments,
              ],
            }
          : h
      )
    );
  };

  const value: HousesContextValue = useMemo(
    () => ({ houses, addHouse, editHouse, deleteHouse, toggleSold, toggleLike, toggleFavorite, addComment, formatPrice }),
    [houses]
  );

  return <HousesContext.Provider value={value}>{children}</HousesContext.Provider>;
};

export const useHouses = () => {
  const ctx = useContext(HousesContext);
  if (!ctx) throw new Error("useHouses must be used within HousesProvider");
  return ctx;
};
