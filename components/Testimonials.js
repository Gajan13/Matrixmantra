"use client";
import { useEffect, useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Francisca Doe",
    role: "Manager",
    avatar: "/img/FranciscaDoe.jpg",
    quote:
      "Wise financial advisor worked with us to create well-defined goals and a financial strategy to support them. The team is extremely knowledgeable.",
  },
  {
    id: 2,
    name: "Lucas Liam",
    role: "Senior Accountant",
    avatar: "/img/LucasLiam.jpg",
    quote:
      "My long-term accountant recommended Wise financial advisors to me. We knew we needed to get some strategic advice and structure our finances.",
  },
  {
    id: 3,
    name: "Olivia",
    role: "Managing Director",
    avatar: "/img/Olivia.jpg",
    quote:
      "I am extremely pleased with the service provided by Wise financial advisors. I would gladly recommend them to anyone looking for a truly talented team of financial planners.",
  },
  {
    id: 4,
    name: "Ella Brown",
    role: "Marketer",
    avatar: "/img/EllaBrown.jpg",
    quote:
      "The team at Wise financial advisor have been a huge help to my wife and me. Our planner has provided extremely helpful advice, including the creation of an SMSF.",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setAnimate(false);
      }, 500); 
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <section className="py-20">
      <div className="w-[75%] tems-center mx-auto overflow-hidden">
        <div
          className="relative bg-cover bg-center bg-no-repeat md:p-5 flex rounded-[0_0_27px_0]"
          style={{ backgroundImage: "url('/img/Feedback-bg.webp')" }}
        >
          <div className="absolute inset-0 bg-[rgba(22,51,46,.6)] rounded-br-[27px] z-0"></div>

          <div className=" mx-auto grid xl:[grid-template-columns:57%_43%] items-center">
     
            <div className="z-10 font-questrial mb-10 md:mb-0 ">
              <div className="md:ml-10 md:mr-20 ml-5">
                <p className="text-[#2bd7bc] text-[25px]  font-bold mb-4">
                  Testimonials
                </p>
                <h2 className="md:text-[40px] text-[30px] font-bold text-white mb-6">
                  Client Feedback
                </h2>
                <p className="text-white">
                  Don’t take our words for granted, check out what the clients feel
                  about our work and commitments.
                </p>
              </div>
            </div> 

            <div
              className={`bg-teal-800 p-8 rounded-[0_0_27px_0] overflow-hidden relative md:mb-10 transform transition-all duration-500 ${
                animate ? "translate-x-full opacity-0" : "translate-x-0 opacity-100"
              }`}
            >
              
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="absolute right-4 top-4 h-8 w-8 sm:h-10 sm:w-10"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#18bfa5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
              </svg>

              
              <div className="w-24 h-24 rounded-full overflow-hidden md:mx-auto mb-5 ring-4 ring-white/10">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-full h-full object-cover"
                />
              </div>

              
              <h3 className="text-white md:text-2xl text-xl md:text-center">{current.name}</h3>
              <p className="text-amber-300 md:text-lg text-sm font-medium md:text-center">
                {current.role}
              </p>

              
              <p className="text-[#f4f4f4] md:text-sm text-xs leading-8 md:text-center max-w-[55ch] mx-auto">
                {current.quote}
              </p> 
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
