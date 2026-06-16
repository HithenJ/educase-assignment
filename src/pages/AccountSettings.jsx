import { useLocation } from 'react-router-dom'
import styles from './AccountSettings.module.css'
const avatarImg = 'https://i.pravatar.cc/128?img=47'

export default function AccountSettings() {
  const { state } = useLocation()
  const name = state?.name || 'Marry Doe'
  const email = state?.email || 'Marry@Gmail.Com'

  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Account Settings</h2>

      <div className={styles.profileSection}>
        <div className={styles.avatarWrap}>
          <img src={avatarImg} alt="Profile" className={styles.avatar} />
          <span className={styles.cameraIcon}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
                stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="4" stroke="#fff" strokeWidth="2" />
            </svg>
          </span>
        </div>

        <div className={styles.profileInfo}>
          <p className={styles.name}>{name}</p>
          <p className={styles.email}>{email}</p>
        </div>
      </div>

      <p className={styles.bio}>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
    </div>
  )
}
