interface child {
    className?: string,
    page: string
}

export function Navbar({ className, page }: child) {
    return (
        <nav className={`${className} bg-white/30 border border-white/10 w-[80%] h-15 rounded-lg mt-5 flex items-center justify-center gap-8 relative`}>
            <a className='absolute left-0' href='./'><img src='/logo.png' className='w-[100px] h-[100px]' /></a>
            <a href='./' className={`px-10 py-3 rounded-[10px] text-white underline hover:decoration-[#006994] decoration-3 underline-offset-5 transition-all ease-in duration-150 ${page === 'Home' ? 'decoration-[#006994]' : 'decoration-transparent'}`}>Home</a>
            <a href='./about' className={`px-10 py-3 rounded-[10px] text-white underline hover:decoration-[#006994] decoration-3 underline-offset-5 transition-all ease-in duration-150 ${page === 'About' ? 'decoration-[#006994]' : 'decoration-transparent'}`}>About</a>
            <a href='./contact' className={`px-10 py-3 rounded-[10px] text-white underline hover:decoration-[#006994] decoration-3 underline-offset-5 transition-all ease-in duration-150 ${page === 'Contact' ? 'decoration-[#006994]' : 'decoration-transparent'}`}>Contact</a>
        </nav>

    )
}