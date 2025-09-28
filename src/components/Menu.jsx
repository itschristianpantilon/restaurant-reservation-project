import React from 'react'
import { useState } from "react";
import {  beancurdroll, beefbrisketnoodles, beefcurry, beeftripericetoppings, bg1, bonsassortedcoldcuts, braisedbeefbrisketrice, bucchi, dumplingsANDricetoppings, halohalo, pancitcanton, pancitsotanghon, shreddedchickennoodlesoup, siaolongpao, siomai, steamedbeeftriperice, sweetandsourpork, whitechickenrice, wontonnoodles,} from '../assets/index'

const menuCategories = ["All Menu", "Breakfast", "Lunch", "Dinner", "Buffet"];

const menuItems = [
  { img: beancurdroll, name: "Bean Curdroll", price: 120, category: "Breakfast", description: "A savory roll made from bean curd sheets filled with minced meat and vegetables." },
  { img: beefbrisketnoodles, name: "Beef Brisket Noodles", price: 150, category: "Breakfast", description: "Tender beef brisket served over a bowl of warm, flavorful noodles." },
  { img: beefcurry, name: "Beef Curry", price: 150, category: "Lunch", description: "Slow-cooked beef in a rich and mildly spicy curry sauce." },
  { img: beeftripericetoppings, name: "Beef Tripe Rice Toppings", price: 199, category: "Lunch", description: "Stewed beef tripe served over steamed rice with a savory sauce." },
  { img: bonsassortedcoldcuts, name: "Bons Assorted Cold Cuts", price: 299, category: "Buffet", description: "A platter of assorted cold meats, perfect for sharing." },
  { img: braisedbeefbrisketrice, name: "Braised Beef Brisket Rice", price: 120, category: "Dinner" , description: "Braised beef brisket served with fragrant steamed rice." },
  { img: bucchi, name: "Bucci", price: 45, category: "Breakfast", description: "Golden fried rice balls filled with sweet red bean paste." },
  { img: dumplingsANDricetoppings, name: "Dumplings & Rice Toppings", price: 399, category: "Buffet", description: "Juicy dumplings paired with fluffy rice and flavorful toppings." },
  { img: halohalo, name: "Halo Halo", price: 45, category: "All Menu", description: "A famous Filipino dessert with crushed ice, milk, fruits, and sweet beans." },
  { img: pancitcanton, name: "Pancit Canton", price: 240, category: "Dinner", description: "Stir-fried egg noodles with vegetables, pork, and shrimp." },
  { img: pancitsotanghon, name: "Pancit Sotanghon", price: 250, category: "Dinner", description: "Glass noodles stir-fried with chicken, mushrooms, and vegetables." },
  { img: shreddedchickennoodlesoup, name: "Shredded Chicken Noodle Soup", price: 99, category: "Breakfast", description: "Comforting soup with tender shredded chicken and soft noodles." },
  { img: siaolongpao, name: "Siao Long Pao", price: 89, category: "Breakfast", description: "Steamed dumplings filled with juicy pork and flavorful broth inside." },
  { img: siomai, name: "Siomai", price: 40, category: "Breakfast", description: "Steamed pork and shrimp dumplings, a classic dim sum favorite." },
  { img: steamedbeeftriperice, name: "Steamed Beef Tripe Rice", price: 120, category: "Lunch", description: "Soft beef tripe delicately steamed and served over rice." },
  { img: sweetandsourpork, name: "Sweet and Sour Pork", price: 240, category: "Lunch", description: "Crispy pork tossed in a tangy and sweet sauce with bell peppers." },
  { img: whitechickenrice, name: "White Chicken Rice", price: 150, category: "Dinner", description: "Poached tender chicken served with seasoned rice and ginger sauce." },
  { img: wontonnoodles, name: "Wonton Noodles", price: 199, category: "Buffet", description: "Delicate wontons and noodles in a light and savory broth." },
];


function Menu() {

  const [activeCategory, setActiveCategory] = useState("All Menu");

  // Filter menu items based on selected category
  const filteredMenu =
    activeCategory === "All Menu"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);


  return (
      <div className="min-h-screen py-8" id='menu'>
        <div className="max-w-7xl mx-auto bg-white p-6 rounded-lg ">
          <h2 className="text-3xl font-bold text-center mb-4">What kind of Foods we serve for you</h2>
          <p className="text-center text-gray-600 mb-6">Who are in extreme love with eco-friendly system.</p>

          {/* Categories */}
          <div className="flex justify-center mb-6 flex-wrap">
            {menuCategories.map((category) => (
              <button
                key={category}
                className={`px-10 py-5 font-semibold transition duration-300 ${
                  activeCategory === category ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="grid md:grid-cols-2 gap-4 h-[60vh] overflow-y-scroll">
            {filteredMenu.length > 0 ? (
              filteredMenu.map((item, index) => (
                <div key={index} className="flex p-4 bg-gray-100 h-auto border rounded-lg shadow">
                  <div className='border mr-4 max-w-[200px] max-h-[150px] flex justify-center '>
                    <img src={item.img} 
                      alt="menuIcon" 
                      className='w-full object-cover rounded-lg'
                      />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <p className="text-gray-600">{item.description}</p>
                    <p className="text-orange-500 font-bold text-lg mt-2">₱{item.price}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-600 col-span-2">No items available for this category.</p>
            )}
          </div>
        </div>
    </div>
  );

}

export default Menu
