import { transactions } from '@/data/users'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card'

export function InvoicePage() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Invoice</h1>
        <p className='mt-2 text-[var(--text-muted)]'>
          View and manage invoices.
        </p>
      </div>

      <div className='grid gap-4'>
        {transactions.map((tx) => (
          <Card key={tx.id}>
            <CardHeader>
              <CardTitle>Invoice #{tx.id}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='font-medium'>{tx.customer}</p>
                  <p className='text-sm text-[var(--text-muted)]'>{tx.date}</p>
                </div>
                <span className='text-xl font-bold'>${tx.amount}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant='outline'>Download</Button>
              <Button variant='ghost'>Send</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
