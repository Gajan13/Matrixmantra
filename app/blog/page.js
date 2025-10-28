"use client"
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation'; 

import { Mail, Phone } from "lucide-react";

export default function Blog() {
    const [posts, setPosts] = useState([]);
    const router = useRouter();
    const searchParams = useSearchParams();
    
    const currentQuery = searchParams.get('q'); 
    
    const handleCategoryClick = (category) => {
        router.push(`/blog?q=${category}`);
    };

    useEffect(() => {
        const apiPath = process.env.NEXT_PUBLIC_API_URL + '/posts';
        const fetchUrl = currentQuery ? `${apiPath}?q=${currentQuery}` : apiPath;

        fetch(fetchUrl)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then(res => {
                if (Array.isArray(res)) {
                    setPosts(res);
                } else {
                    console.error("API did not return an array:", res);
                    setPosts([]); 
                }
            })
            .catch(error => {
                console.error("Fetch error:", error);
                setPosts([]); // Clear posts on error
            });
    }, [currentQuery]); 

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]">
            <section className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/Feedback-bg.webp')" }}
            >
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                    <h1 className="text-5xl font-bold font-questrial">Blog</h1>
                </div>
            </section>
            
            <section className='relative py-10 container mx-auto px-4 xl:w-[80%] mx-auto'>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"> 
                    <div className="xl:lg:col-span-2 col-span-1"> 
                        <div>
                            {posts.map((post) => (
                                <Link key={post._id} href={"/post/" + post._id}>
                                    <div className="bg-[#16332E] text-white mb-10 rounded-[0_0_40px_0] overflow-hidden shadow-lg relative group h-full cursor-pointer">
                                        
                                        <div className="overflow-hidden">
                                            <img
                                                src={post.image} 
                                                alt={post.title} 
                                                className="w-full h-56 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 group-hover:rotate-[2deg]"
                                            />
                                        </div>
                                        <div className="absolute top-50 md:top-48 left-0 z-10 flex flex-wrap text-xs md:text-sm gap-1 md:gap-3 md:p-4">
                                            {Array.isArray(post.categories) && post.categories.map((category, index) => (
                                                <span 
                                                    key={index} 
                                                    className="bg-[#16332E] md:px-3 px-2 py-1 cursor-pointer"
                                                    onClick={(e) => {
                                                        e.preventDefault(); 
                                                        e.stopPropagation(); 
                                                        handleCategoryClick(category);
                                                    }}
                                                >
                                                    {category}
                                                </span>
                                            ))}
                                            {(!post.categories || !Array.isArray(post.categories)) && (
                                                <span className="bg-[#16332E] px-3 py-1 ">Uncategorized</span>
                                            )}
                                        </div>
                                        
                                        <div className="md:p-10 p-5 pt-5">
                                            <h3 className="text-[18px] mb-5 group-hover:text-[#18bfa5] transition-colors">
                                                {post.title} 
                                            </h3>
                                            <div className="flex items-center gap-2 text-[12px] text-gray-300 mb-5">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3M3 9h18M5 12h14M5 16h10m-9 5h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M5 21a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" />
                                                </svg>
                                                <span>{post.created_at_formatted}</span> 
                                            </div>
                                            <p 
                                                className="text-[#b3b3b3] text-[15px] mb-5"
                                                dangerouslySetInnerHTML={{ __html: post.short_description }}
                                            >
                                            </p>
                                            <span
                                                className="inline-flex items-center gap-2 text-[#18bfa5] font-medium transition-all"
                                            >
                                                Read More
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M13.172 7l-1.414 1.414L14.343 11H4v2h10.343l-2.585 2.586L13.172 17 18 12z" />
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                            {posts.length === 0 && (
                                <div className="md:col-span-3 text-center py-10">
                                    <p className="text-xl text-[#122f28]">No posts found {currentQuery && `for category "${currentQuery}"`}.</p>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <div className="bg-[#16332e] rounded-[0_0_40px_0] mx-auto px-10 mb-10">
                            <h2 className="text-[25px] font-bold text-[#18bfa5] mb-5">Recent Post</h2>
                            <div className="flex flex-col shadow-lg text-[18px] mb-5">
                                {posts.slice(0, 4).map((post) => (
                                    <Link key={post._id} href={"/post/" + post._id}>
                                        <div className="  relative h-full cursor-pointer">
                                            <div className=" mb-5">
                                                <h3 className="sm:text-[18px] text-[14px] text-white ">
                                                    {post.title} 
                                                </h3>
                                                <div className="flex items-center gap-2 text-[12px] text-gray-300 mb-5">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3M3 9h18M5 12h14M5 16h10m-9 5h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M5 21a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" />
                                                    </svg>
                                                    <span>{post.created_at_formatted}</span> 
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div
                        className="relative bg-cover bg-center rounded-[0_0_40px_0] bg-no-repeat p-4  mx-auto"
                            style={{ backgroundImage: "url('/img/Footer-bg.webp')" }}
                        >
                            <div className="absolute inset-0 bg-[#16332E]/90 rounded-[0_0_40px_0]"></div>
                            <div className="relative z-10">
                                <h2 className="text-[25px] font-bold text-white mb-5">
                                    Have Any Question?
                                </h2>
                                <p className="text-[#b3b3b3] mb-5">
                                    We encourage you to call us or drop a mail for enquires.
                                </p>
                                <p className="flex items-center gap-2 text-white text-[16px] mb-5 font-bold ">
                                    <Phone className="text-[#18bfa5] w-4 h-4" /> (03) 97939815
                                </p>
                                <p className="flex items-center gap-2 text-white text-[16px] mb-5 font-bold ">
                                    <Mail className="text-[#18bfa5] w-4 h-4" /> Info@wisefin.com.au
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>            
        </main>
    )
}