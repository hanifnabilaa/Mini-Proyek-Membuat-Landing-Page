import { useEffect, useState } from "react";
import { fetchFurnitureData } from "../../../services/furniture.services";

const StatisticsCard = () => {
  const [furnitureData, setFurnitureData] = useState([]);

  useEffect(() => {
    const getFurnitureData = async () => {
      try {
        const data = await fetchFurnitureData();
        console.log(data);
        setFurnitureData(data);
      } catch (error) {
        console.log("Error fetching Furniture Data: ", error);
      }
    };
    getFurnitureData();
  }, []);

  return (
    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-[90%] md:w-auto md:min-w-[800px] z-20">
      <div className="bg-brand-primary rounded-3xl p-8 md:p-10 shadow-2xl">
        <div className="grid grid-cols-2 md:flex md:flex-row justify-between items-center gap-y-8 gap-x-4 md:gap-4 text-white">
          <div className="flex flex-col items-center flex-1 text-center md:border-r md:border-white/20 last:border-0 md:px-4 w-full md:w-auto">
            <span className="text-3xl font-bold">
              {furnitureData.experience}
            </span>
            <span className="text-xs uppercase tracking-wider opacity-80 mt-1">
              Year Experience
            </span>
          </div>

          <div className="flex flex-col items-center flex-1 text-center md:border-r md:border-white/20 last:border-0 md:px-4 w-full md:w-auto">
            <span className="text-3xl font-bold">{furnitureData.country}</span>
            <span className="text-xs uppercase tracking-wider opacity-80 mt-1">
              Opened in the country
            </span>
          </div>

          <div className="flex flex-col items-center flex-1 text-center md:border-r md:border-white/20 last:border-0 md:px-4 w-full md:w-auto">
            <span className="text-3xl font-bold">{furnitureData.sold}</span>
            <span className="text-xs uppercase tracking-wider opacity-80 mt-1">
              Furniture sold
            </span>
          </div>

          <div className="flex flex-col items-center flex-1 text-center w-full md:w-auto">
            <span className="text-3xl font-bold">{furnitureData.variant}</span>
            <span className="text-xs uppercase tracking-wider opacity-80 mt-1">
              Variant Furniture
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsCard;
