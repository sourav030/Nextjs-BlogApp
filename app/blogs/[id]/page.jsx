'use client'

import { assets } from '@/Asset/assets'
import Footer from '@/Components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState, use, useContext } from 'react'
import { AppContext } from '@/Context/AppContext' 
import { Outfit } from 'next/font/google'

const outfit = Outfit({ subsets: ['latin'], weight: ["400", "500", "600", "700"] })

const Page = ({ params }) => {
 
  const { id } = use(params)
  const [data, setData] = useState(null)
  const { blogData } = useContext(AppContext);

  useEffect(() => {
    if (blogData && blogData.length > 0) {
      const val = blogData.find(item => String(item._id || item.id) === String(id));
      if (val) {
        setData(val);
      }
    }
  }, [id, blogData]) 

  if (!data || !data.image) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className={outfit.className}>
      <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
        <div className='flex justify-between items-center'>
          <Link href='/'>
            <Image src={assets.logo} width={180} alt='Logo' className='w-[130px] sm:w-auto' />
          </Link>
          <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000] active:bg-gray-100'>
            Get started <Image src={assets.arrow} alt='arrow' />
          </button>
        </div>

        <div className='text-center my-24'>
          <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto leading-tight'>
            {data.title}
          </h1>
          
          {data.author_img && (
            <Image
              className='mx-auto mt-6 border border-white rounded-full object-cover'
              src={data.author_img}
              alt={data.author}
              width={60}
              height={60}
            />
          )}
          <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>
        </div>
      </div>

      <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
        <Image
          className='border-4 border-white object-cover w-full'
          src={data.image}
          width={1280}
          height={720}
          alt='Blog banner'
          priority 
        />

        <div className='blog-content'>
            <h1 className='my-8 text-[26px] font-semibold'>Introduction:</h1>
            <div 
              className='prose prose-lg max-w-none text-gray-800 leading-relaxed' 
              dangerouslySetInnerHTML={{ __html: data.description }} 
            />
        </div>

        <div className='mt-10'>
            <h3 className='my-5 text-[18px] font-semibold'>Step 1: Self-Reflection and Goal Setting</h3>
            <p className='my-3'>First, take a moment to understand what you truly want. Self-reflection helps in identifying your strengths and weaknesses.</p>

            <h3 className='my-5 text-[18px] font-semibold'>Step 2: Planning and Strategy</h3>
            <p className='my-3'>Once the goal is set, you need a roadmap. Break your main goal into smaller, manageable tasks.</p>

            <h3 className='my-5 text-[18px] font-semibold'>Conclusion</h3>
            <p className='my-3'>In the end, reviewing your journey is essential. Celebrate your small wins and learn from your mistakes.</p>
        </div>

        <div className='my-24'>
          <p className='text-black font-semibold my-4'>Share This article on Social media</p>
          <div className='flex gap-3'>
            <Image src={assets.facebook_icon} width={50} alt='facebook' className='cursor-pointer hover:opacity-80 transition-opacity' />
            <Image src={assets.twitter_icon} width={50} alt='twitter' className='cursor-pointer hover:opacity-80 transition-opacity' />
            <Image src={assets.googleplus_icon} width={50} alt='google plus' className='cursor-pointer hover:opacity-80 transition-opacity' />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Page