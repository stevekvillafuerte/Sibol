import { useState, type FormEvent } from "react";
import { IonButton } from "@ionic/react";
import { mailOutline } from "ionicons/icons";
import AuthField from "../components/AuthField";
import AuthPageLayout from "../components/AuthPageLayout";
import PasswordField from "../components/PasswordField";

interface LoginPageProps {
  onCreateAccount: () => void;
}

function LoginPage({ onCreateAccount }: LoginPageProps) {
  const [feedback, setFeedback] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("Authentication is not connected yet.");
  }

  return (
    <AuthPageLayout
      mode="login"
      title="Welcome back!"
      subtitle="Log in to your Sibol account."
      footer={
        <p className="switch-prompt">
          New to Sibol?{" "}
          <button
            type="button"
            className="inline-link"
            onClick={onCreateAccount}
          >
            Create an account
          </button>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthField
          label="Email address"
          name="email"
          icon={mailOutline}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
        />
        <PasswordField mode="login" />
        <div className="form-options">
          <label className="remember-option">
            <input type="checkbox" name="remember" />
            <span>Remember me</span>
          </label>
          <button
            className="text-button"
            type="button"
            onClick={() => setFeedback("Password reset is not connected yet.")}
          >
            Forgot password?
          </button>
        </div>
        <IonButton className="submit-button" expand="block" type="submit">
          Log in
        </IonButton>
        <p className="form-feedback" aria-live="polite">
          {feedback}
        </p>
      </form>
    </AuthPageLayout>
  );
}

export default LoginPage;
