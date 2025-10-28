"use client";
import { useEffect, useState, React  } from 'react';
import { TrendingUp, Users, Award, FileText, Home, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation'; 

import ClientImages from  "../components/Client"
import TestimonialsSection from  "../components/Testimonials"
import AdvisorCards from "../components/AdvisorCards"

export default function HomePage() {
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
                setPosts([]); 
            });
    }, [currentQuery]); 
  return (
    <main id="main" className="site-main bg-[#fff7df]">

        {/* Hero Section */}
        <section
            className="relative bg-cover bg-center bg-no-repeat py-20 flex items-center justify-center"
            style={{ backgroundImage: "url('/img/home-top-bg.webp')" }}
          >
          <div className="absolute inset-0 bg-[rgba(22,51,46,.9)]"></div>
          <div className="max-w-7xl z-10 mx-auto  grid md:grid-cols-2 items-center">
            <div className="ml-15">
              <h1 className="mt-25 md:text-[50px] text-[26px] text-white font-bold text-center md:text-left leading-tight mb-10">
                Everlasting Financial Freedom With <br />
                <span className="text-teal-400">Wise Financial Advisory</span><br />
                For A Better Life
              </h1>
              <p className="text-gray-300 mb-10 text-[14px]">
                We focus on one thing – helping you live a great life by making smart decisions with your money.
              </p>
              <button className="bg-[#18bfa5] text-white px-10 py-5 rounded-[0_0_27px_0]  hover:bg-[#319e91] transition font-bold font-questrial text-[16px]">
                Contact Us
              </button>
            </div>
            <div className="relative  p-6 md:p-10 h-auto md:h-[640px] ">
                
                <div className="flex absolute right-[10%] md:right-[15%] md:top-[20%] items-center bg-[#fff7df] z-10 text-black px-4 py-3">
                  <div>
                    <img
                      src="/icon/money.png"
                      alt="Busy financier"
                      className="  w-[74%] h-[30px] top-4  "
                    />
                  </div>
                  <div>
                    <h3 className=" text-[18px] md:text-[20px] font-bold font-questrial ml-3">Investmenty</h3>
                  </div>
                </div>

                <img
                  src="/img/home-s1.webp"
                  alt="Busy financier"
                  className=" h-[365px] md:h-[453px] object-cover  mx-auto md:absolute md:top-[14%] md:left-[13%] md:w-[55%] w-[75%]"
                />

                <div className="flex absolute mx-auto items-center bg-[#fff7df] z-10 text-black px-4 py-3 md:left-[1%] md:top-[65%] ">
                  <div>
                    <img
                      src="/icon/moneybag.png"
                      alt="Busy financier"
                      className="  w-[74%;] h-[30px] top-4  "
                    />
                  </div>
                  <div>
                    <h3 className=" text-[20px] text-[18px] md:text-[20px] font-bold font-questrial ml-3">Wealth Management</h3>
                  </div>
                </div> 
      
                
            </div> 
          </div>
        </section>

        {/* Features Grid */}
        <section className="xl:px-50 md:px-5  py-35 font-questrial">
          <div className=" mx-auto grid md:grid-cols-3 gap-8">
            <div className="bg-[#122f28] text-white p-8 rounded-[0_0_27px_0] ">
              <img
                src="/icon/award.png"
                alt="Busy financier"
                className="  w-[74%;] h-[60px] top-4 mb-4 "
              />
              <h3 className="text-2xl font-bold mb-8">Experienced Advisor</h3>
              <p className="text-[#b3b3be] text-m">
                Our 30 years of expertise in financial management made us one of the best financial advisors in melbourne.
              </p>
            </div>
            <div className=" p-8">
               <img
                src="/icon/receipt.png"
                alt="Busy financier"
                className=" w-[74%;] h-[60px] top-4 mb-4"
              />
              <h3 className="text-2xl font-bold mb-8 text-[#122f28]">Appropriate Advice</h3>
              <p className="text-[#122f28] text-m">
                We make decisions based on the client’s interest. We are not biased towards any product provider.
              </p>
            </div>
            <div className="p-8">
               <img
                src="/icon/users.png"
                alt="Busy financier"
                className="  w-[74%;] h-[60px] top-4 mb-4"
              />
              <h3 className="text-2xl font-bold mb-8 text-[#122f28]">Trusted Advisor</h3>
              <p className="text-[#122f28] text-m">
                We have repeat clients and they are happy to partner with us for their long-term financial management.
              </p>
            </div>
          </div>
        </section> 

        {/* About Section */}
        <section>
            <div className=" mx-auto grid xl:[grid-template-columns:45%_55%] items-center gap-12 ">
              
              <div className="relative bg-transparent md:bg-[#18bfa5] xl:rounded-[0_0_27px_0] p-6 md:p-10 h-auto md:h-[640px] flex flex-col md:block items-center gap-5 md:gap-0">
                
                <div className="hidden md:flex absolute left-62 top-25 items-center gap-3 bg-[#0E3C38] text-white px-4 py-2  w-fit mb-6">
                  <img
                      src="/icon/moneybag.png"
                      alt="Busy financier"
                      className="  w-[74%;] h-[30px] top-4  "
                    />
                  <h3 className="text-[20px] font-bold font-questrial">Value for Money</h3>
                </div>
                
                 <img
                  src="https://wisefin.com.au/wp-content/uploads/elementor/thumbs/financial-increase-1024x682-1-pve1hid10te0zn3yof6iuh3860dtiqfb1fdzy4hilu.jpg"
                  alt="Financial graph"
                  className="md:absolute top-25 left-120 mb-2  h-auto md:h-[165px] shadow-lg object-cover"
                />

               
                <img
                  src="https://wisefin.com.au/wp-content/uploads/2022/09/busy-financier-e1642543962592-1171x1536-1.jpg"
                  alt="Busy financier"
                  className=" md:absolute top-45 left-40 mb-2 shadow-lg  h-[400px] object-cover"
                />

                
                <img
                  src="https://wisefin.com.au/wp-content/uploads/elementor/thumbs/enthusiastic-caucasian-man-working-in-the-office-and-smiling-1024x682-1-pve1hspalhwebbc53xg4zlrzt4jitbz59b3xp5yuxo.jpg"
                  alt="Office work"
                  className="md:absolute top-75 left-90  h-auto md:h-[246px]"
                /> 
              </div>

             
              <div className="space-y-6 px-4 xl:px-25 xl:mr-35">
                <h2 className="text-[#18bfa5] text-[24px] font-bold font-questrial">About Us</h2>

                 <h2 className="text-[#122f28] text-[26px] md:text-[40px] font-bold font-questrial">
                  We Provide Best Service Financial Management for Grow Your Wealth
                </h2> 

                <p className="text-gray-500 text-sm mb-20 ">
                  Our business model allows us to keep our practice small and manageable, focusing on quality over quantity. This ensures that you don’t get lost in a bigger practice, or an institution, where you can become just a number by changing advisors regularly.
                </p> 

                 <button className="bg-[#18bfa5] text-white px-10 py-4 rounded-[0_0_27px_0]  hover:bg-[#319e91] transition font-bold font-questrial text-[18px]">
                  Contact Us
                </button> 
              </div> 
            </div>
          </section>

          <section className="bg-transparent py-30">
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h3 className="text-xl font-bold font-questrial text-[28px] inline-flex items-center justify-center">
                  <span className="mr-2 text-gray-600">Trusted Over</span>
                  <span className="text-[#18bfa5]">+200</span>
                  <span className="ml-2 text-gray-600">Client</span>
                </h3>
              </div>
              <ClientImages />
            </div>
          </section>

        {/* Services Section */}
        <section
          className="relative py-30 bg-no-repeat flex items-center font-questrial"
          style={{ backgroundImage: "url('/img/home-Services-bg.webp')" }}
        >
          <div className="absolute inset-0 bg-[rgba(22,51,46,.9)]"></div>

          <div className="max-w-7xl mx-auto z-10">
            <div className="text-center mb-12">
              <p className="text-2xl mb-2 text-[#18bfa5] font-bold">Our Services</p>
              <h2 className="text-4xl font-bold text-white hover:text-black">Service We Provide</h2>
            </div>

        
            <div className="grid md:grid-cols-3 xl:mx-26 mx-10 gap-6">
              <div className="bg-[#18bfa5] p-12 items-center rounded-[0_0_50px_0] text-center">
                <img
                  src="/icon/letter.png"
                  alt="Wealth Creation"
                  className="block w-[20%] h-[50px] mx-auto mb-5 mt-8"
                />
                <h3 className="text-2xl font-bold mb-5 text-white">
                  Wealth Creation and Management
                </h3>
                <p className="text-white  text-sm">
                  If you are serious about growing your wealth, our accountants have a wide range of
                  knowledge and experience in wealth creation and Management.
                </p>

                <a href="#" className="inline-flex items-center gap-2 mt-4 text-black mb-8">
                  Learn More
                  <span className="inline-flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#000000"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>

              <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center p-12 bg-[#fff7df]">
                <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                <div className="relative z-10">
                  <img
                    src="/icon/flower.png"
                    alt="Busy financier"
                    className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                  />
                  <h3 className="text-2xl font-bold mb-5 text-black md:group-hover:text-white transition-colors duration-300">
                    Self-Managed Super Fund (SMSF)
                  </h3>
                  <p className="text-[#122f28] text-sm md:group-hover:text-white transition-colors duration-200">
                    Thinking of starting your own self-managed super fund or need advice on your existing SMSF? Ask our SMSF accountant today.
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 mt-4 text-[#18bfa5] md:group-hover:text-black mb-8">
                    Learn More
                    <span className="inline-flex">
                      <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#18bfa5] md:group-hover:text-black"
                        >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center p-12 bg-[#fff7df]">
                <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                <div className="relative z-10">
                  <img
                    src="/icon/user.png"
                    alt="Busy financier"
                    className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                  />
                  <h3 className="text-2xl font-bold mb-5 text-black md:group-hover:text-white transition-colors duration-200">
                    Retirement Planning
                  </h3>
                  <p className="text-[#122f28] text-sm md:group-hover:text-white transition-colors duration-300">
                    Are you worried about life after retirement? We will provide a retirement plan designed just for you, based on your need and lifestyle.
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 mt-4 text-[#18bfa5] md:group-hover:text-black mb-8">
                    Learn More
                    <span className="inline-flex">
                      <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#18bfa5] md:group-hover:text-black"
                        >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center p-12 bg-[#fff7df]">
                <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                <div className="relative z-10">
                  <img
                    src="/icon/receipt-1.png"
                    alt="Busy financier"
                    className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                  />
                  <h3 className="text-2xl font-bold mb-5 text-black md:group-hover:text-white transition-colors duration-300">
                    Insurance Advice
                  </h3>
                  <p className="text-[#122f28] text-sm md:group-hover:text-white transition-colors duration-200">
                    You definitely need to have an insurance policy to protect you and your loved ones will be taken care of if life takes an unexpected turn. Our personal insurance advisors can provide best recommendations to choose the most appropriate policies.
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 mt-4 text-[#18bfa5] md:group-hover:text-black mb-8">
                    Learn More
                    <span className="inline-flex">
                      <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#18bfa5] md:group-hover:text-black"
                        >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center py-12  bg-[#fff7df]">
                <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                <div className="relative z-10">
                  <img
                    src="/icon/money-2.png"
                    alt="Busy financier"
                    className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                  />
                  <h3 className="text-2xl font-bold mb-5 text-black md:group-hover:text-white transition-colors duration-300">
                    Property Investment Advice
                  </h3>
                  <p className="text-[#122f28] text-sm md:group-hover:text-white transition-colors px-10 duration-200">
                    Property is such an expensive purchase. Get advice from us before making the purchase to fully understand the capital and cash flow implications, costs associated with sale and purchase, taxes, debt reduction, investment diversification, and opportunity cost.
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 mt-4 text-[#18bfa5] md:group-hover:text-black mb-8">
                    Learn More
                    <span className="inline-flex">
                      <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#18bfa5] md:group-hover:text-black"
                        >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center p-12 bg-[#fff7df]">
                <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                <div className="relative z-10">
                  <img
                    src="/icon/wallet.png"
                    alt="Busy financier"
                    className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                  />
                  <h3 className="text-2xl font-bold mb-5 text-black md:group-hover:text-white transition-colors duration-200">
                    Superannuation
                  </h3>
                  <p className="text-[#122f28] text-sm md:group-hover:text-white transition-colors duration-300">
                    Superannuation may be your second most valuable asset after the home when you retire. This may come as a surprise, given that many of us are unsure of what we're investing in, despite contributing nearly 10% of our annual salary to super.
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 mt-4 text-[#18bfa5] md:group-hover:text-black mb-8">
                    Learn More
                    <span className="inline-flex">
                      <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#18bfa5] md:group-hover:text-black"
                        >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section> 


        {/* Experience Section */}
        <section>
          <div className=" mx-auto grid xl:[grid-template-columns:55%_45%] items-center mb-20">

            <div className="space-y-4 md:px-40 px-10">
              <h2 className="text-[#18bfa5] text-[24px] font-bold font-questrial">Why Choose Us</h2>

              <h2 className="text-[#122f28] md:text-[40px] text-[28px] font-bold font-questrial">
                We Have 30 Years of Experience in Financial Management
              </h2>

              <p className="text-gray-500 text-m mb-15 ">
                Our advisers have worked in the practice for more than 30 years, and are committed for the next decade to providing advice that is not just numbered, but personalized for you to achieve your life aspirations
              </p>

              <button className="bg-[#18bfa5] text-white px-10 py-4 mb-20 rounded-[0_0_27px_0]  hover:bg-[#319e91] transition font-bold font-questrial text-[18px]">
                  View Services
              </button>
            </div> 

            <div className="relative p-6 md:p-10 h-auto md:h-[640px] md:bg-[#18bfa5]">

              <img
                src="https://wisefin.com.au/wp-content/uploads/elementor/thumbs/1615929147-10ReasonsWhyaFinancialAdvisorisGoodforYourBusiness-pyrwexo3miv7e5t3ra8v6j8jamckc5anni8sp0ybua.jpg"
                alt="Financial graph"
                className="
                  hidden md:block
                  absolute md:top-28 xl:left-[35%] md:left-[50%]
                  w-[248px] h-[165px] object-cover shadow-lg
                "
              />

              <img
                src="https://wisefin.com.au/wp-content/uploads/2022/09/busy-financier-e1642543962592-1171x1536-1.jpg"
                alt="Busy financier"
                className="
                  w-[85%] mx-auto h-[408px] object-cover 
                  md:absolute md:top-28 xl:-left-10 md:left-[15%] md:w-[272px]
                "
              />

              <ul className="w-full text-[15px] font-questrial mt-6 space-y-3 md:mt-0">
                <li className="flex items-center gap-3 md:absolute xl:left-[35%] md:left-[50%] md:top-[48%]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                      fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <p>Best Analytics</p>
                </li>

                <li className="flex items-center gap-3 md:absolute xl:left-[35%] md:left-[50%] md:top-[53%]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                      fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <p>Commitment to Client</p>
                </li>

                <li className="flex items-center gap-3 md:absolute xl:left-[35%] md:left-[50%] md:top-[58%]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                      fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <p>Best Service You Can Get</p>
                </li>

                <li className="flex items-center gap-3 md:absolute xl:left-[35%] md:left-[50%] md:top-[63%]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                      fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <p>High Level of Knowledge</p>
                </li>
              </ul>

              <div
                className="
                  flex items-center gap-3 bg-[#0E3C38] text-white px-4 py-2 rounded-lg shadow
                  mt-4
                  md:mt-0 md:absolute md:left-[30%] md:top-[68%] md:z-10
                "
              >
                <img src="/icon/award.png" alt="Award" className="h-[30px] w-[30px] object-contain" />
                <h3 className="text-[18px] md:text-[20px] font-bold font-questrial">30 Year Experienced</h3>
              </div>
            </div>


          </div>
        </section> 

        {/* CTA Advisor Cards Section */}
        <section>
          <AdvisorCards />
        </section>

        {/* Testimonial Section */}
        <section className="py-20 ">
          <TestimonialsSection />
        </section>  

        {/* Final CTA Section */}
        <section className="relative py-20 flex items-center font-questrial bg-cover bg-center bg-no-repeat  md:bg-fixed"
          style={{ backgroundImage: "url('/img/Best-Services-bg.webp')"}}
        >
          <div className="absolute inset-0 bg-[rgba(22,51,46,.9)]"></div>
          <div className="xl:max-w-[40%] md:max-w-[60%] z-10 mx-auto text-center">
            <h2 className="md:text-[40px] text-[28px] text-[#18bfa5] font-bold mb-6">
              Don't Hesitate to We Provide The Best Service!
            </h2>
            <p className="text-white font-bold mb-8">
              Our financial advisers will help you to secure your financial future
            </p>
            <button className="bg-[#18bfa5] text-white px-10 py-4 rounded-[0_0_27px_0]  hover:bg-[#319e91] transition font-bold font-questrial text-[18px]">
              Contact Us
            </button>
          </div>
        </section>  

        {/* Blog Section */}
        <section>
          <div className="  py-10 font-questria flex justify-center" style={{ background: 'linear-gradient(to right, #18bfa5 45%, #fff7df 45%)' }}>
            <div className="2xl:w-[75%] w-[90%]">
              <div className="mb-12">
                <p className="text-white font-semibold text-[24px] mb-2">Our Blog</p>
                <h2 className="md:text-4xl text-2xl font-bold text-[#122f28]">Latest Blog & Articles</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {posts.slice(0, 3).map((post) => (
                        <Link key={post._id} href={"/post/" + post._id}>
                            <div className="bg-[#16332E] text-white rounded-[0_0_40px_0] overflow-hidden shadow-lg relative group h-full cursor-pointer">
                                
                                <div className="overflow-hidden">
                                    <img
                                        src={post.image} 
                                        alt={post.title} 
                                        className="w-full h-56 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 group-hover:rotate-[2deg]"
                                    />
                                </div>
                                <div className="absolute top-48 left-0 z-10 flex flex-wrap text-xs md:text-sm gap-3 p-4">
                                    {Array.isArray(post.categories) && post.categories.map((category, index) => (
                                        <span 
                                            key={index} 
                                            className="bg-[#16332E] px-3 py-1 cursor-pointer"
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
                                
                                <div className="p-10 pt-5">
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
              </div>

            </div>
          </div>
        </section>  
    </main>
  );
}