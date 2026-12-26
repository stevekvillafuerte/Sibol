import { useState } from "react";
import { IonIcon } from "@ionic/react";
import {
  eyeOffOutline,
  eyeOutline,
  lockClosedOutline,
} from "ionicons/icons";

interface PasswordFieldProps {
  mode: "login" | "signup";
}

function PasswordField({ mode }: PasswordFieldProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isSignup = mode === "signup";

  return (
    <label className="field">
      <span className="field-label">Password</span>
      <span className="field-control">
        <IonIcon icon={lockClosedOutline} aria-hidden="true" />
        <input
          type={passwordVisible ? "text" : "password"}
          name="password"
          placeholder={isSignup ? "Create a password" : "Enter your password"}
          autoComplete={isSignup ? "new-password" : "current-password"}
          minLength={isSignup ? 8 : undefined}
          required
        />
        <button
          className="visibility-toggle"
          type="button"
          aria-label={passwordVisible ? "Hide password" : "Show password"}
          onClick={() => setPasswordVisible((visible) => !visible)}
        >
          <IonIcon
            icon={passwordVisible ? eyeOffOutline : eyeOutline}
            aria-hidden="true"
          />
        </button>
      </span>
      {isSignup && (
        <span className="field-hint">Use at least 8 characters.</span>
      )}
    </label>
  );
}

export default PasswordField;
