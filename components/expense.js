import styles from '../styles/expense.module.css'
import { useState } from 'react'

export default function Expense(props) {
  const { expense, onProcess, onReview } = props

  // Local state for this component
  const [loading, setLoading] = useState(false)
  const [rejectReason, setRejectReason] = useState('')

  // Get the workflow status from the expense data
  const workflow = expense.workflow
  const status = workflow ? workflow.status : 'pending'

  // ---- Handle "Process" button click ----
  async function handleProcess() {
    setLoading(true)
    await onProcess(expense.id)
    setLoading(false)
  }

  // ---- Handle "Approve" button click ----
  async function handleApprove() {
    setLoading(true)
    await onReview(expense.id, 'approved')
    setLoading(false)
  }

  // ---- Handle "Reject" button click ----
  async function handleReject() {
    setLoading(true)
    const decision = rejectReason
      ? `rejected: ${rejectReason}`
      : 'rejected'
    await onReview(expense.id, decision)
    setLoading(false)
  }

  return (
    <div className={`${styles.expenseCard} ${styles[status]}`}>
      {/* ---- Expense Info (always shown) ---- */}
      <div className={styles.expenseHeader}>
        <span className={styles.expenseId}>{expense.id}</span>
        <span className={styles.employee}>{expense.employee}</span>
        <span className={styles.description}>{expense.description}</span>
        <span className={styles.amount}>${expense.amount.toFixed(2)}</span>
        <span className={styles.category}>{expense.category}</span>

        {/* Show "Process" button only if not yet processed */}
        {status === 'pending' && (
          <button
            className={styles.processBtn}
            onClick={handleProcess}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Process'}
          </button>
        )}
      </div>

      {/* ---- Review Panel (shown when workflow is paused) ---- */}
      {/* This is the human-in-the-loop UI! */}
      {status === 'waiting_for_review' && workflow.review_info && (
        <div className={styles.reviewPanel}>
          <h3 className={styles.reviewTitle}>Review Required</h3>
          <div className={styles.reviewInfo}>
            <p><strong>AI Recommendation:</strong> {workflow.review_info.ai_recommendation}</p>
            <p><strong>Policy Compliant:</strong> {workflow.review_info.policy_compliant ? 'Yes' : 'No'}</p>
          </div>
          <div className={styles.reviewActions}>
            <input
              className={styles.rejectReasonInput}
              type="text"
              placeholder="Rejection reason (optional)"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />
            <button
              className={styles.approveBtn}
              onClick={handleApprove}
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Approve'}
            </button>
            <button
              className={styles.rejectBtn}
              onClick={handleReject}
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Reject'}
            </button>
          </div>
        </div>
      )}

      {/* ---- Result (shown when workflow is completed) ---- */}
      {status === 'completed' && workflow.result && (
        <div className={`${styles.result} ${styles[workflow.result.decision]}`}>
          <span className={styles.decision}>
            {workflow.result.decision === 'approved' ? '\u2713' : '\u2717'}{' '}
            {workflow.result.decision.toUpperCase()}
          </span>
          <span className={styles.reason}>{workflow.result.decision_reason}</span>
        </div>
      )}
    </div>
  )
}
