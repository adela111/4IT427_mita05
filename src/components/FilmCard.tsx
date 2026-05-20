interface FilmCardProps {
    title: string, 
    year: number, 
    genre: string, 
    rating: number, 
    watched: boolean, 
    onToggleWatched: (title: string) => void
}

function FilmCard({
    title,
    year,
    genre,
    rating,
    watched,
    onToggleWatched,
}:FilmCardProps) {
    const isRatingValid = rating >=1 && rating <=10;

    return (
        <div>
            <h2>{title}</h2>
            <p>Rok: {year}</p>
            <p>Žáner: {genre}</p>
            <p>
                Hodnotenie:{" "}
                {isRatingValid ? rating : "Neplatné hodnotenie"}/10
            </p>
            {watched && <p>✓ Pozrete</p> }
            <button onClick={() => onToggleWatched(title)}>
                Zmenit stav pozretia
            </button>
        </div>
    );
}

export default FilmCard;