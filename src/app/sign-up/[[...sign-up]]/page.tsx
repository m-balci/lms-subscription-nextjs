import { SignIn, SignUp } from '@clerk/nextjs';
import React from 'react'

const SignUpPage = async({ searchParams }: { searchParams: {redirect_url?: string}}) => {
     const params = await searchParams;
     const redirect_url = params.redirect_url || '/dashboard';
  return (
    <div className='flex min-h-screen items-center justify-center bg-linear-to-br from-gray-50 to-gray-100'>
      <SignUp
      appearance={{
elements: {
     formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-sm normal-case',
     card: 'shadow-xl'
}
      }}
      signInUrl='/sign-in'
      afterSignInUrl={redirect_url}
      redirectUrl={redirect_url}
      />
    </div>
  )
}

export default SignUpPage
