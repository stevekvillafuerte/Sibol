import { useState, type FormEvent } from 'react';
import { IonButton } from '@ionic/react';
import { mailOutline, personOutline } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';
import AuthField from '../components/AuthField';
import AuthPageLayout from '../components/AuthPageLayout';
import PasswordField from '../components/PasswordField';

function SignupPage() {
  const [feedback, setFeedback] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('Authentication is not connected yet.');
  }

  return (
    <AuthPageLayout
      mode="signup"
      title="Create your account"
      subtitle="Save plants, track care, and grow at your own pace."
      footer={
        <>
          <div className="signup-legal">
            By creating an account, you agree to the{' '}
            <button type="button" className="inline-link">Terms of Service</button>{' '}
            and <button type="button" className="inline-link">Privacy Policy</button>
          </div>
          <p className="switch-prompt">
            Already have an account?{' '}
            <button type="button" className="inline-link" onClick={() => navigate('/login')}>
              Log in
            </button>
          </p>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthField label="Name" name="name" icon={personOutline} type="text" placeholder="Your name" autoComplete="name" />
        <AuthField label="Email address" name="email" icon={mailOutline} type="email" placeholder="you@example.com" autoComplete="email" />
        <PasswordField mode="signup" />
        <IonButton className="submit-button" expand="block" type="submit">Create account</IonButton>
        <p className="form-feedback" aria-live="polite">{feedback}</p>
      </form>
    </AuthPageLayout>
  );
}

export default SignupPage;
