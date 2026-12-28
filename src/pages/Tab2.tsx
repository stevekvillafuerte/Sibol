import { IonContent, IonHeader, IonIcon, IonInput, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { leafOutline, searchOutline, sunnyOutline, waterOutline } from 'ionicons/icons';
import { useMemo, useState } from 'react';

const plants = [
  {
    name: 'Monstera deliciosa',
    detail: 'A statement plant with iconic split leaves.',
    light: 'Bright, indirect light',
    water: 'Every 1–2 weeks',
    image: 'monstera',
  },
  {
    name: 'Boston fern',
    detail: 'A soft, leafy classic that loves humidity.',
    light: 'Indirect light',
    water: 'Keep soil moist',
    image: 'fern',
  },
  {
    name: 'Snake plant',
    detail: 'An easygoing plant for new growers.',
    light: 'Low to bright light',
    water: 'Every 2–3 weeks',
    image: 'snake',
  },
];

const Tab2: React.FC = () => {
  const [query, setQuery] = useState('');
  const visiblePlants = useMemo(
    () => plants.filter((plant) => plant.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Explore plants</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="demo-content" fullscreen>
        <main className="demo-shell">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">FIND YOUR NEXT FAVORITE</p>
              <h1>A plant for every space.</h1>
              <p className="welcome-copy">Browse beginner-friendly plants and find your perfect leafy companion.</p>
            </div>
            <span className="explore-badge">
              <IonIcon icon={leafOutline} />
            </span>
          </section>
          <label className="plant-search">
            <IonIcon icon={searchOutline} />
            <IonInput
              value={query}
              onIonInput={(event) => setQuery(event.detail.value ?? '')}
              placeholder="Search plants"
              aria-label="Search plants"
            />
          </label>
          <div className="section-heading explore-heading">
            <div>
              <p className="eyebrow">THE SIBOL EDIT</p>
              <h2>Plants to fall for</h2>
            </div>
            <span className="result-count">{visiblePlants.length} plants</span>
          </div>
          <div className="catalog-grid">
            {visiblePlants.map((plant) => (
              <article className="catalog-card" key={plant.name}>
                <div
                  className={`catalog-photo plant-photo--${plant.image}`}
                  role="img"
                  aria-label={`${plant.name} plant`}
                />
                <div className="catalog-info">
                  <span className="plant-tag">EASY TO LOVE</span>
                  <h3>{plant.name}</h3>
                  <p>{plant.detail}</p>
                  <div className="plant-facts">
                    <span>
                      <IonIcon icon={sunnyOutline} />
                      {plant.light}
                    </span>
                    <span>
                      <IonIcon icon={waterOutline} />
                      {plant.water}
                    </span>
                  </div>
                </div>
              </article>
            ))}
            {visiblePlants.length === 0 && <p className="empty-search">No plants match “{query}”. Try another name.</p>}
          </div>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
