import ClientImages from  "../../components/Client"
import AdvisorCards from  "../../components/AdvisorCards"

export const metadata = {
  title: "About - Wise Financial",
  description: "Wise Financial is about here",
};

export default function About() {
  return (
    <main id="main" className="site-main bg-[#fff7df]">
      <div className="entry-content clear">
        <div className="elementor elementor-1129">
          {/* Top Banner Section */}
          <section
            className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
            style={{ backgroundImage: "url('/img/about-top-bg.jpg')" }}
          >
            
            <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
            <div className="relative z-10 text-center text-white">
              <h1 className="text-5xl font-bold font-questrial">About Us</h1>
            </div>
          </section>

          {/* Main About Section */}
          <section>
            <div className=" mx-auto grid xl:[grid-template-columns:45%_55%] items-center gap-12 ">
              {/* Left Images Section */}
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

              {/* Right Text Section */}
              <div className="space-y-6 px-4 xl:px-25 xl:mr-35">
                <h2 className="text-[#18bfa5] text-[24px] font-bold font-questrial">About Us</h2>

                 <h2 className="text-[#122f28] text-[26px] md:text-[40px] font-bold font-questrial">
                  We Provide Best Service Financial Management for Grow Your Wealth
                </h2> 

                <p className="text-gray-500 text-sm mb-20 ">
                  Our Business Model Allows Us To Keep Our Practice Small And Manageable,
                  Focusing On Quality Over Quantity. This Ensures That You Don’t Get Lost
                  In A Bigger Practice, Or An Institution, Where You Can Become Just A
                  Number By Changing Advisers Regularly.
                </p> 

                 <button className="bg-[#18bfa5] text-white px-10 py-4 rounded-[0_0_27px_0]  hover:bg-[#319e91] transition font-bold font-questrial text-[18px]">
                  Contact Us
                </button> 
              </div> 
            </div>
          </section>
         
          <section className="bg-transparent py-30">
            <div className="container mx-auto">
                {/* Fancy Text */}
                <div className="text-center mb-12">
                  <h3 className="text-xl font-bold font-questrial text-[28px] inline-flex items-center justify-center">
                      <span className="mr-2 text-gray-600">Trusted Over</span>
                      <span className="text-[#18bfa5]">+200</span>
                      <span className="ml-2 text-gray-600">Client</span>
                  </h3>
                </div> 

                {/* Image Carousel */}
                <ClientImages /> 
            </div>
          </section>
          <section>
             <AdvisorCards />  
          </section>



        </div>
      </div>
    </main>
  );
}
