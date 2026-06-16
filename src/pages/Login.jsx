import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Login.module.css'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLogin = (e) => {
    e.preventDefault()
   
    if (!isActive) return
    navigate('/account')
  }

  const isActive = form.email.length > 0 && form.password.length > 0

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        Signin to your<br />PopX account
      </h1>
      <p className={styles.subtitle}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <form className={styles.form} onSubmit={handleLogin}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter email address"
            className={styles.input}
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter password"
            className={styles.input}
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className={`${styles.btnLogin} ${isActive ? styles.active : ''}`}
        >
          Login
        </button>
      </form>
    </div>
  )
}
