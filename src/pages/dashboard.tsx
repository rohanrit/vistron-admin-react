import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from 'recharts'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const chartData = [
  { month: 'Jan', revenue: 18600, expenses: 12000 },
  { month: 'Feb', revenue: 28500, expenses: 19000 },
  { month: 'Mar', revenue: 32700, expenses: 21000 },
  { month: 'Apr', revenue: 36700, expenses: 24000 },
  { month: 'May', revenue: 40500, expenses: 28000 },
  { month: 'Jun', revenue: 45200, expenses: 32000 },
]

const salesData = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
]

export function DashboardPage() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Dashboard</h1>
        <p className='mt-2 text-[var(--text-muted)]'>
          Monitor your business metrics and performance.
        </p>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium'>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>$45,231.89</div>
            <p className='text-xs text-[var(--text-muted)]'>
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium'>Subscriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>+2350</div>
            <p className='text-xs text-[var(--text-muted)]'>
              +180.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium'>Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>+12,234</div>
            <p className='text-xs text-[var(--text-muted)]'>
              +19% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium'>Active Now</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>+573</div>
            <p className='text-xs text-[var(--text-muted)]'>
              +201 since last hour
            </p>
          </CardContent>
        </Card>
      </div>

      <div className='grid gap-4 md:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Revenue Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width='100%' height={300}>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray='3 3' />
                <XAxis dataKey='month' />
                <YAxis />
                <Tooltip />
                <Area
                  type='monotone'
                  dataKey='revenue'
                  stroke='var(--primary)'
                  fill='var(--primary)'
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Sales by Day</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width='100%' height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray='3 3' />
                <XAxis dataKey='name' />
                <YAxis />
                <Tooltip />
                <Bar dataKey='sales' fill='var(--primary)' />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {[
              {
                id: '1',
                customer: 'Acme Corp',
                amount: '$1,250.00',
                status: 'completed',
              },
              {
                id: '2',
                customer: 'TechStart Inc',
                amount: '$3,450.00',
                status: 'pending',
              },
              {
                id: '3',
                customer: 'Global Ltd',
                amount: '$890.00',
                status: 'completed',
              },
              {
                id: '4',
                customer: 'StartupXYZ',
                amount: '$2,100.00',
                status: 'processing',
              },
            ].map((tx) => (
              <div
                key={tx.id}
                className='flex items-center justify-between border-b border-[var(--border)] pb-4 last:border-0'
              >
                <div>
                  <p className='font-medium'>{tx.customer}</p>
                  <p className='text-sm text-[var(--text-muted)]'>
                    {tx.amount}
                  </p>
                </div>
                <Badge
                  variant={
                    tx.status === 'completed'
                      ? 'success'
                      : tx.status === 'pending'
                        ? 'warning'
                        : 'secondary'
                  }
                >
                  {tx.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
