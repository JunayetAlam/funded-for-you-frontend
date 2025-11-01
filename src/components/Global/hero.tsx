import BannerLogo from "./BannerLogo";

export default function Hero() {
    return (
        <div className='bg-primary h-screen overflow-hidden'>

            <div className='pt-8 flex justify-center  bg-background h-[calc(100vh-260px)] md:h-[calc(100vh-420px)] relative'>

                <div className='absolute w-full h-screen top-0 flex justify-center items-center flex-col gap-5 z-10  pt-30'>
                    <div className="flex justify-between items-center w-full container gap-10">
                        <h1 className="font-bold text-4xl lg:text-5xl xl:text-6xl max-w-[900px] leading-normal">
                            Find the Best Prop Firm For You, Get New & Exclusive Offers, Join the
                            Traders Who <span className="text-primary">Trust Our Platform</span>
                        </h1>

                        <div className="mx-auto">
                            <BannerLogo />
                        </div>
                    </div>


                </div>
                <div className='w-[calc(100vw+100px)] h-80 md:h-150 absolute -bottom-40 md:-bottom-75 blur-xl bg-shadow-500 bg-background rounded-[50%] shadow-[0_80px_80px_rgba(0,0,0,0.8)]'>

                </div>
            </div>
        </div>
    );
}