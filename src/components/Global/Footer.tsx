import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Send, Twitter, Linkedin } from 'lucide-react';
import logo from '@/assets/logo.png'
import Container from './Container';
import Subtitle from './Subtitle';
import NavbarLogo from './Navbar/NavbarLogo';
import { PiTiktokLogo } from "react-icons/pi";
import { FaXTwitter } from 'react-icons/fa6';
import { SlSocialFacebook } from "react-icons/sl";
import { FiYoutube } from "react-icons/fi";
import { LiaTelegramPlane } from "react-icons/lia";
import { AiOutlineDiscord } from "react-icons/ai";
// Footer link sections
const footerLinks = [
  {
    title: 'prop firms',
    links: ['All Prop Firms', 'Compare Challenges', 'Best Sellers'],

  },
  {
    title: 'Offers',
    links: ['Exclusive Offers', 'All Current Offers', 'Terms & Conditions'],
    subItems: {
      title: 'Resources',
      links: ['High Impact News'],
    }
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers'],
  },
  {
    title: 'Get Help',
    links: ['Contact Us', 'How it Works'],
  },
];

const Footer = () => {
  return (
    <div className='bg-foreground rounded-t-4xl'>
      <div className='px-2 relative bg-background/95'>
        <div className='bg-primary/60 absolute w-50 aspect-square rounded-full right-5 bottom-5 blur-3xl'>

        </div>
        <div className='flex justify-center w-full h-full absolute top-0 left-0 flex-col gap-20'>
          <div className='bg-primary/60  w-[60vw] h-20 rounded-full right-5 bottom-5 blur-[80px] ml-auto mr-20'>

          </div>
          <div className='bg-primary/60  w-[60vw] h-20 rounded-full  blur-[80px]'>

          </div>
        </div>
        <Container className=' text-white relative overflow-hidden pb-10 lg:pb-0'>
          <div className='text-lg font-normal py-16 relative z-10'>
            <div className='grid grid-cols-1 lg:grid-cols-5 gap-10'>
              <div className='lg:col-span-2 max-w-[440px] space-y-4'>
                <NavbarLogo isScrolled={false} />
                <Subtitle className='text-white'>A Prop Firm provides traders with company-funded accounts to trade the financial markets using their skills. Traders keep a portion of the profits they generate while the firm covers the losses.</Subtitle>
              </div>

              {/* Footer Links */}
              <div className='lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-10'>
                {footerLinks.map((section, index) => (
                  <div key={index} className='flex flex-col space-y-4'>
                    <h1 className='text-base md:text-lg lg:text-xl font-bold uppercase'>{section.title}</h1>
                    {section.links.map((link, i) => (
                      <Link href='/' key={i}>
                        <Subtitle className='text-white/80'>{link}</Subtitle>
                      </Link>
                    ))}

                    {/* Add Follow Us section for Contact Info */}
                    {section.title === 'Get Help' && (
                      <div className="mt-4">
                        <Subtitle className="font-bold mb-2 text-white">Social Links</Subtitle>


                        {/* Social Media Icons */}
                        <div className="flex gap-1.5  flex-wrap">
                          <Link href="#" >
                            <Instagram size={20} />
                          </Link>
                          <Link href="#" >
                            <PiTiktokLogo size={20} />
                          </Link>
                          <Link href="#" >
                            <FaXTwitter size={20} />
                          </Link>
                          <Link href="#" >
                            <SlSocialFacebook  size={20} />
                          </Link>
                          <Link href="#" >
                            <FiYoutube  size={20} />
                          </Link>
                          <Link href="#" >
                            <LiaTelegramPlane  size={20} />
                          </Link>
                          <Link href="#" >
                            <AiOutlineDiscord  size={20} />
                          </Link>
                        </div>
                      </div>
                    )}
                    {
                      section?.subItems && <div className='flex flex-col space-y-4'>
                        <h1 className='text-base md:text-lg lg:text-xl font-bold uppercase'>{section.subItems.title}</h1>
                        {section.subItems.links.map((link, i) => (
                          <Link href='/' key={i}>
                            <Subtitle className='text-white/80'>{link}</Subtitle>
                          </Link>
                        ))}

                      
                      </div>
                    }
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className='border-t border-[#707070]'>
            <p className='text-white/80 text-sm text-center py-8'>2025 All Rights Reserved by Prop Firm</p>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Footer;