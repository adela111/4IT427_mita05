/* Stylingová metoda: CSS Modules */

import FilmCard from "./components/FilmCard";
import { useWatchlist } from "./hooks/useWatchlist";
import AddFilmForm from "./components/AddFilmForm";
import styles from "./App.module.css";

function App() {
  const {
    films,
    toggleWatched,
    markAllAsWatched,
    removeFilm,
  } = useWatchlist();

  const watchedCount = films.filter(film => film.watched).length;

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Moje filmy</h1>

      <p className={styles.stats}>
        Pozreté: {watchedCount}/{films.length}
      </p>

      <div className={styles.actions}>
        <button
          onClick={markAllAsWatched}
          className={styles.button}
        >
          Označiť všetky ako pozreté
        </button>
      </div>

      <AddFilmForm />

      <div className={styles.grid}>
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
    </div>
  );
}

export default App;