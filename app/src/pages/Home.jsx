import { useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { RECIPES, matchesTime } from '../data/recipes';
import { useSiteState } from '../context/SiteState';
import { useReveal } from '../hooks/useReveal';
import { useParallax } from '../hooks/useParallax';
import RecipeCard from '../components/RecipeCard';
import FilterBar from '../components/FilterBar';
import './Home.css';

export default function Home({ reduceMotion }) {
  const rootRef = useRef(null);
  const heroGlowRef = useRef(null);
  const location = useLocation();
  const { search, setSearch, filters, setFilter, clearFilters } = useSiteState();

  useReveal(rootRef, reduceMotion);
  useParallax(heroGlowRef, reduceMotion);

  useEffect(() => {
    if (location.state?.scrollTo) {
      requestAnimationFrame(() => {
        document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RECIPES.filter((r) => {
      if (filters.surface && r.surface !== filters.surface) return false;
      if (filters.protein && r.protein !== filters.protein) return false;
      if (filters.cuisine && r.cuisine !== filters.cuisine) return false;
      if (filters.difficulty && r.difficulty !== filters.difficulty) return false;
      if (filters.time && !matchesTime(r.time, filters.time)) return false;
      if (
        q &&
        !(
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.protein.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q)
        )
      )
        return false;
      return true;
    });
  }, [search, filters]);

  const hasActiveFilters = !!(
    filters.surface ||
    filters.protein ||
    filters.cuisine ||
    filters.difficulty ||
    filters.time ||
    search
  );

  return (
    <main ref={rootRef} className={reduceMotion ? 'reduce-motion' : undefined}>
      {/* HERO */}
      <section className="hero">
        <div ref={heroGlowRef} className="hero__glow">
          <div className="hero__glow-a" />
          <div className="hero__glow-b" />
          <div className="hero__texture" />
          <div className="hero__fade" />
        </div>
        <div className="hero__inner">
          <div className="pill" data-reveal>
            <span className="pill__dot" />
            <span>The Cookout Collective</span>
          </div>
          <h1 className="hero__title" data-reveal>
            Cook
            <br />
            with <span className="hero__title-accent">Fire.</span>
          </h1>
          <p className="hero__lead" data-reveal>
            Twenty-four chef-tested recipes for your <strong>grill</strong> and flat-top{' '}
            <strong>griddle</strong>. Filter by heat, protein, cuisine, and time — then get sizzling.
          </p>
          <div className="hero__ctas" data-reveal>
            <a
              href="#recipes"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              Explore Recipes →
            </a>
            <a
              href="#recipes"
              className="btn btn--outline"
              onClick={(e) => {
                e.preventDefault();
                setFilter('surface', 'Griddle');
                document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              Griddle Guide
            </a>
          </div>
          <div className="hero__stats" data-reveal>
            <div>
              <div className="hero__stat-num">24</div>
              <div className="hero__stat-label">Recipes</div>
            </div>
            <div className="hero__stat-divider" />
            <div>
              <div className="hero__stat-num">2</div>
              <div className="hero__stat-label">Cook Surfaces</div>
            </div>
            <div className="hero__stat-divider" />
            <div>
              <div className="hero__stat-num">7</div>
              <div className="hero__stat-label">Cuisines</div>
            </div>
          </div>
        </div>
        <div className="hero__scroll-indicator">
          <span className="hero__scroll-dot" />
        </div>
      </section>

      {/* SURFACE SPLIT */}
      <section className="split">
        <div className="section-heading" data-reveal>
          <div className="section-heading__eyebrow">Two Surfaces, One Obsession</div>
          <h2 className="section-heading__title">Pick your heat</h2>
        </div>
        <div className="split__grid">
          <div
            className="split-card split-card--grill"
            data-reveal
            onClick={() => {
              setFilter('surface', 'Grill');
              document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            <div className="split-card__texture" />
            <div className="split-card__content">
              <div className="split-card__eyebrow">Open Flame</div>
              <h3 className="split-card__title">The Grill</h3>
              <p className="split-card__desc">
                Char, smoke, and sear marks. Grates over live fire for steaks, ribs, and skewers.
              </p>
              <span className="split-card__cta">Browse grill →</span>
            </div>
          </div>
          <div
            className="split-card split-card--griddle"
            data-reveal
            onClick={() => {
              setFilter('surface', 'Griddle');
              document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            <div className="split-card__texture" />
            <div className="split-card__content">
              <div className="split-card__eyebrow" style={{ color: 'var(--gold)' }}>
                Flat-Top Steel
              </div>
              <h3 className="split-card__title">The Griddle</h3>
              <p className="split-card__desc">
                Edge-to-edge heat for smash burgers, fried rice, fajitas, and big breakfasts.
              </p>
              <span className="split-card__cta">Browse griddle →</span>
            </div>
          </div>
        </div>
      </section>

      {/* RECIPES */}
      <section id="recipes" className="recipes">
        <div className="recipes__header" data-reveal>
          <div>
            <div className="section-heading__eyebrow">The Collection</div>
            <h2 className="section-heading__title">Every Recipe</h2>
          </div>
          <div className="search">
            <input
              className="search__input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes…"
            />
            <span className="search__icon">⌕</span>
          </div>
        </div>

        <FilterBar />

        <div className="recipes__toolbar" data-reveal>
          <span className="recipes__count">
            <strong>{filtered.length}</strong> {filtered.length === 1 ? 'recipe' : 'recipes'}
          </span>
          {hasActiveFilters && (
            <span className="recipes__clear" onClick={clearFilters}>
              ✕ Clear all filters
            </span>
          )}
        </div>

        <div className="recipes__grid">
          {filtered.map((r) => (
            <RecipeCard key={r.id} recipe={r} index={RECIPES.indexOf(r)} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="recipes__empty">
            <div className="recipes__empty-icon">◍</div>
            <p className="recipes__empty-title">No recipes match those filters.</p>
            <span className="recipes__clear" onClick={clearFilters}>
              Clear filters and try again
            </span>
          </div>
        )}
      </section>
    </main>
  );
}
