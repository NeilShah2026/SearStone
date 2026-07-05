import { Link } from 'react-router-dom';
import RecipePhoto from './RecipePhoto';
import { timeLabel, SURFACE_COLOR } from '../data/recipes';
import './RecipeCard.css';

export default function RecipeCard({ recipe, index }) {
  return (
    <Link to={`/recipes/${recipe.id}`} className="recipe-card" data-reveal>
      <RecipePhoto seed={index} protein={recipe.protein} className="recipe-card__photo">
        <span className="recipe-card__badge" style={{ background: SURFACE_COLOR[recipe.surface] }}>
          {recipe.surface}
        </span>
        <span className="recipe-card__time">◷ {timeLabel(recipe.time)}</span>
      </RecipePhoto>
      <div className="recipe-card__body">
        <div className="recipe-card__meta">
          <span className="recipe-card__protein">{recipe.protein}</span>
          <span className="recipe-card__dot">•</span>
          <span className="recipe-card__cuisine">{recipe.cuisine}</span>
        </div>
        <h3 className="recipe-card__name">{recipe.name}</h3>
        <p className="recipe-card__desc">{recipe.description}</p>
        <div className="recipe-card__footer">
          <span className="recipe-card__stat">◆ {recipe.difficulty}</span>
          <span className="recipe-card__stat">☺ Serves {recipe.servings}</span>
          <span className="recipe-card__view">View →</span>
        </div>
      </div>
    </Link>
  );
}
