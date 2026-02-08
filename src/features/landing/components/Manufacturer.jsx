const Manufacturer = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              The Best Furniture <br /> Manufacturer Of Your Choice
            </h2>

            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
              Furnitre power is a software as services for multipurpose business
              management system, especially for them who are running two or more
              business exploree the future Furnitre power is a software as
              services \
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="relative rounded-lg overflow-hidden shadow-lg">
              <img
                src="/images/manufacturer.png"
                alt="Modern minimalist kitchen interior"
                className="w-full h-[300px] md:h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manufacturer;
