import { useState } from "react";
import { IonApp } from "@ionic/react";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

type AuthPage = "login" | "signup";

function App() {
  const [page, setPage] = useState<AuthPage>("login");

  return (
    <IonApp>
      {page === "login" ? (
        <LoginPage onCreateAccount={() => setPage("signup")} />
      ) : (
        <SignupPage onLogIn={() => setPage("login")} />
      )}
    </IonApp>
  );
}

export default App;
