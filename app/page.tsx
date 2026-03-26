import Image from "next/image";
import { Navbar } from './components/navbar'
import { Gallery } from './components/gallery'

const GALLERY_IMAGES = ['/6.jpg', '8.jpg', '13.jpg', '15.jpg', '16.jpg']

export default function Home() {
  return (
    <div className='flex flex-col items-center'>
      <Navbar page='Home' />
      {/*<Gallery className='mt-10 rounded-[10px]' images={GALLERY_IMAGES} ><h1 className='absolute top-[50%] -translate-y-1/2 text-white font-bold text-[50px]'>ALLIANCE VOLLEYBALL</h1></Gallery>*/}
    </div>
  );
}

export const metadata = {
  title: 'site | Home',
  description: 'website'
}

