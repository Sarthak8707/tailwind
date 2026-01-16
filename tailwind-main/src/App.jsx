export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navbar */}
      <div className="flex justify-between px-6 py-8 items-center">
        <div className="ml-5 text-2xl font-bold">Aura</div>
        <div className="flex gap-6">
          <a href="#" className="hover:opacity-80">Products</a>
          <a href="#" className="hover:opacity-80">About</a>
          <a href="#" className="hover:opacity-80">Contact</a>
        </div>
      </div>
      {/* Hero Section */}
      <div className="items-center flex flex-col py-30 text-center">
        <h1 className="text-5xl font-extrabold max-w-xl">Minimum Design, crafted for </h1>
        <br></br>
        <h1 className="text-5xl font-medium max-w-xl mb-10">Maximum Impact</h1>
        <p>Designed for modern living. Timeless, classy and vibrant.</p>

        <button className="mt-10 bg-white text-black py-3 px-8 rounded-sm hover:opacity-85 font-serif">Shop Now</button>
      </div>
      
      {/* Main components */}
      <div className=" flex flex-col gap-10">
        <h1 className="text-center text-5xl font-bold text-gray-200">What we offer</h1>
        <section className="grid grid-cols-3 p-10 gap-6 ml-10">
        <div className="h-20 w-80 bg-blue-100 text-blue-950 p-6 mb-10">Feature 1</div>
        <div className="h-20 w-80 bg-blue-100 text-blue-950 p-6 mb-10">Feature 2</div>
        <div className="h-20 w-80 bg-blue-100 text-blue-950 p-6 mb-10">Feature 3</div>
        <div className="h-20 w-80 bg-blue-100 text-blue-950 p-6 mb-10">Feature 4</div>
        <div className="h-20 w-80 bg-blue-100 text-blue-950 p-6 mb-10">Feature 5</div>
        <div className="h-20 w-80 bg-blue-100 text-blue-950 p-6 mb-10">Feature 6</div>

      </section>
      </div>
    </div>
  );
}
