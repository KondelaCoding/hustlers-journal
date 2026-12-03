import ExpensesList from '@/components/ExpensesList'
import { Suspense } from 'react'

export default function Page() {
    return (
        <Suspense>
            <ExpensesList />
        </Suspense>
    )
}
