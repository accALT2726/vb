import { Navbar } from '../components/navbar'

export default function About() {
    return (
        <div className='min-h-screen flex flex-col items-center'>
            <Navbar page='About' />
            <div className='mt-10 w-[1150px] h-[500px] border border-black'>

            </div>
        </div>
    )
}

export const metadata = {
    title: 'site | About'
}
