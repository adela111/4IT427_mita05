import {createContext, useState} from "react";
import type { Film } from "../types/film.types";

type WatchlistContextValue = {
    films: Film[];
    addFilm: (film: Film) => void;
    removeFilm: (id: string) => void;
    toggleWatched: (id: string) => void;
    markAllAsWatched: () => void;
}

export const WatchlistContext = createContext<WatchlistContextValue|null>(null);

export function WatchlistProvider({children}:{children: React.ReactNode}) {
    const [films, setFilms] = useState<Film[]>([  {
    id: "1",
    title: "Shrek",
    year: 2001,
    genre: "Animovaný",
    rating: 8.0,
    watched: true,
  },
  {
    id: "2",
    title: "Pán prsteňov",
    year: 2001,
    genre: "Fantasy",
    rating: 8.8,
    watched: false,
  },
  {
    id: "3",
    title: "Matrix",
    year: 1999,
    genre: "Sci-fi",
    rating: 8.7,
    watched: true,
  },]);

    const addFilm = (film: Film) => {
        setFilms(prev => [...prev, film]);
    }

    const removeFilm = (id: string) => {
        setFilms(prev => prev.filter(film => film.id !== id));
    }

    const toggleWatched = (id: string) => {
        setFilms(prev => prev.map(film => 
            film.id === id ? {...film, watched: !film.watched} : film
        ));
    }

    const markAllAsWatched = () => {
        setFilms(prev => prev.map(film => ({...film, watched: true})));
    }

    return (
        <WatchlistContext.Provider value={{ films, addFilm, removeFilm, toggleWatched, markAllAsWatched }}>
            {children}
        </WatchlistContext.Provider>
    );
}