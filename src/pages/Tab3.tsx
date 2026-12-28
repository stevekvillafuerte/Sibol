import { IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { checkmarkCircleOutline, leafOutline, waterOutline } from 'ionicons/icons';

const Tab3: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>My garden</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="demo-content" fullscreen>
      <main className="demo-shell">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">YOUR PLANTS, YOUR PROGRESS</p>
            <h1>My little jungle.</h1>
            <p className="welcome-copy">You’re doing a lovely job. Keep showing up for your plants.</p>
          </div>
          <span className="garden-count">
            <IonIcon icon={leafOutline} />
            <strong>7</strong>
            <small>plants</small>
          </span>
        </section>
        <section className="care-card">
          <div className="care-card-icon">
            <IonIcon icon={waterOutline} />
          </div>
          <div>
            <span className="eyebrow">TODAY’S CARE</span>
            <h2>Two plants need water</h2>
            <p>A quick check-in will keep them thriving.</p>
          </div>
          <span className="care-number">02</span>
        </section>
        <div className="section-heading garden-list-heading">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h2>All plants</h2>
          </div>
          <span className="result-count">7 total</span>
        </div>
        <div className="garden-list">
          <article className="garden-row">
            <div className="garden-thumb plant-photo--monstera" />
            <div className="garden-plant-name">
              <h3>Monstera</h3>
              <p>Living room · Water in 2 days</p>
            </div>
            <span className="health-chip">
              <IonIcon icon={checkmarkCircleOutline} /> Happy
            </span>
          </article>
          <article className="garden-row">
            <div className="garden-thumb plant-photo--fern" />
            <div className="garden-plant-name">
              <h3>Boston fern</h3>
              <p>Bedroom · Needs water today</p>
            </div>
            <span className="care-chip">
              <IonIcon icon={waterOutline} /> Water
            </span>
          </article>
          <article className="garden-row">
            <div className="garden-thumb plant-photo--snake" />
            <div className="garden-plant-name">
              <h3>Snake plant</h3>
              <p>Entryway · Looking lovely</p>
            </div>
            <span className="health-chip">
              <IonIcon icon={checkmarkCircleOutline} /> Happy
            </span>
          </article>
        </div>
        <p className="demo-note">Demo garden · Your plant updates are not saved yet.</p>
      </main>
    </IonContent>
  </IonPage>
);

export default Tab3;
