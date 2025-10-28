"use client";
import { useState, useEffect } from "react";

export default function ClientImages() {
  const images = [
    { src: "https://wisefin.com.au/wp-content/uploads/2022/10/1-1.png", height: 57 },
    { src: "https://wisefin.com.au/wp-content/uploads/2022/10/2-1.png", height: 57 },
    { src: "https://wisefin.com.au/wp-content/uploads/2022/10/6-1.png", height: 86 },
    { src: "https://wisefin.com.au/wp-content/uploads/2022/10/5-1.png", height: 86 },
  ];

  const [offset, setOffset] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setItemsPerView(1);       
      }
      else if (w < 1000) {
        setItemsPerView(2);       
      } else if (w < 1280) {
        setItemsPerView(3);       
      } else {
        setItemsPerView(4);      
      }
    };
    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setOffset((p) => p + 1), 4000);
    return () => clearInterval(interval);
  }, []);

  
  const loopedImages = [...images, ...images];
  const slideWidth = 100 / itemsPerView;

  return (
    <div className="overflow-hidden w-full px-6 sm:px-12 py-10 relative">
      <div
        className="flex transition-transform duration-[1000ms] ease-in-out"
        style={{ transform: `translateX(-${(offset % images.length) * slideWidth}%)` }}
      >
        {loopedImages.map((img, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 flex justify-center items-center"
            style={{ width: `${slideWidth}%`, height: `${img.height + 20}px` }}
          >
            <img src={img.src} alt={`logo-${idx}`} className="object-contain max-h-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
