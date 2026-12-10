import { useState } from "react";

function Colors() {
  const colors = [
    {
      id: "blue",
      name: "Titânio Azul",
      image: "/img/iphone-blue.jpg",
      colorClass: "bg-blue-500",
    },
    {
      id: "silver",
      name: "Titânio Natural",
      image: "/img/iphone-silver.jpg",
      colorClass: "bg-gray-300",
    },
    {
      id: "orange",
      name: "Titânio Laranja",
      image: "/img/iphone-orange.jpg",
      colorClass: "bg-orange-500",
    },
  ];

  const models = [
    {
      name: "Pro Max",
      screen: "6.9 polegadas",
      storage: "256Gb, 512Gb ou 1Tb",
      battery: "33h de vídeo",
      weight: "221g",
    },
    {
      name: "Pro",
      screen: "6.3 polegadas",
      storage: "128Gb, 256Gb ou 512Gb",
      battery: "29h de vídeo",
      weight: "199g",
    },
  ];

  const [selectedColor, setSelectedColor] = useState("blue");

  return (
    <section id="colors" className="bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl mb:text-6xl font-bold mb-4">
            Escolha sua cor
          </h2>
          <p className="text-xl text-gray-400">
            Três acabamentos em titânio lindos
          </p>
        </div>
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-3xl">
            <div className="relative flex items-center justify-center min-h-125">
              <img
                src={colors.find((item) => item.id == selectedColor).image}
                alt="iphone 17"
                className="max-w-full max-h-150 mx-auto transition-all duration-105"
              />
            </div>
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <div className="px-8 py-4 rounded-full backdrop-blur-md bg-black/20 inline-block">
                <h3 className="text-2xl font-semibold">
                  {colors.find((item) => item.id == selectedColor).name}
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-full mx-auto flex justify-center items-center gap-4">
          {colors.map((color) => (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`${color.colorClass} relative w-20 h-20 m-4 rounded-full cursor-pointer transition-all duration-150 border-4 ${
                selectedColor === color.id
                  ? "border-white scale-130"
                  : "border-gray-600 opacity-80 hover:scale-115"
              }`}
            >
              <div
                className={`absolute left-1/2 top-full mt-5 -translate-x-1/2 w-3 h-3 bg-white rounded-full ${
                  selectedColor === color.id ? "opacity-100" : "opacity-0"
                }`}
              ></div>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-6 max-w-full mx-auto mt-35">
          {models.map((modelo, index) => (
            <div
              key={index}
              className="border-gray-800 border-1 rounded-4xl p-15 backdrop-blur-md bg-gradient-to-br from-gray-900 to-transparent cursor-pointer hover:ring-1 hover:scale-103 transition-all duration-600"
            >
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-3xl font-bold mb-3">{modelo.name}</h3>
              <p className="font-semibold mb-2 text-gray-400">
                {modelo.screen}
              </p>
              <ul className="list-disc ml-4">
                <li>{modelo.storage}</li>
                <li>{modelo.battery}</li>
                <li>{modelo.weight}</li>
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <button className="bg-blue-700 hover:bg-blue-600 cursor-pointer p-3 px-4 rounded-4xl hover:scale-103 transition-all duration-300 mb-5 shadow-md shadow-blue-500/50">
            Compre agora à partir de R$ 9.799,90
          </button>
          <p>Ou em até 12x de R$ 979,99 sem juros</p>
        </div>
      </div>
    </section>
  );
}

export default Colors;
