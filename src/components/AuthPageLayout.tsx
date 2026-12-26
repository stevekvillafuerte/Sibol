import type { ReactNode } from "react";
import { IonContent } from "@ionic/react";
import BotanicalArtwork from "./BotanicalArtwork";
import BrandMark from "./BrandMark";

interface AuthPageLayoutProps {
  mode: "login" | "signup";
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

function AuthPageLayout({
  mode,
  title,
  subtitle,
  children,
  footer,
}: AuthPageLayoutProps) {
  return (
    <IonContent className="auth-content" fullscreen>
      <main className="page-shell">
        <section
          className={`auth-card auth-card--${mode}`}
          aria-label={title}
        >
          <div className="card-hero" />
          <div className="card-body">
            <BrandMark />
            <header className="card-heading">
              <h1>{title}</h1>
              <p>{subtitle}</p>
              {mode === "login" && <span className="heading-rule" />}
            </header>
            {children}
            {footer}
          </div>
          <BotanicalArtwork />
        </section>
      </main>
    </IonContent>
  );
}

export default AuthPageLayout;
