import { useState, type FormEvent } from "react";
import { IonButton } from "@ionic/react";
import { mailOutline, personOutline } from "ionicons/icons";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import AuthField from "../components/AuthField";
import AuthPageLayout from "../components/AuthPageLayout";
import PasswordField from "../components/PasswordField";

interface SignupPageProps {
  onLogIn: () => void;
}

function SignupPage({ onLogIn }: SignupPageProps) {
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    if (!fullName || !email || !password) {
      setFeedback("Please fill in your name, email, and password.");
      return;
    }

    setLoading(true);
    try {
      // 1. Create the login account in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 2. Save display name on the Auth profile
      await updateProfile(user, { displayName: fullName });

      // 3. Save profile document in Firestore (matches your Excel schema)
      await setDoc(doc(db, "user_profiles", user.uid), {
        user_id: user.uid,
        full_name: fullName,
        email: email,
        city: "",
        region: "",
        experience_level: "Beginner",
        space_type: "",
        created_at: new Date().toISOString(),
      });

      setFeedback("Account created! You can now log in.");
      event.currentTarget.reset();
    } catch (error: unknown) {
      const code = (error as { code?: string }).code;
      if (code === "auth/email-already-in-use") {
        setFeedback("That email is already registered. Try logging in instead.");
      } else if (code === "auth/weak-password") {
        setFeedback("Password should be at least 6 characters.");
      } else if (code === "auth/invalid-email") {
        setFeedback("Please enter a valid email address.");
      } else {
        setFeedback("Could not create account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthPageLayout
      mode="signup"
      title="Create your account"
      subtitle="Save plants, track care, and grow at your own pace."
      footer={
        <>
          <div className="signup-legal">
            By creating an account, you agree to the{" "}
            <button type="button" className="inline-link">
              Terms of Service
            </button>{" "}
            and{" "}
            <button type="button" className="inline-link">
              Privacy Policy
            </button>
          </div>
          <p className="switch-prompt">
            Already have an account?{" "}
            <button
              type="button"
              className="inline-link"
              onClick={onLogIn}
            >
              Log in
            </button>
          </p>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthField
          label="Name"
          name="name"
          icon={personOutline}
          type="text"
          placeholder="Your name"
          autoComplete="name"
        />
        <AuthField
          label="Email address"
          name="email"
          icon={mailOutline}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
        />
        <PasswordField mode="signup" />
        <IonButton
          className="submit-button"
          expand="block"
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating account..." : "Create account"}
        </IonButton>
        <p className="form-feedback" aria-live="polite">
          {feedback}
        </p>
      </form>
    </AuthPageLayout>
  );
}

export default SignupPage;