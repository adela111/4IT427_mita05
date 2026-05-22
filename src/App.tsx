/* Stylingová metoda: CSS Modules */

import {Route, Routes, NavLink, Navigate} from "react-router-dom";
import WatchlistPage from "./pages/WatchlistPage";
import AddFilmPage from "./pages/AddFilmPage";
import styles from "./App.module.css";

function App() {
  return (
    <div>
      <nav className={styles.nav}>
        <NavLink to='/' end
        className={({isActive}) => isActive ? styles.active : styles.link}>
          Moje filmy
        </NavLink>
        <NavLink to='/form'
        className={({isActive}) => isActive ? styles.active : styles.link}>
          Pridať film
        </NavLink>
      </nav>
      <Routes>
        <Route path='/' element={<WatchlistPage />} />
        <Route path='/form' element={<AddFilmPage />} />
        <Route path='*' element={<Navigate to='/' />} />
      </Routes>
    </div>
  );
}

export default App;