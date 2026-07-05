import { uniq, SURFACE_COLOR } from '../data/recipes';
import { useSiteState } from '../context/SiteState';
import './FilterBar.css';

const TIME_BUCKETS = [
  { value: 'under30', label: 'Under 30 min' },
  { value: 'mid', label: '30–60 min' },
  { value: 'over60', label: 'Over 60 min' },
];

function Chip({ active, color, label, onClick }) {
  return (
    <span
      className={`filter-chip${active ? ' filter-chip--active' : ''}`}
      style={active ? { background: color, borderColor: color } : undefined}
      onClick={onClick}
    >
      {label}
    </span>
  );
}

export default function FilterBar() {
  const { filters, toggleFilter } = useSiteState();

  const groups = [
    {
      label: 'Surface',
      chips: [
        { value: 'Grill', color: SURFACE_COLOR.Grill },
        { value: 'Griddle', color: SURFACE_COLOR.Griddle },
      ].map((c) => ({
        label: c.value,
        active: filters.surface === c.value,
        color: c.color,
        onClick: () => toggleFilter('surface', c.value),
      })),
    },
    {
      label: 'Protein',
      chips: uniq('protein').map((v) => ({
        label: v,
        active: filters.protein === v,
        color: '#ff5a1f',
        onClick: () => toggleFilter('protein', v),
      })),
    },
    {
      label: 'Cuisine',
      chips: uniq('cuisine').map((v) => ({
        label: v,
        active: filters.cuisine === v,
        color: '#ff5a1f',
        onClick: () => toggleFilter('cuisine', v),
      })),
    },
    {
      label: 'Difficulty',
      chips: ['Easy', 'Medium', 'Hard'].map((v) => ({
        label: v,
        active: filters.difficulty === v,
        color: '#ff5a1f',
        onClick: () => toggleFilter('difficulty', v),
      })),
    },
    {
      label: 'Time',
      chips: TIME_BUCKETS.map((b) => ({
        label: b.label,
        active: filters.time === b.value,
        color: '#ff5a1f',
        onClick: () => toggleFilter('time', b.value),
      })),
    },
  ];

  return (
    <div className="filter-bar" data-reveal>
      {groups.map((group) => (
        <div className="filter-bar__row" key={group.label}>
          <span className="filter-bar__label">{group.label}</span>
          <div className="filter-bar__chips">
            {group.chips.map((chip) => (
              <Chip key={chip.label} {...chip} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
