'use client'
import { assets } from '@/Asset/assets'
import axios from 'axios'
import Image from 'next/image'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

const Page = () => {
    const [image, setImage] = useState(null);
    const [data, setData] = useState({
        title: "",
        description: "",
        category: "Startup",
        author: "Alex Bennet",
        authorImg: "/author_img.png"
    })

    const onChangeHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData(data => ({ ...data, [name]: value }));
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        if (!image) return toast.error("Please select an image");

        const toastId = toast.loading("Uploading to Cloudinary...");

        try {
            // 1. Upload to Cloudinary
            const imgData = new FormData();
            imgData.append("file", image);
            imgData.append("upload_preset", "BlogApp"); 
            imgData.append("cloud_name", process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);

            const cloudRes = await axios.post(
                `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
                imgData
            );

            const imageUrl = cloudRes.data.secure_url;
            toast.update(toastId, { render: "Image uploaded! Saving blog..." });

            // 2. Send Data to our API
            const formData = new FormData();
            formData.append('title', data.title);
            formData.append('description', data.description);
            formData.append('category', data.category);
            formData.append('author', data.author);
            formData.append('authorImg', data.authorImg);
            formData.append('image', imageUrl);

            const response = await axios.post('/api/blog', formData);

            if (response.data.success) {
                toast.update(toastId, { render: "Blog Added!", type: "success", isLoading: false, autoClose: 5000 });
                setImage(null);
                setData({
                    title: "",
                    description: "",
                    category: "Startup",
                    author: "Alex Bennet",
                    authorImg: "/author_img.png"
                });
            }
        } catch (error) {
            console.error(error);
            toast.update(toastId, { render: "Action Failed", type: "error", isLoading: false, autoClose: 5000 });
        }
    }

    return (
        <form onSubmit={onSubmitHandler} className='pt-5 px-5 sm:pt-12 sm:pl-16'>
            <p className='text-xl'>Upload thumbnail</p>
            <label htmlFor='image'>
                <Image 
                    className='mt-4 cursor-pointer' 
                    src={!image ? assets.upload_area : URL.createObjectURL(image)} 
                    width={140} height={70} alt='upload' 
                />
            </label>
            <input onChange={(e) => setImage(e.target.files[0])} type='file' id='image' hidden required />

            <p className='text-xl mt-4'>Blog title</p>
            <input name='title' onChange={onChangeHandler} value={data.title} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' type="text" placeholder='Type here' required />

            <p className='text-xl mt-4'>Blog Description</p>
            <textarea name='description' onChange={onChangeHandler} value={data.description} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' placeholder='Write content here' rows={6} required />

            <p className='text-xl mt-4'>Blog Category</p>
            <select name="category" onChange={onChangeHandler} value={data.category} className='w-40 mt-4 px-4 py-3 border text-gray-500'>
                <option value="Startup">Startup</option>
                <option value="Technology">Technology</option>
                <option value="Lifestyle">Lifestyle</option>
            </select>

            <br />
            <button type='submit' className='mt-8 h-12 w-40 bg-black text-white active:bg-gray-700'>ADD</button>
        </form>
    )
}
export default Page;