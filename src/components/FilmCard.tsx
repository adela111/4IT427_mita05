import styles from "./FilmCard.module.css"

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
        <div className={`${styles.card} ${watched ? styles.watched : ""}`}>
            <h2>{title}</h2>
            <p>Rok: {year}</p>
            <p>Žáner: {genre}</p>
            <p>
                Hodnotenie:{" "}
                {isRatingValid ? rating : "Neplatné hodnotenie"}/10
            </p>
            {watched && <p className={styles.badge}>✓ Pozrete</p> }
            <button className={styles.button} onClick={() => onToggleWatched(id)}>
                Zmenit stav pozretia
            </button>
            <button className={styles.button} onClick={() => onRemove(id)}>
                Odstranit film
            </button>
        </div>
    );
}

export default FilmCard;