import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function SettingsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Settings</h1>
        <p className='mt-2 text-[var(--text-muted)]'>
          Manage your account settings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div className='grid gap-2'>
            <label className='text-sm font-medium'>Name</label>
            <Input placeholder='Your name' />
          </div>
          <div className='grid gap-2'>
            <label className='text-sm font-medium'>Email</label>
            <Input placeholder='your@email.com' type='email' />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='font-medium'>Email Notifications</p>
              <p className='text-sm text-[var(--text-muted)]'>
                Receive email updates
              </p>
            </div>
            <Button variant='outline'>Toggle</Button>
          </div>
          <div className='flex items-center justify-between'>
            <div>
              <p className='font-medium'>Two-Factor Auth</p>
              <p className='text-sm text-[var(--text-muted)]'>
                Add extra security
              </p>
            </div>
            <Button variant='outline'>Enable</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
