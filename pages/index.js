import Head from 'next/head'
import Layout from '../components/layout';
import ExpenseList from '../components/expense-list';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Expense Approval System</title>
        <meta name="description" content="LangGraph Expense Approval" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <ExpenseList />
      </Layout>
    </div>
  )
}
