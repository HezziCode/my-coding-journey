/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import styles from "./page.module.css";

import Login from '@/app/login';
import { useAuth } from "./AuthContext";

interface AuthContextType {
  user: any; // Replace 'any' with the actual user type if known
  logOut: () => void;
}

export default function Home() {
  const { user, logOut } = useAuth() as AuthContextType;

  if (!user) {
    return <Login />;
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <button onClick={logOut} className={styles.logoutButton}>
            Sign out
          </button>
        </div>
        
        <p className={styles.welcomeMessage}>
          Welcome back, {user.email || 'User'}! 👋
        </p>

        <div className={styles.content}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>Total Projects</h3>
              <p className={styles.statNumber}>12</p>
            </div>
            <div className={styles.statCard}>
              <h3>Active Tasks</h3>
              <p className={styles.statNumber}>5</p>
            </div>
            <div className={styles.statCard}>
              <h3>Completed</h3>
              <p className={styles.statNumber}>7</p>
            </div>
          </div>

          <div className={styles.recentActivity}>
            <h2 className={styles.sectionTitle}>Recent Activity</h2>
            <div className={styles.activityList}>
              {/* Add your activity items here */}
              <p>No recent activity to display</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}