import styles from '../styles/layout.module.css'

export default function Layout(props) {
  return (
    <div className={styles.layout}>
      <h1 className={styles.title}>Expense Approval System</h1>
      <p className={styles.subtitle}>AI-powered with human-in-the-loop review</p>
      {props.children}
    </div>
  )
}
