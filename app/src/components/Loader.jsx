import './Loader.css';

export default function Loader({ fading }) {
  return (
    <div className={`loader${fading ? ' loader--fading' : ''}`} aria-hidden="true">
      <div className="loader__bars">
        <span className="loader__bar" style={{ animationDelay: '0s' }} />
        <span className="loader__bar" style={{ animationDelay: '.15s' }} />
        <span className="loader__bar" style={{ animationDelay: '.3s' }} />
        <span className="loader__bar" style={{ animationDelay: '.45s' }} />
        <span className="loader__bar" style={{ animationDelay: '.6s' }} />
      </div>
      <div className="loader__text">
        <div className="loader__brand">SEAR &amp; STONE</div>
        <div className="loader__caption">FIRING UP THE GRILL</div>
      </div>
    </div>
  );
}
