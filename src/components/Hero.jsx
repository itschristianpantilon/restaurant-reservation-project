import React from "react";


const Hero = () => {
  return (
    <section id="home" className={`w-full flex md:flex-row flex-col sm:py-44 py-6 items-center justify-start`}>
      
      <div className="flex text-white flex-col">
        
          <h3 className="text-xl font-poppins">WIDE OPTION OF CHOICE</h3>
          <h1 className="text-7xl font-semibold py-2">Delicious Recipes</h1>
          <p className="w-1/2 flex-wrap text-lg leading-8">Discover a world of mouthwatering flavors with our carefully crafted recipes, made from the freshest ingredients to delight your taste buds.</p>
            <a href="#menu">

              <button className="bg-orange-500 py-4 my-6 w-1/6 font-bold">Check Our Menu</button>

            </a>
        
      </div>
    </section>
  );
};

export default Hero;
