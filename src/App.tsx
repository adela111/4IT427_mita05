import FilmCard from "./components/FilmCard"

  const films = [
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

  const handleToggleWatched = (title: string) => {
    console.log(`Zmenit stav pozretia filmu: ${title}`);
  };  
  return (
    <div>
      <h1>Moje filmy</h1>
      {films.map((film) => (
        <FilmCard
          key={film.title}
          title={film.title}
          year={film.year}
          genre={film.genre}
          rating={film.rating}
          watched={film.watched}
          onToggleWatched={handleToggleWatched}
        />
      ))}
    </div>
  )
}

export default App
