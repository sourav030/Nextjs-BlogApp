import React from 'react'
import Image from 'next/image'
import { assets } from '@/Asset/assets'
import Link from 'next/link' 

const Header = () => {
    return (
        <div className='py-5 px-5 md:px-12 lg:px-28'>
            <div className='flex justify-between items-center'>
                <Image
                    src={assets.logo}
                    width={180}
                    alt='logo'
                    className='w-[130px] sm:w-auto'
                />

             
                <div className='flex gap-4'>
                   
                    <Link href='/admin/addProduct'> 
                        <button className='hidden sm:flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000] active:bg-gray-100 transition-all'>
                            Admin Panel
                        </button>
                    </Link>

                   
                    <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000]'>
                        Get Started <Image src={assets.arrow} alt='' />
                    </button>
                </div>
            </div>

            <div className='text-center my-8'>
                <h1 className='text-3xl sm:text-5xl font-medium'>Latest Blogs</h1>

                <p className='mt-10 max-w-[740px] mx-auto text-xs sm:text-base'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                </p>

                <form className='flex max-w-[500px] scale-75 sm:scale-100 mx-auto mt-10 border border-black shadow-[-7px_7px_0px_#000000]'>
                    <input
                        type='email'
                        placeholder='Enter your email'
                        className='pl-4 outline-none flex-1'
                    />
                    <button type='submit' className=' border-l border-black py-4 px-4 sm:px-8 active:bg-gray-600 active:text-white'>
                        Subscribe
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Header