// Context/AppContext.js
"use client"
import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export default function AppContextProvider({ children }) {

    const [blogData, setBlogData] = useState([]);

    const fetchBlogs = async () => {
        try {
            const response = await axios.get('/api/blog');
            setBlogData(response.data.blogs);
        } catch (error) {
            console.error("Error fetching blogs:", error);
        }
    }

    useEffect(() => {
        fetchBlogs();
    }, []);

    // Jo bhi data aapko global chahiye wo yahan value mein pass karein
    const value = {
        blogData,
        setBlogData,
        fetchBlogs
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}