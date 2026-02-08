import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchTestimonialData } from "../../../services/testimonial.services";

const Testimonials = () => {
  const [testimonialData, setTestimonialData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonialData.length - 1 : prevIndex - 1,
    );
  };

  useEffect(() => {
    const getTestimonialData = async () => {
      try {
        const data = await fetchTestimonialData();
        setTestimonialData(data);
      } catch (error) {
        console.log("Error fetching testimonial data: ", error);
      }
    };
    getTestimonialData();
  }, []);

  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              What People Are Saying About Us
            </h2>

            {testimonialData.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    <img
                      src={testimonialData[currentIndex].image}
                      alt={testimonialData[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      {testimonialData[currentIndex].name}
                    </h4>
                    <p className="text-gray-500 text-sm">
                      {testimonialData[currentIndex].title}
                    </p>
                  </div>
                </div>

                <p className="text-gray-500 italic leading-relaxed">
                  "{testimonialData[currentIndex].message}"
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full border border-gray-200 text-gray-400 hover:border-gray-900 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="bg-brand-dark text-white p-3 rounded-full hover:bg-gray-800 transition-colors"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="relative rounded-lg overflow-hidden h-[300px] md:h-[400px]">
              <img
                src="/images/furniture.jpg"
                alt="Modern living room interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
