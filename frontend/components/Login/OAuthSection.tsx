import { OAuthButton } from '@/shared/OAuthButton/OAuthButton';

const OAuthSection = () => {
  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) return null;
  return (
        <div className='flex flex-col'>
                <p className='text-[rgba(255,255,255,0.8)] text-center mt-3 font-medium text-[15px]'>یا ورود با گوگل</p>
                <OAuthButton provider="Google" />
                {/* <OAuthButton provider="Facebook" /> */}
                {/* <OAuthButton provider="Apple" /> */}
            </div>
  )
}

export default OAuthSection