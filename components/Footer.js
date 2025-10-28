"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative text-white font-questrial">
      <div
        className="relative bg-cover bg-center bg-no-repeat py-16 px-6"
        style={{ backgroundImage: "url('/img/Footer-bg.webp')" }}
      >
        <div className="absolute inset-0 bg-[#16332E]/90"></div>

      
        <div className="relative z-10 max-w-7xl mx-auto grid lg:[grid-template-columns:20%_20%_60%]">
      
          <div className="flex flex-col items-center md:items-start text-center md:text-left ">
            <Link href="/">
              <img
                src="/img/wisefin-logo.webp"
                alt="WISE Financial Advisors"
                className="h-[80px] w-auto mb-5"
              />
            </Link>
            <p className="text-white/90 text-[15px] font-medium leading-relaxed max-w-xs">
              Unleash The Everlasting Financial Freedom With Us
            </p>

           
            <div className="flex gap-4 pt-4">
              <Link
                href="#"
                className="bg-[#18bfa5] hover:bg-[#13a48d] p-2 rounded-full"
              >
                <i className="fab fa-facebook-f text-white"></i>
              </Link>
              <Link
                href="#"
                className="bg-[#18bfa5] hover:bg-[#13a48d] p-2 rounded-full"
              >
                <i className="fab fa-twitter text-white"></i>
              </Link>
              <Link
                href="#"
                className="bg-[#18bfa5] hover:bg-[#13a48d] p-2 rounded-full"
              >
                <i className="fab fa-linkedin-in text-white"></i>
              </Link>
              <Link
                href="#"
                className="bg-[#18bfa5] hover:bg-[#13a48d] p-2 rounded-full"
              >
                <i className="fab fa-instagram text-white"></i>
              </Link>
            </div>
          </div>

          <div className=" md:text-left " >
            <h2 className="text-[#31f8d9] text-center text-[22px] font-bold mb-8">
              Services
            </h2>
            <ul className="space-y-4 text-white/90">
              <li><Link href="/">Superannuation</Link></li>
              <li><Link href="/">Personal Insurance</Link></li>
              <li><Link href="/">Private Wealth Advisor</Link></li>
              <li><Link href="/">Property Investment Advisor</Link></li>
              <li><Link href="/">Retirement Planner</Link></li>
              <li><Link href="/">SMSF Advisor</Link></li>
              <li><Link href="/">Privacy Policy</Link></li>
              <li><Link href="/">Financial Service Guidelines</Link></li>
              <li><Link href="/">Disclaimer</Link></li>
            </ul>
          </div>

          <div className="space-y-8  items-center">
            <h2 className="text-[#31f8d9] text-center text-[22px] font-bold">Our Branch</h2>

            <div className="relative space-y-4 mx-auto grid md:grid-cols-3 md:text-left">
  
                <div className="space-y-4">
                <h3 className="text-[#18bfa5] text-[19px] font-semibold mb-2">
                    Melbourne
                </h3>
                <p className="flex items-start gap-2 text-white/85 text-sm">
                    <MapPin className="text-[#18bfa5] w-4 h-4 mt-[3px]" /> Level 27,
                    101 Collins Street, Melbourne, VIC 3000
                </p>
                <p className="flex items-center gap-2 text-white/85 text-sm mt-1">
                    <Mail className="text-[#18bfa5] w-4 h-4" /> Info@wisefin.com.au
                </p>
                <p className="flex items-center gap-2 text-white/85 text-sm mt-1">
                    <Phone className="text-[#18bfa5] w-4 h-4" /> 0387267980
                </p>
                </div >

         
                <div className="space-y-4">
                <h3 className="text-[#18bfa5] text-[19px] font-semibold mb-2">
                    Lilydale
                </h3>
                <p className="flex items-start gap-2 text-white/85 text-sm">
                    <MapPin className="text-[#18bfa5] w-4 h-4 mt-[3px]" /> Unit
                    1/34 Hightech Place, Lilydale, VIC 3140
                </p>
                <p className="flex items-center gap-2 text-white/85 text-sm mt-1">
                    <Mail className="text-[#18bfa5] w-4 h-4" /> Info@wisefin.com.au
                </p>
                <p className="flex items-center gap-2 text-white/85 text-sm mt-1">
                    <Phone className="text-[#18bfa5] w-4 h-4" /> 0387267980
                </p>
                </div>

                <div className="space-y-4">
                <h3 className="text-[#18bfa5] text-[19px] font-semibold mb-2">
                    Dandenong
                </h3>
                <p className="flex items-start gap-2 text-white/85 text-sm">
                    <MapPin className="text-[#18bfa5] w-4 h-4 mt-[3px]" /> 18 Mason
                    Street, Dandenong, VIC 3175
                </p>
                <p className="flex items-center gap-2 text-white/85 text-sm mt-1">
                    <Mail className="text-[#18bfa5] w-4 h-4" /> Info@wisefin.com.au
                </p>
                <p className="flex items-center gap-2 text-white/85 text-sm mt-1">
                    <Phone className="text-[#18bfa5] w-4 h-4" /> 0387267980
                </p>
                </div>
            </div>
            
            <div className="flex items-center mt-6 max-w-[360px] w-[100%]">
              <input
                type="email"
                placeholder="Your mail here"
                className="w-full bg-[#fffce6] text-[#16332E] placeholder-[#16332E]/70 py-3 px-10 rounded-l-full outline-none"
              />
              <button className="bg-[#18bfa5] p-3 rounded-r-full hover:bg-[#13a48d] transition">
                <Mail className="text-white w-5 h-7" />
              </button>
            </div>
          </div>
        </div>

        
        <div className="relative mt-10 border-t border-[#18bfa5]/60 pt-4">
          <div className="relative mx-auto grid md:[grid-template-columns:50%_50%] text-center">
            <div>
                <p>Copyright © 2023 Wise Financial Advisor</p>
            </div>
            <div>
                <p>
                    Web Design by{" "}
                    <span className="text-[#18bfa5] font-semibold">
                    Matrix Mantra (Pvt) Ltd
                    </span>
                </p>
            </div>
            
          </div>
        </div>
      </div>
    </footer>
  );
}
