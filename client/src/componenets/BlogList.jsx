import React, { useState } from 'react'
import { motion } from "motion/react"
import { blog_data, blogCategories } from '../assets/assets'
import Card from './Card';
import { useAppContext } from '../context/AppContext.jsx';

const BlogList = () => {
    const [menu, setMenu] = useState("All");
    const { blogs, input } = useAppContext();

    const filteredBlogs = () => {
        
        // if (!blogs) return []; // safeguard
        if (input === '') {
            // toast.succes(blogs)
            return blogs
        }
        return blogs.filter((blog) => blog.title.tolowercase().includes(input.tolowercase()) || blog.category.tolowercase().includes(input.tolowercase()))
    }





    return (
        <div>
            <div className='flex justify-center gap-4 sm:gap-8 my-10 relative'>
                {blogCategories.map((item) => (
                    <div key={item} className='relative'>
                        <button onClick={() => setMenu(item)} className={`cursor-pointer text-gray-500 ${menu === item && 'text-white px-4 pt-0.5'}`}>
                            {item}
                            {menu === item && (
                                <motion.div layoutId='underline'
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                    className='absolute left-0 right-0 top-0 h-7 -z-1 bg-primary rounded-full'></motion.div>
                            )}

                        </button>
                    </div>
                ))}

            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40'>
                {filteredBlogs().filter((blog) => menu === "All" ? true : blog.category === menu).map((blog) => <Card key={blog._id} blog={blog} />)}
            </div>
        </div >
    )
}

export default BlogList
