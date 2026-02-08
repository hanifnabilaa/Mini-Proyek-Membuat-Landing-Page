import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchCategoryData } from "../../../services/category.services";

const NewArrivals = () => {
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    const getCategoryData = async () => {
      try {
        const data = await fetchCategoryData();
        setCategoryData(data);
      } catch (error) {
        console.log("Error fetching category data: ", error);
      }
    };
    getCategoryData();
  }, []);

  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-1/4 flex flex-col justify-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              New In <br /> Store Now
            </h2>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed">
              Get the latest items immediately with promo prices
            </p>
            <a
              href="#"
              className="flex items-center gap-2 text-gray-900 font-medium hover:underline decoration-1 underline-offset-4 group"
            >
              Check All
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="w-full lg:w-3/4">
            <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide snap-x">
              {categoryData.map((product) => (
                <div
                  key={product.id}
                  className="relative group overflow-hidden rounded-xl h-[300px] md:h-[400px] min-w-[240px] md:min-w-[280px] shrink-0 snap-center"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-bold text-xl drop-shadow-md whitespace-nowrap">
                    {product.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
