import { IonIcon } from "@ionic/react";
import type { HTMLInputTypeAttribute } from "react";

interface AuthFieldProps {
  label: string;
  name: string;
  icon: string;
  type: HTMLInputTypeAttribute;
  placeholder: string;
  autoComplete: string;
  minLength?: number;
}

function AuthField({
  label,
  name,
  icon,
  type,
  placeholder,
  autoComplete,
  minLength,
}: AuthFieldProps) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="field-control">
        <IonIcon icon={icon} aria-hidden="true" />
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          autoComplete={autoComplete}
          minLength={minLength}
          required
        />
      </span>
    </label>
  );
}

export default AuthField;
