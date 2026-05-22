import FilmCard from "./components/FilmCard"
import { useWatchlist } from "./hooks/useWatchlist"
import AddFilmForm from "./components/AddFilmForm"

function App() {
  const { films, 
    toggleWatched, 
    markAllAsWatched,
    removeFilm,
  } = useWatchlist();

  const watchedCount = films.filter(film => film.watched).length;

  return (
    <div>
      <h1>Moje filmy</h1>
      <p>Pozreté: {watchedCount}/{films.length}</p>
      <button onClick={markAllAsWatched}>Oznacit vsetky ako pozrete</button>
      <AddFilmForm />
      {films.map((film) => (
        <FilmCard
          key={film.id}
          id={film.id}
          title={film.title}
          year={film.year}
          genre={film.genre}
          rating={film.rating}
          watched={film.watched}
          onToggleWatched={toggleWatched}
          onRemove={removeFilm}
        />
      ))}
    </div>
  )
}

export default App
