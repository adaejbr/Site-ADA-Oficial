import Header from '../components/Header.tsx';
import DescricaoAda from '../sections/AdaDescription.tsx';
import HeroSection from "../sections/HeroSection.tsx";
import MVVCard from "../components/home/MVVCard/MVVCard.tsx";
import MVVCardMobile from "../components/home/MVVCard/mobile/MVVCardMobile.tsx";
import InfoCardSection from '../sections/InfoCardSection.tsx';
import AboutSection from '../sections/AboutSection.tsx';


function Home(){
    return(
        <div className='relative'>
            <Header />
            <HeroSection />
            
            <div className='absolute left-0 right-0 z-20 flex justify-center -translate-y-1/2 mx-4'>
                <MVVCardMobile />
                <MVVCard />
            </div>

            <DescricaoAda/>
            <InfoCardSection />
            <AboutSection />
        </div>
    )
}

export default Home;