export default function who_we_helpPage() {
    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/service-top-bg.jpg')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Who We Help</h1>
                </div>
            </section>
            <section className="relative py-30 bg-no-repeat flex items-center font-questrial">
                <div className="max-w-7xl mx-auto z-10">
                    <div className="text-center mb-12">
                    <p className="text-2xl mb-5 text-[#18bfa5] font-bold">Our Services</p>
                    <h2 className="text-4xl font-bold text-[#122f28]">Who We Help</h2>
                    </div>

                
                    <div className="grid md:grid-cols-2 xl:mx-26 md:mx-10 mx-5 gap-6">
                        <div className="bg-[#18bfa5] md:p-12 p-5 pt-8 items-center rounded-[0_0_50px_0] text-center">
                            <img
                            src="/icon/letter.png"
                            alt="Wealth Creation"
                            className="block w-[20%] h-[50px] mx-auto mb-5 mt-8"
                            />
                            <h3 className="text-2xl font-bold mb-5 text-white">
                                Financial Advice For Everyday Families​
                            </h3>
                            <p className="text-white  text-sm">
                                Life can often get in the way of even the best financial intentions, especially when they have children and family commitments.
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

                        <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center md:p-12 p-5 pt-8 bg-[#16332e]">
                            <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                            <div className="relative z-10">
                            <img
                                src="/icon/flower.png"
                                alt="Busy financier"
                                className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                            />
                            <h3 className="text-2xl font-bold mb-5 text-white ">
                                Financial Advice For High Earners
                            </h3>
                            <p className="text-sm text-white ">
                                If minor financial issues are ignored due to a lack of time, they can compound into a major headache.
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
                        <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center md:p-12 p-5 pt-8 bg-[#16332e]">
                            <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-[-100%]  group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                            <div className="relative z-10">
                            <img
                                src="/icon/user.png"
                                alt="Busy financier"
                                className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                            />
                            <h3 className="text-2xl font-bold mb-5 text-white ">
                                Financial Advice For Seniors
                            </h3>
                            <p className="text-sm text-white">
                                As a member of the generation 55 and older, you may feel as if you are constantly juggling your own financial needs as well as those of your parents and children.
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
                        <div className="relative group overflow-hidden rounded-[0_0_50px_0] text-center md:p-12 p-5 pt-8 bg-[#16332e]">
                            <div className="pointer-events-none absolute inset-0 md:bg-[#18bfa5] -translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
                            <div className="relative z-10">
                            <img
                                src="/icon/receipt-1.png"
                                alt="Busy financier"
                                className="block w-[20%] h-[50px] mx-auto mb-5 mt-8 md:group-hover:text-white"
                            />
                            <h3 className="text-2xl font-bold mb-5 text-white ">
                                Financial Advice For Small Business
                            </h3>
                            <p className="text-sm text-white ">
                                Are you a small business owner or an executive? Do you face multiple financial challenges in addition to your work obligations? Your extremely busy professional life may leave little time for you.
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
        </main>   
    )
}