import { getTranslations } from "next-intl/server";
import BannerLogo from "./BannerLogo";
import Container from "./Container";

export default async function Hero() {
    const t = await getTranslations('HomePage');
    return (
        <div id="top" className='bg-primary h-screen overflow-hidden rounded-b-[50px]'>

            <div className='pt-8 flex justify-center  bg-background h-[calc(100vh-260px)] md:h-[calc(100vh-420px)] relative'>

                <div className='absolute w-full h-screen top-0 flex justify-center items-center flex-col gap-5 z-10  pt-30'>
                    <Container className="flex flex-col-reverse lg:flex-row justify-between items-center w-full gap-5 gap-x-10">
                        <h1 className="font-bold text-3xl lg:text-4xl xl:text-5xl max-w-[900px] lg:leading-normal text-center lg:text-start uppercase">
                            {/* Find the Best funnded for you For You, Get New & Exclusive Offers, Join the
                            Traders Who */}
                            {t('heroTitle.title1')}
                            <span className="text-primary"> {t('heroTitle.title2')}</span>
                        </h1>

                        <div className="mx-auto">
                            <BannerLogo />
                        </div>
                    </Container>


                </div>
                <div className='w-[calc(100vw+100px)] h-80 md:h-150 absolute -bottom-40 md:-bottom-75 blur-xl bg-shadow-500 bg-background rounded-[50%] shadow-[0_80px_80px_rgba(0,0,0,0.8)]'>

                </div>
            </div>
        </div>
    );
}