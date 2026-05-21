import FilmCard from "./components/FilmCard"
import { useWatchlist } from "./hooks/useWatchlist"
import type { Film } from "./types/film.types";

const initialFilms:Film[] = [
    {
      title: 'Shrek',
      year: 2001,
      genre: 'Animovaný',
      rating: 8.0,
      watched: true,
    },
    {
      title: 'Pán prsteňov: Spoločenstvo prsteňa',
      year: 2001,
      genre: 'Fantasy',
      rating: 8.8,
      watched: false,
    },
    {
      title: 'Matrix',
      year: 1999,
      genre: 'Sci-fi',
      rating: 8.7,
      watched: true,
    }, 
  ];
  

function App() {
  const { films, toggleWatched, markAllAsWatched,} = useWatchlist(initialFilms);

  return (
    <div>
      <h1>Moje filmy</h1>

      <button onClick={markAllAsWatched}>Oznacit vsetky ako pozrete</button>

      {films.map((film) => (
        <FilmCard
          key={film.title}
          title={film.title}
          year={film.year}
          genre={film.genre}
          rating={film.rating}
          watched={film.watched}
          onToggleWatched={toggleWatched}
        />
      ))}
    </div>
  )
}

export default App
