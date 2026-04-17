import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function SignInPage() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-[var(--bg)] p-4'>
      <Card className='w-full max-w-md'>
        <CardHeader className='space-y-1 text-center'>
          <CardTitle className='text-2xl font-bold'>Sign In</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div className='space-y-2'>
            <label className='text-sm font-medium'>Email</label>
            <Input type='email' placeholder='your@email.com' />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium'>Password</label>
            <Input type='password' placeholder='••••••••' />
          </div>
        </CardContent>
        <CardFooter className='flex flex-col space-y-4'>
          <Button className='w-full'>Sign In</Button>
          <div className='flex w-full justify-between text-sm'>
            <a
              href='/forgot-password'
              className='text-[var(--text-muted)] hover:underline'
            >
              Forgot password?
            </a>
            <a
              href='/sign-up'
              className='text-[var(--text-muted)] hover:underline'
            >
              Sign up
            </a>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
