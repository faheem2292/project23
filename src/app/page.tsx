"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 scroll-smooth">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-md z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-extrabold text-red-600">FoodieHub</h1>
          <nav className="space-x-6">
            <a href="#home" className="hover:text-red-600">Home</a>
            <a href="#about" className="hover:text-red-600">About</a>
            <a href="#menu" className="hover:text-red-600">Menu</a>
            <a href="#contact" className="hover:text-red-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center px-6 pt-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="bg-black bg-opacity-50 p-8 rounded-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Welcome to FoodieHub
          </h2>
          <p className="max-w-2xl text-lg text-gray-200 mb-8">
            Delicious meals made with love. Taste the difference today.
          </p>
          <a
            href="#menu"
            className="px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition"
          >
            Explore Menu
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6 py-20 items-center">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
          alt="About Us"
          className="rounded-xl shadow-lg"
        />
        <div>
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 mb-4">
            At FoodieHub, we believe that food is more than just a meal — it’s an
            experience. Our chefs craft each dish with fresh ingredients,
            traditional recipes, and a touch of love.
          </p>
          <p className="text-gray-600">
            Whether you’re craving a juicy burger, a fresh salad, or a fine-dining
            experience, we’ve got you covered.
          </p>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="bg-gray-100 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Our Menu</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://plus.unsplash.com/premium_photo-1684923609954-e8f7cb7eb3b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q2xhc3NpYyUyMEJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D"
                alt="Burger"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Classic Burger</h3>
                <p className="text-gray-600 mb-2">
                  Juicy beef patty with fresh lettuce, tomato, and cheese.
                </p>
                <p className="font-bold text-red-600">$12</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80"
                alt="Pizza"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Cheese Pizza</h3>
                <p className="text-gray-600 mb-2">
                  Wood-fired pizza topped with mozzarella and fresh herbs.
                </p>
                <p className="font-bold text-red-600">$15</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80"
                alt="Pasta"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Creamy Pasta</h3>
                <p className="text-gray-600 mb-2">
                  Pasta tossed in a creamy garlic parmesan sauce.
                </p>
                <p className="font-bold text-red-600">$14</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-6">
            Have a question or want to make a reservation? Reach out to us!
          </p>
          <form className="grid gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 border rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 border rounded-lg w-full"
            />
            <textarea
              placeholder="Your Message"
              className="p-3 border rounded-lg w-full"
              rows={4}
            ></textarea>
            <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        <p>© 2025 FoodieHub. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
