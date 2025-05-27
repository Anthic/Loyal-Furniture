import React from "react";
import { Armchair, Sofa, Circle, Bed, Lamp } from "lucide-react";
import BannerImage from "../assets/banner.jpg";
const Banner = () => {
  const categories = [
    {
      id: 1,
      name: "Chair",
      icon: Armchair,
      itemCount: "200 Item Available",
      bgColor: "bg-white",
      textColor: "text-white",
      isActive: true,
    },
    {
      id: 2,
      name: "Sofa",
      icon: Sofa,
      itemCount: "240 Item Available",
      bgColor: "bg-white",
      textColor: "text-gray-800",
      isActive: false,
    },
    {
      id: 3,
      name: "Table",
      icon: Circle,
      itemCount: "140 Item Available",
      bgColor: "bg-white",
      textColor: "text-gray-800",
      isActive: false,
    },
    {
      id: 4,
      name: "Bed",
      icon: Bed,
      itemCount: "340 Item Available",
      bgColor: "bg-white",
      textColor: "text-gray-800",
      isActive: false,
    },
    {
      id: 5,
      name: "Decor",
      icon: Lamp,
      itemCount: "440 Item Available",
      bgColor: "bg-white",
      textColor: "text-gray-800",
      isActive: false,
    },
  ];
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${BannerImage})`,
        }}
      ></div>

      {/* Content Container */}
      <div className="absolute bottom-0 left-0 right-0 z-10  flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
        {/* Category Title */}
        <div className="text-center mb-6">
          <h2 className="text-md font-semibold  text-gray-800 mb-4">
            Category
          </h2>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 max-w-6xl w-full mb-2 relative z-20 mt-20">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.id}
                className="relative p-6 lg:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group bg-white hover:bg-[#380E4F] rounded-xl lg:rounded-3xl"
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="p-3 transition-all duration-300 bg-transparent">
                    <IconComponent
                      className="h-8 w-8 lg:h-10 lg:w-10 transition-all duration-300 text-[#380E4F] group-hover:text-white"
                    />
                  </div>
                </div>

                {/* Category Name */}
                <h3 className="text-xl lg:text-2xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300 text-[#380E4F] group-hover:text-white">
                  {category.name}
                </h3>

                {/* Item Count */}
                <p className="text-sm lg:text-base font-medium transition-all duration-300 text-gray-600 group-hover:text-white">
                  {category.itemCount}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Banner;
