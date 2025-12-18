import { assets } from '@/Asset/assets'
import Image from 'next/image'
import Link from 'next/link' // Import Link for navigation
import React from 'react'

const Sidebar = () => {
    return (
        <div className='flex flex-col bg-slate-100 border-r border-black'>
            {/* Logo Section */}
            <div className='px-2 sm:pl-14 py-3 border-b border-black'>
                <Image src={assets.logo} alt='Logo' width={120} />
            </div>

            {/* Navigation Links */}
            <div className='w-28 sm:w-80 h-[100vh] relative py-12'>
                <div className='w-[80%] sm:w-[80%] absolute right-0 flex flex-col gap-5'>
                    
                    {/* Add Blog Link */}
                    <Link href='/admin/addProduct' className='flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000000] hover:bg-slate-50 transition-all'>
                        <Image src={assets.add_icon} alt='' width={28} /> 
                        <p className='hidden sm:block'>Add blogs</p>
                    </Link>

                    {/* Blog List Link */}
                    <Link href='/admin/blogList' className='flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000000] hover:bg-slate-50 transition-all'>
                        <Image src={assets.blog_icon} alt='' width={28} /> 
                        <p className='hidden sm:block'>Blog list</p>
                    </Link>

                    {/* Subscriptions Link */}
                    <Link href='/admin/subscriptions' className='flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000000] hover:bg-slate-50 transition-all'>
                        <Image src={assets.email_icon} alt='' width={28} /> 
                        <p className='hidden sm:block'>Subscriptions</p>
                    </Link>

                </div>
            </div>
        </div>
    )
}

export default Sidebar