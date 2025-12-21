'use client'
import React, { useEffect, useContext } from 'react'
import { AppContext } from '@/Context/AppContext';
import Image from 'next/image';
import axios from 'axios';

const AdminPage = () => {
  const { blogData, fetchBlogs, setBlogData } = useContext(AppContext);

  useEffect(() => {
    fetchBlogs();
  }, [blogData]);

 const deleteBlogHandler = async (id) => {
  try {
   
    const res = await axios.delete('/api/blog', {
      data: { id: id } 
    });

    
    setBlogData((prev) => prev.filter((item) => item._id !== id));

    console.log("Deleted successfully:", res.data.msg);
  } catch (err) {
    console.log("Delete error:", err);
  }
}

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Admin Panel - All Blogs</h1>

      <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left text-gray-500">
        
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3">Blog Image</th>
              <th className="px-6 py-3">Blog Title</th>
              <th className="px-6 py-3">Author</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {blogData && blogData.length > 0 ? (
              blogData.map((item, idx) => (
                <tr key={item._id || idx} className="bg-white border-b hover:bg-gray-50 transition-colors">
                  
                
                  <td className="px-6 py-4">
                    <div className="relative h-12 w-12 sm:h-16 sm:w-24 overflow-hidden rounded">
                      <Image 
                        src={item.image} 
                        alt="blog" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                  </td>

                
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {item.title || "No Title"}
                  </td>

                 
                  <td className="px-6 py-4">
                    {item.author}
                  </td>

                 
                  <td className="px-6 py-4">
                    {new Date(item.date).toLocaleDateString()}
                  </td>

                
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => deleteBlogHandler(item._id)}
                      className="text-red-600 hover:text-red-800 font-semibold cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-10">No blogs found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminPage;