import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { RECIPES, timeLabel, SURFACE_COLOR } from '../data/recipes';
import { useReveal } from '../hooks/useReveal';
import RecipePhoto from '../components/RecipePhoto';
import './RecipeDetail.css';

export default function RecipeDetail({ reduceMotion }) {
  const { id } = useParams();
  const rootRef = useRef(null);
  useReveal(rootRef, reduceMotion);

  const index = RECIPES.findIndex((r) => r.id === id);
  const recipe = RECIPES[index];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!recipe) return <Navigate to="/" replace />;

  return (
    <main ref={rootRef} className={`recipe-detail${reduceMotion ? ' reduce-motion' : ''}`}>
      <Link to="/" className="recipe-detail__back">
        ← All recipes
      </Link>

      <RecipePhoto seed={index} protein={recipe.protein} className="recipe-detail__hero" iconScale={1.8}>
        <span className="recipe-detail__hero-badge" style={{ background: SURFACE_COLOR[recipe.surface] }}>
          {recipe.surface}
        </span>
      </RecipePhoto>

      <div className="recipe-detail__meta">
        <span className="recipe-detail__protein">{recipe.protein}</span>
        <span className="recipe-detail__dot">•</span>
        <span className="recipe-detail__cuisine">{recipe.cuisine}</span>
      </div>
      <h1 className="recipe-detail__title">{recipe.name}</h1>
      <p className="recipe-detail__desc">{recipe.description}</p>

      <div className="recipe-detail__stats">
        <div className="stat-card">
          <div className="stat-card__label">Total Time</div>
          <div className="stat-card__value">{timeLabel(recipe.time)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Difficulty</div>
          <div className="stat-card__value">{recipe.difficulty}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Serves</div>
          <div className="stat-card__value">{recipe.servings}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Surface</div>
          <div className="stat-card__value">{recipe.surface}</div>
        </div>
      </div>

      <div className="recipe-detail__grid">
        <div className="recipe-detail__ingredients-col">
          <h2 className="recipe-detail__heading">Ingredients</h2>
          <div className="ingredients-card">
            {recipe.ingredients.map((ing, i) => (
              <div className="ingredients-card__item" key={i}>
                <span className="ingredients-card__bullet" />
                <span>{ing}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="recipe-detail__heading">Method</h2>
          {recipe.steps.map((text, i) => (
            <div className="method-step" key={i}>
              <span className="method-step__num">{i + 1}</span>
              <p className="method-step__text">{text}</p>
            </div>
          ))}
          <div className="sear-tip">
            <div className="sear-tip__label">◆ Sear Tip</div>
            <p className="sear-tip__text">{recipe.tip}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
