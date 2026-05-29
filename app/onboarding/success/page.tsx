'use client';

import { useRouter } from 'next/navigation';
import styles from './success.module.css';

export default function SuccessPage() {
  const router = useRouter();

  const handleStartOver = () => {
    router.push('/onboarding');
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconContainer}>
          <div className={styles.icon}>✓</div>
        </div>
        
        <h1 className={styles.title}>Thank You!</h1>
        <p className={styles.subtitle}>
          Your onboarding submission has been received successfully.
        </p>
        
        <div className={styles.content}>
          <h2 className={styles.sectionTitle}>What's Next?</h2>
          <ul className={styles.list}>
            <li>Check your email for a confirmation message</li>
            <li>Our team will review your information</li>
            <li>We'll reach out within 24-48 hours to schedule a call</li>
            <li>Get ready to transform your business!</li>
          </ul>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleStartOver}
          >
            Start Over
          </button>
        </div>
      </div>
    </div>
  );
}
