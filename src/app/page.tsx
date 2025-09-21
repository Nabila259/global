 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@riders.com" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-red-600 to-yellow-600 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Ride With Style 🏍️</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-100">
          Join our rider community for safe, fast, and thrilling adventures. Book your ride now and feel the road!
        </p>
        <a
          href="#services"
          className="bg-white text-red-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Explore Services
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Rider Services</h2>
          <p className="text-gray-600 mb-12">Fast, reliable, and adventurous riding experiences.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🏍️ Bike Rentals</h3>
              <p>Choose from a wide range of bikes for your next ride.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🚴 Cycling Tours</h3>
              <p>Enjoy guided cycling tours with beautiful scenic routes.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🛵 Delivery Riders</h3>
              <p>Fast and safe deliveries by our trusted riders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Riders Gallery */}
      <section id="gallery" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Riders In Action</h2>
          <p className="text-gray-600 mb-12">Some amazing moments captured on the road.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <img src="https://via.placeholder.com/300x200" alt="Rider 1" className="rounded-xl shadow" />
            <img src="https://via.placeholder.com/300x200" alt="Rider 2" className="rounded-xl shadow" />
            <img src="https://via.placeholder.com/300x200" alt="Rider 3" className="rounded-xl shadow" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are passionate riders dedicated to making every journey thrilling, safe, and memorable.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🚀 <h3 className="font-semibold mt-2">Fast Rides</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🛡️ <h3 className="font-semibold mt-2">Safety First</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🌍 <h3 className="font-semibold mt-2">Global Network</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-8">Ready for your next ride? Let’s connect!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@riders.com" className="text-red-600">info@riders.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-red-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-red-600 text-white py-3 px-6 rounded-full hover:bg-red-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Riders Community. All rights reserved.</p>
        <p>📧 info@riders.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
