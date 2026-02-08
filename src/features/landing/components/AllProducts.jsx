import { Plus, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { getProducts } from "../../../services/product.services";

const AllProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section id="features" className="py-20 px-6 md:px-12 lg:px-24 bg-white">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            All Product
          </h2>
          <p className="text-gray-500 leading-relaxed">
            The products we provide only for you as our service are selected
            from the best products with number 1 quality in the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-[250px] flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <button className="absolute bottom-4 right-4 bg-gray-900 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-brand-primary">
                  <Plus size={20} />
                </button>
              </div>

              <h3 className="font-bold text-gray-900 text-lg mb-1 truncate">
                {product.title}
              </h3>
              <div className="flex items-center gap-3">
                {product.price_after_discount ? (
                  <>
                    <span className="font-semibold text-gray-900">
                      ${product.price_after_discount}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ${product.price}
                    </span>
                  </>
                ) : (
                  <span className="font-semibold text-gray-900">
                    ${product.price}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center mt-12 gap-4">
          <button className="p-2 rounded-full border border-gray-200 text-gray-400 hover:border-gray-900 hover:text-gray-900 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          </div>
          <button className="p-2 rounded-full border border-gray-200 text-gray-400 hover:border-gray-900 hover:text-gray-900 transition-colors">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AllProducts;
