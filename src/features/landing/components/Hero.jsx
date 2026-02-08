import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchHeroData } from "../../../services/hero.services";
import StatisticsCard from "./StatisticsCard";

const Hero = () => {
  const [heroData, setHeroData] = useState([]);

  useEffect(() => {
    const getHeroData = async () => {
      try {
        const data = await fetchHeroData();
        setHeroData(data);
      } catch (error) {
        console.error("Error fetching hero data:", error);
      }
    };
    getHeroData();
  }, []);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${heroData.banner}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-white to-transparent z-10" />
      </div>

      <nav className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12 lg:px-24">
        <div className="flex items-center gap-12">
          <h1 className="text-2xl font-bold text-white uppercase tracking-wider">
            FurniShop
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>

        <button className="md:hidden p-2">
          <Menu size={24} />
        </button>
      </nav>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center -mt-40 md:-mt-40">
        <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-4xl">
          {heroData.title}
        </h2>

        <p className="mt-6 text-base md:text-lg text-gray-200 max-w-xl mx-auto leading-relaxed">
          {heroData.description}
        </p>

        <button className="mt-10 px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-medium rounded-full hover:bg-white/20 transition-all duration-300">
          Shop Now
        </button>
      </div>

      <StatisticsCard />
    </section>
  );
};

export default Hero;
