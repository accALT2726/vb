import { Navbar } from '../components/navbar'

export default function Contact() {
    return (
        <div className='min-h-screen flex flex-col items-center'>
            <Navbar page='Contact' />
            <div className='mt-10 h-[500px] w-[1150px] border border-black'>

            </div>
        </div>
    )
}

export const metadata = {
    title: 'site | Contact'
}
