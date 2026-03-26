import { Navbar } from '../components/navbar'

async function handleSubmit() {
    'use server'


}

export default function Admin() {

    return (
        <div className='min-h-screen flex flex-col items-center justify-center'>
            <Navbar className='absolute top-0' />
            <form action={handleSubmit} className='rounded-[20px] border border-black h-80 w-60 flex flex-col justify-center items-center gap-10'>
                <input className='focus:outline-black rounded-[5px] placeholder-black border border-black text-[13px] h-8 w-[200px]' placeholder=' username'></input>
                <input className='focus:outline-black rounded-[5px] placeholder-black border border-black h-8 text-[13px] w-[200px]' placeholder=' password'></input>
                <button className='w-[200px] border border-black text-black rounded-[5px] h-10'>Sign In</button>
            </form>
        </div>
    )
}