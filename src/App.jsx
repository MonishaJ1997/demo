// App.jsx
import React from "react";

function App() {
  // Array of test images
  const testImages = [
    "/KIDS/about.png",
    "/KIDS/image2.jpg",
    "/KIDS/image3.jpg",
    "/KIDS/image4.jpg",
    "/KIDS/image5.jpg"
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8">
        Image Test Demo
      </h1>

      {/* Images Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full max-w-6xl">
        {testImages.map((img, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img
              src={img}
              alt={`Test ${index + 1}`}
              className="w-full h-48 md:h-60 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
