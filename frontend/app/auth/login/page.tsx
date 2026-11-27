'use client'


import LoginHeader from '@/components/Login/LoginHeader';
import LoginFooter from '@/components/Login/LoginFooter';
import LoginForm from '@/components/Login/LoginForm';

const Login = () => {


  return (
    <section className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-16">
      <LoginHeader />
      <LoginForm />
      <LoginFooter />
    </section>
    
  )
}

export default Login