import {createContext, useState, useEffect, type ReactNode} from "react";
import type { Film } from "../types/film.types";

type WatchlistContextValue = {
    films: Film[];
    addFilm: (film: Film) => void;
    removeFilm: (id: string) => void;
    toggleWatched: (id: string) => void;
    markAllAsWatched: () => void;
}

export const WatchlistContext = createContext<WatchlistContextValue|null>(null);

const initialFilms: Film[] = [
    {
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
    },];



interface WatchlistProviderProps {
    children: ReactNode;
}

export function WatchlistProvider({children}:WatchlistProviderProps) {
    const [films, setFilms] = useState<Film[]>(initialFilms); 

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

    useEffect(() => {
        const watchedCount = films.filter(film => film.watched).length;
        const totalCount = films.length;
        document.title = `Pozreté: ${watchedCount}/${totalCount}`;
    }, [films]);

    return (
        <WatchlistContext.Provider value={{ films, addFilm, removeFilm, toggleWatched, markAllAsWatched }}>
            {children}
        </WatchlistContext.Provider>
    );
}