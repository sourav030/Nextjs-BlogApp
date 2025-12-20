"use client"
import React, { useContext, useState } from 'react'
import BlogItem from './BlogItem'
import { AppContext } from '@/Context/AppContext' // Context import karein

const BlogList = () => {

    const [menu, setmenu] = useState("All")
    
    // Global data ko Context se fetch kiya
    const { blogData } = useContext(AppContext);

    return (
        <div>
            {/* Category Buttons */}
            <div className='flex justify-center gap-6 my-10 '>
                <button onClick={() => setmenu('All')} className={menu == "All" ? 'bg-black text-white py-1 px-4 rounded-sm' : ""}>All</button>
                <button onClick={() => setmenu('Technology')} className={menu == "Technology" ? 'bg-black text-white py-1 px-4 rounded-sm' : ""}>Technology</button>
                <button onClick={() => setmenu('Startup')} className={menu == "Startup" ? 'bg-black text-white py-1 px-4 rounded-sm' : ""}>Startup</button>
                <button onClick={() => setmenu('Lifestyle')} className={menu == "Lifestyle" ? 'bg-black text-white py-1 px-4 rounded-sm' : ""}>Lifestyle</button>
            </div>

            {/* Blogs Display Area */}
            <div className='flex flex-wrap justify-around gap-1 gap-y-10 mb-16 xl:mx-24'>
                {
                    blogData && blogData.length > 0 ? (
                        blogData
                        .filter((item) => menu === "All" ? true : item.category === menu)
                        .map((item, index) => {
                            return (
                                <BlogItem 
                                    key={index} 
                                    id={item._id} // MongoDB use kar rahe hain toh '_id' check karein
                                    image={item.image} 
                                    title={item.title} 
                                    description={item.description} 
                                    category={item.category} 
                                />
                            )
                        })
                    ) : (
                        <p>Loading blogs...</p> // Jab tak data nahi aata
                    )
                }
            </div>
        </div>
    )
}

export default BlogList