"use client"
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from 'next/navigation'; 
import { Mail, Phone } from "lucide-react";
import Link from "next/link"; 

export default function Post({params}) {
    const id = params.id;
    const [post, setPost] = useState(null);
    const [posts, setPosts] = useState([]);
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentQuery = searchParams.get('q'); 
    
    const handleCategoryClick = (category) => {
        router.push(`/blog?q=${category}`);
    };
    
    useEffect(() => {
    
        fetch(process.env.NEXT_PUBLIC_API_URL + '/post/' + id)
        .then(res => res.json())
        .then(res => setPost(res));

        const apiPath = process.env.NEXT_PUBLIC_API_URL + '/posts';
        const fetchUrl = apiPath; 
        
        fetch(fetchUrl)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then(res => {
                if (Array.isArray(res)) {
                    
                    const filteredPosts = res.filter(p => p._id !== id);
                    setPosts(filteredPosts); 
                } else {
                    console.error("API did not return an array for recent posts:", res);
                    setPosts([]); 
                }
            })
            .catch(error => {
                console.error("Fetch error for recent posts:", error);
                setPosts([]); 
            });
    }, [id]); 

    if (post === null) {
        return (
             <main className="text-center py-20 text-[#16332E]">
                 <h2 className="text-2xl font-bold">Loading Post...</h2>
                 <p>Fetching content for post ID: {id}</p>
             </main>
        );
    }
   
    return (
        <main className="bg-[#808285]/8" >
            <section className="relative bg-[#16332E] h-[100px] flex items-center justify-center">
            </section>
            
            <section className='relative py-10  container mx-auto px-4 xl:w-[80%]'>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    <div className="md:col-span-2"> 
                        <div className="px-4 py-6 bg-white">
                            <img src={post.image} alt={post.title} className="w-full h-auto max-h-[400px] object-cover mb-8 rounded" />
                            <p className="text-[#0170b9] mb-4">
                                {Array.isArray(post.categories) && post.categories.map((category, index) => (
                                    <span 
                                        key={index} 
                                            className="px-1 py-1 cursor-pointer hover:text-[#3a3a3a]"
                                                onClick={(e) => {
                                                    e.preventDefault(); 
                                                    e.stopPropagation(); 
                                                    handleCategoryClick(category);
                                                }}
                                            >
                                                {category},
                                    </span>
                                ))}
                                {(!post.categories || !Array.isArray(post.categories)) && (
                                    <span className="bg-[#16332E] px-3 py-1 ">Uncategorized</span>
                                )}
                                / {post.created_at_formatted}
                            </p>
                            <h2 className="text-[26px] font-bold mb-4">{post.title}</h2>
                            <p 
                                dangerouslySetInnerHTML={{ __html: post.description }}
                                className="prose max-w-none text-[#16332E]"
                            />
                        </div>
                    </div>
                    <div className="md:col-span-1">
                        
                        <div className="bg-white mx-auro w-[90%] p-5 mb-10">
                            <h2 className="text-[25px] font-bold text-[#3a3a3a] mb-5">Latest Post</h2>
                            <div className="flex flex-col ">
                                {posts.slice(0, 5).map((recentPost) => ( 
                                    <Link key={recentPost._id} href={"/post/" + recentPost._id} className="pb-3 block ">
                                        <h3 className=" text-[16px] text-[#0170b9] text-center hover:text-[#3a3a3a] transition-colors">
                                            {recentPost.title} 
                                        </h3>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        
                        <div className="relative bg-white p-8 mx-auro w-[90%]" >
                            <div className="relative z-10">
                                <h2 className="text-[25px] font-bold text-[#3a3a3a] mb-5">
                                    Share With Us
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}