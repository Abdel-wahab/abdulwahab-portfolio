import './AtmosphericBackground.css';

export function AtmosphericBackground() {
  return (
    <div className="atmo-bg" aria-hidden="true">
      <div className="atmo-cloud atmo-cloud--1" />
      <div className="atmo-cloud atmo-cloud--2" />
      <div className="atmo-cloud atmo-cloud--3" />
      <div className="atmo-vignette" />
      <div className="atmo-grain" />
    </div>
  );
}
