import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { Suspense } from 'react'

export default async function ExpensesList() {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { data: expenses } = await supabase.from('expenses').select()
    console.log(expenses)

    return (
        <ul>
            List
            <Suspense fallback={'xd'}>
                {expenses?.map((expense) => (
                    <li key={expense.id}>{expense.title}</li>
                ))}
            </Suspense>
        </ul>
    )
}
