import { useState } from "react";
import { useWatchlist } from "../hooks/useWatchlist";

function AddFilmForm() {
  const { addFilm } = useWatchlist();
  const [title, setTitle] = useState("");
  const [year, setYear] = useState(2000);
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addFilm({  id: crypto.randomUUID(),
  title,
  year,
  genre,
  rating,
  watched: false,});
    setTitle("");
    setYear(2000);
    setGenre("");
    setRating(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Pridať film</h2>
      <div>
        <label htmlFor="title">Názov:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="year">Rok:</label>
        <input
          type="number"
          id="year"
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value))}
          required
        />
      </div>
      <div>
        <label htmlFor="genre">Žáner:</label>
        <input
          type="text"
          id="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="rating">Hodnotenie:</label>
        <input
          type="number"
          id="rating"
          step="0.1"
          min="0"
          max="10"
          value={rating}
          onChange={(e) => setRating(parseFloat(e.target.value))}
          required
        />
      </div>
      <button type="submit">Pridať film</button>
    </form>
  );
}

export default AddFilmForm;