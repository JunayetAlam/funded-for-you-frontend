import ForexFeatureToggle from './ForexFeatureToggle';
import ComingSoonLogo from './ComingSoonLogo';
export default function ComingSoon() {
  return (
    <div className='bg-primary h-screen overflow-hidden'>

      <div className='pt-8 flex justify-center  bg-background h-[calc(100vh-260px)] md:h-[calc(100vh-420px)] relative'>
        <div className='relative z-20'>
          <ForexFeatureToggle />
        </div>
        <div className='fixed w-full h-full top-0 flex justify-center items-center flex-col gap-5 z-10 p-5'>
          <ComingSoonLogo />
          <div className='space-y-3.5 text-center'>
            <h1 className='text-4xl md:text-6xl lg:text-7xl font-bold'>Coming Soon</h1>
            <p className='text-sm font-normal text-gray-200'>Be ready for the best platform for comparing prop firms</p>
          </div>
        </div>
        <div className='w-[calc(100vw+100px)] h-80 md:h-150 absolute -bottom-40 md:-bottom-75 blur-xl bg-shadow-500 bg-background rounded-[50%] shadow-[0_80px_80px_rgba(0,0,0,0.8)]'>

        </div>
      </div>
    </div>
  );
}