import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Login.module.css'

export default function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const isActive =
    form.email.trim() !== '' &&
    form.password.trim() !== ''

  const handleLogin = (e) => {
    e.preventDefault()

    if (!isActive) return

    navigate('/account')
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        Signin to your
        <br />
        PopX account
      </h1>

      <p className={styles.subtitle}>
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <form className={styles.form} onSubmit={handleLogin}>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email Address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter email address"
            className={styles.input}
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter password"
            className={styles.input}
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          disabled={!isActive}
          className={`${styles.btnLogin} ${
            isActive ? styles.active : ''
          }`}
        >
          Login
        </button>
      </form>
    </div>
  )
}