import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Register.module.css'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/account', { state: { name: form.fullName, email: form.email } })
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        Create your<br />PopX account
      </h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="fullName">Full Name<span className={styles.required}>*</span></label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Marry Doe"
            className={styles.input}
            value={form.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="phone">Phone number<span className={styles.required}>*</span></label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Marry Doe"
            className={styles.input}
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">Email address<span className={styles.required}>*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Marry Doe"
            className={styles.input}
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="password">Password<span className={styles.required}> *</span></label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Marry Doe"
            className={styles.input}
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="company">Company name</label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Marry Doe"
            className={styles.input}
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className={styles.radioGroup}>
          <p className={styles.radioLabel}>Are you an Agency?<span className={styles.required}>*</span></p>
          <div className={styles.radioOptions}>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={form.isAgency === 'yes'}
                onChange={handleChange}
              />
              <span>Yes</span>
            </label>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={form.isAgency === 'no'}
                onChange={handleChange}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        <button type="submit" className={styles.btnSubmit}>
          Create Account
        </button>
      </form>
    </div>
  )
}
