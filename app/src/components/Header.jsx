import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSiteState } from '../context/SiteState';
import './Header.css';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setFilter } = useSiteState();

  const goToRecipes = () => {
    if (location.pathname === '/') {
      document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/', { state: { scrollTo: true } });
    }
  };

  const filterSurface = (surface) => {
    setFilter('surface', surface);
    goToRecipes();
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label="Sear & Stone home">
          <span className="brand__mark" />
          <span className="brand__word">SEAR &amp; STONE</span>
        </Link>
        <nav className="site-nav">
          <span className="site-nav__link" onClick={goToRecipes}>
            Recipes
          </span>
          <span className="site-nav__link" onClick={() => filterSurface('Grill')}>
            Grill
          </span>
          <span className="site-nav__link" onClick={() => filterSurface('Griddle')}>
            Griddle
          </span>
          <span className="site-nav__cta" onClick={goToRecipes}>
            Browse
          </span>
        </nav>
      </div>
    </header>
  );
}
