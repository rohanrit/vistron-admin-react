import * as React from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

export function CalendarPage() {
  const [selected, setSelected] = React.useState<Date | undefined>(new Date())

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Calendar</h1>
        <p className='mt-2 text-[var(--text-muted)]'>
          Schedule and manage events.
        </p>
      </div>

      <div className='grid gap-6 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Select a Date</CardTitle>
          </CardHeader>
          <CardContent>
            <DayPicker
              mode='single'
              selected={selected}
              onSelect={setSelected}
              className='rounded-md border p-4'
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Events</CardTitle>
          </CardHeader>
          <CardContent>
            {selected && (
              <div className='space-y-4'>
                <div className='flex items-center gap-3 rounded-lg border border-[var(--border)] p-4'>
                  <div className='h-10 w-10 rounded-full bg-[var(--primary)]' />
                  <div>
                    <p className='font-medium'>Team Meeting</p>
                    <p className='text-sm text-[var(--text-muted)]'>
                      10:00 AM - 11:00 AM
                    </p>
                  </div>
                </div>
                <div className='flex items-center gap-3 rounded-lg border border-[var(--border)] p-4'>
                  <div className='h-10 w-10 rounded-full bg-[var(--secondary)]' />
                  <div>
                    <p className='font-medium'>Client Call</p>
                    <p className='text-sm text-[var(--text-muted)]'>
                      2:00 PM - 3:00 PM
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
