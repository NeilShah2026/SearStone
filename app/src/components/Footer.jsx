import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSiteState } from '../context/SiteState';
import './Footer.css';

export default function Footer() {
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
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <div className="site-footer__brand">
            <span className="site-footer__mark" />
            <span className="site-footer__word">SEAR &amp; STONE</span>
          </div>
          <p className="site-footer__tagline">
            Recipes engineered for open flame and flat-top steel. Cook loud, eat well.
          </p>
        </div>
        <div className="site-footer__cols">
          <div>
            <div className="site-footer__label">Cook</div>
            <div className="site-footer__link" onClick={() => filterSurface('Grill')}>
              Grill recipes
            </div>
            <div className="site-footer__link" onClick={() => filterSurface('Griddle')}>
              Griddle recipes
            </div>
          </div>
          <div>
            <div className="site-footer__label">Browse</div>
            <div className="site-footer__link" onClick={goToRecipes}>
              All recipes
            </div>
            <Link to="/" className="site-footer__link">
              Home
            </Link>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        © 2026 Sear &amp; Stone — The Cookout Collective. A demo recipe collection.
      </div>
    </footer>
  );
}
