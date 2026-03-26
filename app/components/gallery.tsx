'use client'
import { ReactNode, useState } from 'react'
import { IconArrowLeftDashed, IconArrowRightDashed } from '@tabler/icons-react'

interface child {
    images: string[],
    className: string,
    children?: ReactNode
}

export function Gallery({ images, className, children }: child) {
    const [curImage, setCurImage] = useState(0)
    return (
        <div className={`${className} w-[1170px] border border-white h-[500px] overflow-hidden relative transition-all ease-in duration-100 flex justify-center`}>
            <button onClick={() => { setCurImage(curImage !== 0 ? curImage - 1 : images.length - 1) }} className='absolute top-[50%] left-0 -translate-y rounded-[7px] w-10 h-10 bg-white/50 flex justify-center items-center left-3 transition-all ease-in duration-150 hover:bg-white'><IconArrowLeftDashed /></button>
            {<img src={images[curImage]} className=' w-full h-full object-cover' />}
            <button onClick={() => { setCurImage(curImage !== images.length - 1 ? curImage + 1 : 0) }} className='absolute top-[50%] -translate-y rounded-[7px] right-3 w-10 h-10 bg-white/50 flex justify-center items-center transition-all ease-in duration-150 hover:bg-white'><IconArrowRightDashed /></button>
            <div className='absolute top-[90%] flex gap-2'>
                {images.map((_, i) => (
                    <div className={`transition-all ease-in duration-500 h-2 w-4 rounded-[20%] ${i === curImage ? 'bg-white' : 'bg-white/50'}`} />
                ))}
            </div>
            <div>

            </div>
            {children}

        </div>
    )
}