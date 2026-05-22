import {createContext, useState, useEffect, type ReactNode} from "react";
import type { Film } from "../types/film.types";
import { useQuery } from "@tanstack/react-query";
import {fetchFilms} from "../api/films";

type WatchlistContextValue = {
    films: Film[];
    loading: boolean;
    error: string | null;
    addFilm: (film: Omit<Film, 'id'>) => void;
    removeFilm: (id: string) => void;
    toggleWatched: (id: string) => void;
    markAllAsWatched: () => void;
}

export const WatchlistContext = createContext<WatchlistContextValue|null>(null);

interface WatchlistProviderProps {
    children: ReactNode;
}

export function WatchlistProvider({children}:WatchlistProviderProps) {
    const { data, isLoading, error } 
    = useQuery({
        queryKey: ['films'],
        queryFn: fetchFilms,
    });
    const [films, setFilms] = useState<Film[]>([]); 

    const addFilm = (film: Omit<Film, 'id'>) => {
        setFilms(prev => [...prev, {...film, id: Date.now().toString()}]);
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

    useEffect(() => {
        if (data && films.length === 0) {
            setFilms(data);
        }
    },[data, films.length]);

    return (
        <WatchlistContext.Provider value={{ films, loading: isLoading, error: error? (error as Error).message : null, addFilm, removeFilm, toggleWatched, markAllAsWatched }}>
            {children}
        </WatchlistContext.Provider>
    );
}