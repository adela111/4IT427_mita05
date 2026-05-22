import { useState } from "react";
import { useWatchlist } from "../hooks/useWatchlist";
import styles from "./AddFilmForm.module.css"

function AddFilmForm() {
  const { addFilm } = useWatchlist();
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addFilm({  id: crypto.randomUUID(),
  title,
  year: Number(year),
  genre,
  rating: Number(rating),
  watched: false,});
    setTitle("");
    setYear("");
    setGenre("");
    setRating("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Pridať film</h2>
      <div className={styles.fields}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">Názov:</label>
        <input
          type="text"
          id="title"
          value={title}
          className={styles.input}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="year">Rok:</label>
        <input
          type="number"
          id="year"
          value={year}
          className={styles.input}
          onChange={(e) => setYear(e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="genre">Žáner:</label>
        <input
          type="text"
          id="genre"
          value={genre}
          className={styles.input}  
          onChange={(e) => setGenre(e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="rating">Hodnotenie:</label>
        <input
          type="number"
          id="rating"
          step="0.1"
          min="0"
          max="10"
          value={rating}
          className={styles.input}
          onChange={(e) => setRating(e.target.value)}
          required
        />
      </div>
      </div>
      <button type="submit" className={styles.button}>
        Pridať film
      </button>
    </form>
  );
}

export default AddFilmForm;