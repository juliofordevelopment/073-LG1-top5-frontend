module.exports = [
"[project]/styles/layout.module.css [ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "layout": "layout-module__tIeA0q__layout",
  "subtitle": "layout-module__tIeA0q__subtitle",
  "title": "layout-module__tIeA0q__title",
});
}),
"[project]/components/layout.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Layout
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/styles/layout.module.css [ssr] (css module)");
;
;
function Layout(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].layout,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].title,
                children: "Expense Approval System"
            }, void 0, false, {
                fileName: "[project]/components/layout.js",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].subtitle,
                children: "AI-powered with human-in-the-loop review"
            }, void 0, false, {
                fileName: "[project]/components/layout.js",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            props.children
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout.js",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),
"[project]/styles/expense-list.module.css [ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "container": "expense-list-module__gVdJ3q__container",
  "loading": "expense-list-module__gVdJ3q__loading",
});
}),
"[project]/styles/expense.module.css [ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "amount": "expense-module__zAI6QG__amount",
  "approveBtn": "expense-module__zAI6QG__approveBtn",
  "approved": "expense-module__zAI6QG__approved",
  "category": "expense-module__zAI6QG__category",
  "completed": "expense-module__zAI6QG__completed",
  "decision": "expense-module__zAI6QG__decision",
  "description": "expense-module__zAI6QG__description",
  "employee": "expense-module__zAI6QG__employee",
  "expenseCard": "expense-module__zAI6QG__expenseCard",
  "expenseHeader": "expense-module__zAI6QG__expenseHeader",
  "expenseId": "expense-module__zAI6QG__expenseId",
  "processBtn": "expense-module__zAI6QG__processBtn",
  "reason": "expense-module__zAI6QG__reason",
  "rejectBtn": "expense-module__zAI6QG__rejectBtn",
  "rejectReasonInput": "expense-module__zAI6QG__rejectReasonInput",
  "rejected": "expense-module__zAI6QG__rejected",
  "result": "expense-module__zAI6QG__result",
  "reviewActions": "expense-module__zAI6QG__reviewActions",
  "reviewInfo": "expense-module__zAI6QG__reviewInfo",
  "reviewPanel": "expense-module__zAI6QG__reviewPanel",
  "reviewTitle": "expense-module__zAI6QG__reviewTitle",
  "waiting_for_review": "expense-module__zAI6QG__waiting_for_review",
});
}),
"[project]/components/expense.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Expense
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/styles/expense.module.css [ssr] (css module)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
;
;
function Expense(props) {
    const { expense, onProcess, onReview } = props;
    // Local state for this component
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [rejectReason, setRejectReason] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('');
    // Get the workflow status from the expense data
    const workflow = expense.workflow;
    const status = workflow ? workflow.status : 'pending';
    // ---- Handle "Process" button click ----
    async function handleProcess() {
        setLoading(true);
        await onProcess(expense.id);
        setLoading(false);
    }
    // ---- Handle "Approve" button click ----
    async function handleApprove() {
        setLoading(true);
        await onReview(expense.id, 'approved');
        setLoading(false);
    }
    // ---- Handle "Reject" button click ----
    async function handleReject() {
        setLoading(true);
        const decision = rejectReason ? `rejected: ${rejectReason}` : 'rejected';
        await onReview(expense.id, decision);
        setLoading(false);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].expenseCard} ${__TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"][status]}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].expenseHeader,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].expenseId,
                        children: expense.id
                    }, void 0, false, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].employee,
                        children: expense.employee
                    }, void 0, false, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].description,
                        children: expense.description
                    }, void 0, false, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].amount,
                        children: [
                            "$",
                            expense.amount.toFixed(2)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].category,
                        children: expense.category
                    }, void 0, false, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    status === 'pending' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].processBtn,
                        onClick: handleProcess,
                        disabled: loading,
                        children: loading ? 'Processing...' : 'Process'
                    }, void 0, false, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/expense.js",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            status === 'waiting_for_review' && workflow.review_info && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].reviewPanel,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].reviewTitle,
                        children: "Review Required"
                    }, void 0, false, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 65,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].reviewInfo,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                        children: "AI Recommendation:"
                                    }, void 0, false, {
                                        fileName: "[project]/components/expense.js",
                                        lineNumber: 67,
                                        columnNumber: 16
                                    }, this),
                                    " ",
                                    workflow.review_info.ai_recommendation
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/expense.js",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                        children: "Policy Compliant:"
                                    }, void 0, false, {
                                        fileName: "[project]/components/expense.js",
                                        lineNumber: 68,
                                        columnNumber: 16
                                    }, this),
                                    " ",
                                    workflow.review_info.policy_compliant ? 'Yes' : 'No'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/expense.js",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 66,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].reviewActions,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].rejectReasonInput,
                                type: "text",
                                placeholder: "Rejection reason (optional)",
                                value: rejectReason,
                                onChange: (e)=>setRejectReason(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/components/expense.js",
                                lineNumber: 71,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].approveBtn,
                                onClick: handleApprove,
                                disabled: loading,
                                children: loading ? 'Submitting...' : 'Approve'
                            }, void 0, false, {
                                fileName: "[project]/components/expense.js",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].rejectBtn,
                                onClick: handleReject,
                                disabled: loading,
                                children: loading ? 'Submitting...' : 'Reject'
                            }, void 0, false, {
                                fileName: "[project]/components/expense.js",
                                lineNumber: 85,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/expense.js",
                lineNumber: 64,
                columnNumber: 9
            }, this),
            status === 'completed' && workflow.result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].result} ${__TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"][workflow.result.decision]}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].decision,
                        children: [
                            workflow.result.decision === 'approved' ? '\u2713' : '\u2717',
                            ' ',
                            workflow.result.decision.toUpperCase()
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].reason,
                        children: workflow.result.decision_reason
                    }, void 0, false, {
                        fileName: "[project]/components/expense.js",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/expense.js",
                lineNumber: 98,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/expense.js",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/expense-list.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ExpenseList
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/styles/expense-list.module.css [ssr] (css module)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$expense$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/expense.js [ssr] (ecmascript)");
;
;
;
;
function ExpenseList() {
    // ---- State ----
    // "expenses" holds the list of all expenses from the backend.
    // Same idea as "todos" in the To Do frontend.
    const [expenses, setExpenses] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const didFetchRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    // ---- Fetch expenses on page load ----
    // Same pattern as the To Do frontend: fetch data once when the component mounts.
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (didFetchRef.current === false) {
            didFetchRef.current = true;
            fetchExpenses();
        }
    }, []);
    async function fetchExpenses() {
        const res = await fetch(("TURBOPACK compile-time value", "http://localhost:8000") + '/expenses');
        const json = await res.json();
        setExpenses(json);
    }
    // ---- Process an expense ----
    // This is NEW — the To Do frontend didn't have this.
    // It calls POST /expenses/{id}/process to start the LangGraph workflow.
    async function handleProcess(expenseId) {
        const res = await fetch(("TURBOPACK compile-time value", "http://localhost:8000") + `/expenses/${expenseId}/process`, {
            method: 'POST'
        });
        const json = await res.json();
        // Update the expense in our local state with the result
        const copy = [
            ...expenses
        ];
        const idx = expenses.findIndex((exp)=>exp.id === expenseId);
        copy[idx] = {
            ...copy[idx],
            workflow: json
        };
        setExpenses(copy);
    }
    // ---- Submit a review (approve or reject) ----
    // This is also NEW — unique to LangGraph's human-in-the-loop pattern.
    // It calls POST /expenses/{id}/review with the human's decision.
    async function handleReview(expenseId, decision) {
        const res = await fetch(("TURBOPACK compile-time value", "http://localhost:8000") + `/expenses/${expenseId}/review`, {
            method: 'POST',
            body: JSON.stringify({
                decision: decision
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const json = await res.json();
        // Update the expense in our local state
        const copy = [
            ...expenses
        ];
        const idx = expenses.findIndex((exp)=>exp.id === expenseId);
        copy[idx] = {
            ...copy[idx],
            workflow: json
        };
        setExpenses(copy);
    }
    // ---- Render ----
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].container,
        children: [
            !expenses && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$expense$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].loading,
                children: "Loading expenses..."
            }, void 0, false, {
                fileName: "[project]/components/expense-list.js",
                lineNumber: 68,
                columnNumber: 21
            }, this),
            expenses && expenses.map((expense)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$expense$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                    expense: expense,
                    onProcess: handleProcess,
                    onReview: handleReview
                }, expense.id, false, {
                    fileName: "[project]/components/expense-list.js",
                    lineNumber: 70,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/expense-list.js",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
}),
"[project]/pages/index.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$expense$2d$list$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/expense-list.js [ssr] (ecmascript)");
;
;
;
;
function Home() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("title", {
                        children: "Expense Approval System"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: "LangGraph Expense Approval"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 10,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("link", {
                        rel: "icon",
                        href: "/favicon.ico"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 11,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/index.js",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$expense$2d$list$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 14,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/pages/index.js",
                lineNumber: 13,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/index.js",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__8748a3e2._.js.map