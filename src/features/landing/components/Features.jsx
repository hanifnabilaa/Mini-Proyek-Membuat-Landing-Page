import { CheckCircle2 } from "lucide-react";
const Features = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-12 lg:px-24 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              We Create Your Home <br /> More Aesthetic
            </h2>

            <p className="text-gray-500 leading-relaxed">
              Furnitre power is a software as services for multipurpose business
              management system, especially for them who are running two or more
              business.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <CheckCircle2
                    className="text-gray-900"
                    size={24}
                    fill="black"
                    color="white"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Valuation Services
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Sometimes features require a short description. This can be
                    detailed description
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <CheckCircle2
                    className="text-gray-900"
                    size={24}
                    fill="black"
                    color="white"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Development of Furniture Models
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Sometimes features require a short description. This can be
                    detailed description
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="relative overflow-hidden shadow-xl">
              <img
                src="/images/features.jpg"
                alt="Modern aesthetics living room"
                className="w-full h-[400px] md:h-[500px] object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
