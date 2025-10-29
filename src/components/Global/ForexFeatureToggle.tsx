import FFT_Buttons from './FFT_Buttons';
import TopGradient from './TopGradient';
export default function ForexFeatureToggle() {

    return (
        <div className='relative'>
            <TopGradient
                className='absolute top-0 left-0 w-full flex justify-center items-center'
            />
            <div className='p-px max-w-max rounded-full bg-linear-to-t from-primary1 to-primary2 relative'>
                <div className='bg-background rounded-full'>
                    <FFT_Buttons />
                </div>
            </div>
        </div>
    );
}