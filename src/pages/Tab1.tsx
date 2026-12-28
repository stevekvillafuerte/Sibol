import { IonButton, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { arrowForwardOutline, calendarOutline, waterOutline } from 'ionicons/icons';

const Tab1: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Sibol</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="demo-content" fullscreen>
      <main className="demo-shell">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">YOUR LITTLE GREEN SPACE</p>
            <h1>
              Good morning, plant lover <span aria-hidden="true">🌿</span>
            </h1>
            <p className="welcome-copy">A little care goes a long way. Here’s your garden today.</p>
          </div>
          <div className="weather-pill">
            <span aria-hidden="true">☀️</span> 24° <span>Sunny</span>
          </div>
        </section>

        <section className="garden-hero" aria-label="Garden overview">
          <div className="hero-copy">
            <span className="hero-kicker">GROW AT YOUR OWN PACE</span>
            <h2>
              Make room
              <br />
              for more green.
            </h2>
            <p>Keep your plants happy, one small ritual at a time.</p>
            <IonButton routerLink="/tabs/tab2" className="hero-button">
              Explore plants <IonIcon slot="end" icon={arrowForwardOutline} />
            </IonButton>
          </div>
          <div className="hero-plant" aria-hidden="true">
            <span className="hero-leaf hero-leaf-one" />
            <span className="hero-leaf hero-leaf-two" />
            <span className="hero-leaf hero-leaf-three" />
            <span className="hero-pot" />
          </div>
          <span className="hero-sparkle sparkle-one" aria-hidden="true">
            ✦
          </span>
          <span className="hero-sparkle sparkle-two" aria-hidden="true">
            ✦
          </span>
        </section>

        <section className="today-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MONDAY, JUNE 16</p>
              <h2>Your garden today</h2>
            </div>
            <a href="/tabs/tab3" className="text-link">
              View garden <IonIcon icon={arrowForwardOutline} />
            </a>
          </div>
          <div className="stat-grid">
            <article className="stat-card">
              <span className="stat-icon water-icon">
                <IonIcon icon={waterOutline} />
              </span>
              <div>
                <strong>2 plants</strong>
                <span>need a drink</span>
              </div>
              <span className="stat-dot" />
            </article>
            <article className="stat-card">
              <span className="stat-icon calendar-icon">
                <IonIcon icon={calendarOutline} />
              </span>
              <div>
                <strong>5 plants</strong>
                <span>looking happy</span>
              </div>
              <span className="stat-check">✓</span>
            </article>
          </div>
        </section>

        <section className="plants-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A FEW LEAFY FRIENDS</p>
              <h2>Growing with you</h2>
            </div>
            <a href="/tabs/tab3" className="text-link">
              See all <IonIcon icon={arrowForwardOutline} />
            </a>
          </div>
          <div className="plant-preview-grid">
            <article className="plant-preview plant-preview--monstera">
              <div className="plant-photo plant-photo--monstera" role="img" aria-label="Monstera leaves" />
              <div className="plant-preview-info">
                <span>Easy care</span>
                <h3>Monstera</h3>
                <p>
                  <IonIcon icon={waterOutline} /> Water in 2 days
                </p>
              </div>
            </article>
            <article className="plant-preview plant-preview--fern">
              <div className="plant-photo plant-photo--fern" role="img" aria-label="Fern leaves" />
              <div className="plant-preview-info">
                <span>Loves humidity</span>
                <h3>Boston fern</h3>
                <p>
                  <IonIcon icon={waterOutline} /> Water today
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </IonContent>
  </IonPage>
);

export default Tab1;
