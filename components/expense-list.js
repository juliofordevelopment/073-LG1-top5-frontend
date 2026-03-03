import styles from '../styles/expense-list.module.css'
import { useState, useEffect, useRef } from 'react'
import Expense from './expense'

export default function ExpenseList() {
  // ---- State ----
  // "expenses" holds the list of all expenses from the backend.
  // Same idea as "todos" in the To Do frontend.
  const [expenses, setExpenses] = useState(null)
  const didFetchRef = useRef(false)

  // ---- Fetch expenses on page load ----
  // Same pattern as the To Do frontend: fetch data once when the component mounts.
  useEffect(() => {
    if (didFetchRef.current === false) {
      didFetchRef.current = true
      fetchExpenses()
    }
  }, [])

  async function fetchExpenses() {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/expenses')
    const json = await res.json()
    setExpenses(json)
  }

  // ---- Process an expense ----
  // This is NEW — the To Do frontend didn't have this.
  // It calls POST /expenses/{id}/process to start the LangGraph workflow.
  async function handleProcess(expenseId) {
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/expenses/${expenseId}/process`,
      { method: 'POST' }
    )
    const json = await res.json()

    // Update the expense in our local state with the result
    const copy = [...expenses]
    const idx = expenses.findIndex((exp) => exp.id === expenseId)
    copy[idx] = { ...copy[idx], workflow: json }
    setExpenses(copy)
  }

  // ---- Submit a review (approve or reject) ----
  // This is also NEW — unique to LangGraph's human-in-the-loop pattern.
  // It calls POST /expenses/{id}/review with the human's decision.
  async function handleReview(expenseId, decision) {
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/expenses/${expenseId}/review`,
      {
        method: 'POST',
        body: JSON.stringify({ decision: decision }),
        headers: { 'Content-Type': 'application/json' }
      }
    )
    const json = await res.json()

    // Update the expense in our local state
    const copy = [...expenses]
    const idx = expenses.findIndex((exp) => exp.id === expenseId)
    copy[idx] = { ...copy[idx], workflow: json }
    setExpenses(copy)
  }

  // ---- Render ----
  return (
    <div className={styles.container}>
      {!expenses && <div className={styles.loading}>Loading expenses...</div>}
      {expenses && expenses.map((expense) => (
        <Expense
          key={expense.id}
          expense={expense}
          onProcess={handleProcess}
          onReview={handleReview}
        />
      ))}
    </div>
  )
}
