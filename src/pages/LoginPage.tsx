import { useState, useRef, type FormEvent } from "react";
import { IonButton } from "@ionic/react";
import { mailOutline } from "ionicons/icons";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import AuthField from "../components/AuthField";
import AuthPageLayout from "../components/AuthPageLayout";
import PasswordField from "../components/PasswordField";

interface LoginPageProps {
  onCreateAccount: () => void;
}

function LoginPage({ onCreateAccount }: LoginPageProps) {
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const remember = formData.get("remember") === "on";

    if (!email || !password) {
      setFeedback("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      await setPersistence(
        auth,
        remember ? browserLocalPersistence : browserSessionPersistence
      );
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      setFeedback(
        `Welcome back, ${userCredential.user.displayName || userCredential.user.email}!`
      );
    } catch (error: unknown) {
      const code = (error as { code?: string }).code;
      if (
        code === "auth/invalid-credential" ||
        code === "auth/wrong-password" ||
        code === "auth/user-not-found"
      ) {
        setFeedback("Incorrect email or password.");
      } else if (code === "auth/invalid-email") {
        setFeedback("Please enter a valid email address.");
      } else if (code === "auth/too-many-requests") {
        setFeedback("Too many failed attempts. Please try again later.");
      } else {
        setFeedback("Could not log in. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    const email = formRef.current
      ? String(new FormData(formRef.current).get("email") || "").trim()
      : "";

    if (!email) {
      setFeedback("Enter your email address above first, then click Forgot password.");
      return;
    }

    setFeedback("");
    try {
      await sendPasswordResetEmail(auth, email);
      setFeedback("Password reset link sent! Check your email inbox.");
    } catch (error: unknown) {
      const code = (error as { code?: string }).code;
      if (code === "auth/invalid-email") {
        setFeedback("Please enter a valid email address.");
      } else {
        setFeedback("Could not send reset email. Please try again.");
      }
    }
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
      <form ref={formRef} className="auth-form" onSubmit={handleSubmit}>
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
            onClick={handleForgotPassword}
          >
            Forgot password?
          </button>
        </div>
        <IonButton
          className="submit-button"
          expand="block"
          type="submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Log in"}
        </IonButton>
        <p className="form-feedback" aria-live="polite">
          {feedback}
        </p>
      </form>
    </AuthPageLayout>
  );
}

export default LoginPage;