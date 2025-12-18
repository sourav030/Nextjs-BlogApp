'use client'

import { assets, blog_data } from '@/Asset/assets'
import Footer from '@/Components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState, use } from 'react'

const Page = ({ params }) => {
  // Unwrap params using React.use() (Next.js 15 / React 19 pattern)
  const { id } = use(params)

  const [data, setData] = useState(null)

  const fetchBlogData = () => {
    // Cleaner way to find data compared to a for-loop
    const val = blog_data.find(item => item.id === Number(id));
    if (val) {
      setData(val);
    }
  }

  useEffect(() => {
    fetchBlogData();
  }, [id]) // Add id to dependency array

  // Return null or a Loading Spinner if data isn't ready
  if (!data) return <div className="text-center py-10">Loading...</div>;

  return (
    <>
      <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
        <div className='flex justify-between items-center'>
          <Link href='/'>
          <Image src={assets.logo} width={180} alt='' className='w-[130px] sm:w-auto' />
          </Link>
          <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000]'>
            Get started
            <Image src={assets.arrow} alt='' />
          </button>
        </div>

        <div className='text-center my-24'>
          <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>
            {data.title}
          </h1>
          <Image
            className='mx-auto mt-6 border border-white rounded-full'
            src={data.author_img}
            alt=''
            width={60}
            height={60}
          />
          <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>
            {data.author}
          </p>
        </div>
      </div>

      {/* Fixed the 'md:mx-auto' typo below */}
      <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
        <Image
          className='border-4 border-white'
          src={data.image}
          width={1280}
          height={720}
          alt=''
        />

        <h1 className='my-8 text-[26px] font-semibold'>Introduction:</h1>
        <p>{data.description}</p>
        <h3 className='my-5 text-[18px] font-semibold'>Step 1: Self-Reflection and Goal Setting</h3>
        <p className='my-3'>First, take a moment to understand what you truly want. Self-reflection helps in identifying your strengths and weaknesses. Without a clear goal, it is difficult to measure progress.</p>

        <h3 className='my-5 text-[18px] font-semibold'>Step 2: Planning and Strategy</h3>
        <p className='my-3'>Once the goal is set, you need a roadmap. Break your main goal into smaller, manageable tasks. A good strategy saves time and reduces effort in the long run.</p>

        <h3 className='my-5 text-[18px] font-semibold'>Step 3: Execution and Consistency</h3>
        <p className='my-3'>Planning is nothing without action. Start working on your tasks daily. Consistency is the key to success; even small steps taken every day add up to big results.</p>

        <h3 className='my-5 text-[18px] font-semibold'>Conclusion</h3>
        <p className='my-3'>In the end, reviewing your journey is essential. Celebrate your small wins and learn from your mistakes to do better next time.</p>

        <div className='my-24 '>
          <p className='text-black font-semibold my-4'>Share This article on Social media</p>
          <div className='flex'>
            <Image src={assets.facebook_icon} width={50} alt='' />
            <Image src={assets.twitter_icon} width={50} alt='' />
            <Image src={assets.googleplus_icon} width={50} alt='' />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Page