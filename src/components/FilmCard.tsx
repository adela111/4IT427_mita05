interface FilmCardProps {
    id: string,
    title: string, 
    year: number, 
    genre: string, 
    rating: number, 
    watched: boolean,
    onToggleWatched: (id: string) => void
    onRemove: (id: string) => void
}

function FilmCard({
    id,
    title,
    year,
    genre,
    rating,
    watched,
    onToggleWatched,
    onRemove,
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
            <button onClick={() => onToggleWatched(id)}>
                Zmenit stav pozretia
            </button>
            <button onClick={() => onRemove(id)}>
                Odstranit film
            </button>
        </div>
    );
}

export default FilmCard;