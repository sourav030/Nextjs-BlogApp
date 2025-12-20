import React from 'react'
import Image from 'next/image'
import { assets } from '@/Asset/assets'
import Link from 'next/link'

const BlogItem = ({ title, description, category, image, id }) => {
  return (
   
    <div className='max-w-[330px] sm:max-w-[300px] min-h-[480px] flex flex-col bg-white border border-black hover:shadow-[-7px_7px_0px_#000000] transition-all duration-300'>
      
      <Link href={`/blogs/${id}`}>
        <div className="relative w-full h-[200px]"> 
          <Image
            src={image}
            alt={title}
            fill 
            className='border-b border-black object-cover'
          />
        </div>
      </Link>

      <div className="flex-grow flex flex-col p-5"> 
        <p className='mb-3 px-1 inline-block bg-black text-white text-xs w-fit'>{category}</p>
        
       
        <h5 className='mb-2 text-lg font-medium tracking-tight text-gray-900 line-clamp-2 h-[56px]'>
          {title}
        </h5>
        
       
        <p 
          className='mb-3 text-sm tracking-tight text-gray-700 line-clamp-3 h-[60px]'
          dangerouslySetInnerHTML={{ __html: description.slice(0, 120) }}
        ></p>
        
      
        <Link href={`/blogs/${id}`} className='mt-auto inline-flex items-center py-2 font-semibold text-center'>
          Read more <Image src={assets.arrow} alt='' width={12} className='ml-2' />
        </Link>
      </div>
    </div>
  )
}

export default BlogItem