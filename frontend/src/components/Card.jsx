import React from "react";

const Card = ({ title, description, icon }) => {
  return (
    <div className="card relative bg-linear-to-br from-gray-800 to-gray-900 
                    border-2 border-gray-700 rounded-2xl 
                    h-64 w-64 flex flex-col justify-center items-center 
                    text-center shadow-lg transition-transform duration-300 
                    hover:scale-105 hover:shadow-2xl hover:border-purple-500
                    hover:from-purple-600 hover:to-blue-500
                    p-6"> {/* Increased internal padding for more breathing space */}
      
      {/* Icon */}
      <div className="absolute top-4 right-4 text-5xl animate-bounce text-white">
        {icon}
      </div>

      {/* Card Body */}
      <div className="card-body mt-10 px-4"> {/* Increased top margin for spacing */}
        <h3 className="card-title text-2xl font-bold text-white mb-4">
          {title}
        </h3>
        <p className="text-sm text-gray-300 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-purple-400 via-pink-500 to-red-500 rounded-b-xl"></div>
    </div>
  );
};

export default Card;
