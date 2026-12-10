function Highlights() {
  const camera_specs = [
    {
      title: "48MP",
      sub_title: "Principal",
      desc: "Sensor quad-pixel com foco automático",
      color: "text-blue-600",
    },
    {
      title: "12MP",
      sub_title: "Ultra Wide",
      desc: "Campo de visão de 120° com modo noturno",
      color: "text-orange-600",
    },
    {
      title: "12MP",
      sub_title: "Telefoto 5x",
      desc: "Zoom óptico de 5x com estabilização",
      color: "text-blue-600",
    },
  ];

  const lista_performance = [
    { title: "CPU 20% mais rápida" },
    { title: "GPU 25% mais eficiente" },
    { title: "Neural Engine com 16 núcleos" },
    { title: "Ray Tracing acelerado por Hardware" },
  ];
  return (
    <section className="bg-black py-20 px-6" id="design">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Design Revolucionário</h2>
          <p className="text-xl text-gray-400">
            Cada detalhe foi pensado para criar a melhor experiência
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2x mb-4"
              src="/img/titanium-design.jpg"
              alt="iphone-titanium"
            ></img>
            <h3 className="font-bold mb-2 text-3xl">Titânio Premium</h3>
            <p className="text-gray-300">
              Estrutura em titânio de grau aeroespacial. O smartphone mais forte
              e leve.
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2x mb-4"
              src="/img/ios-features.jpg"
              alt="ios 26"
            ></img>
            <h3 className="font-bold mb-2 text-3xl">IOS 26</h3>
            <p className="text-gray-300">
              O sistema operacional mais avançado do mundo com IA integrada.
            </p>
          </div>
        </div>

        <div className="bg-gray-900 rounded-3xl p-12 mb-16" id="performance">
          <h3 className="text-4xl font-bold mb-5 text-gradient">A18 PRO</h3>
          <p className="text-gray-300 mb-5">
            O chip mais poderoso em um smartphone
          </p>
          <img
            className="w-full rounded-2x mb-5"
            src="/img/chip-a18-pro.jpg"
            alt="chip a18"
          ></img>
          <ul className="space-y-3 text-gray-300 list-disc ml-3">
            {lista_performance.map((item, performance_index) => (
              <li key={performance_index}>{item.title}</li>
            ))}
          </ul>
        </div>
        <div id="camera">
          <h3 className="text-4xl font-bold mb-10">
            Sistema de câmera Pro avançado
          </h3>
          <div className="grid grid-cols-3 gap-6">
            {camera_specs.map((camera_spec, camera_index) => (
              <div
                className="bg-gray-900 rounded-2xl p-8 hover:scale-105 transition-all duration-200"
                key={camera_index}
              >
                <div className={`${camera_spec.color} text-4xl font-bold mb-4`}>
                  {camera_spec.title}
                </div>
                <h4 className="text-xl font-semibold mb-2">
                  {camera_spec.sub_title}
                </h4>
                <p className="text-gray-400">{camera_spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlights;
