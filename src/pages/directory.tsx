import { users } from '@/data/users'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function DirectoryPage() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Directory</h1>
        <p className='mt-2 text-[var(--text-muted)]'>
          Browse and manage your team members.
        </p>
      </div>

      <div className='flex gap-4'>
        <Input placeholder='Search users...' className='max-w-sm' />
      </div>

      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {users.map((user) => (
          <Card key={user.id}>
            <CardContent className='pt-6'>
              <div className='flex flex-col items-center text-center'>
                <Avatar className='h-16 w-16'>
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className='mt-4 font-semibold'>{user.name}</h3>
                <p className='text-sm text-[var(--text-muted)]'>{user.role}</p>
                <p className='text-sm text-[var(--text-subtle)]'>
                  {user.email}
                </p>
                <div className='mt-4 flex gap-2'>
                  <Button variant='outline' size='sm'>
                    View
                  </Button>
                  <Button variant='ghost' size='sm'>
                    Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
