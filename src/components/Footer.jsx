function Footer() {
  const sections = [
    {
      title: "Comprar e saber mais",
      links: [
        "iPhone 17 Pro",
        "iPhone 17 Pro Max",
        "Comprar Modelos",
        "Acessórios",
      ],
    },
    {
      title: "Especificações",
      links: ["Características Técnicas", "Câmera", "Bateria", "Display"],
    },
    {
      title: "Suporte",
      links: ["Suporte ao iPhone", "AppleCare+", "iOS 19", "Contato"],
    },
    {
      title: "Apple",
      links: ["Sobre a Apple", "Newsroom", "Privacidade", "Carreiras"],
    },
  ];

  const buttonLinks = ["Política de Privacidade", "Termos de Uso", "Vendas"];

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {sections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-3">{section.title}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.links.map((link, link_index) => (
                  <li
                    className="hover:text-white transition-all duration-200 cursor-pointer"
                    key={link_index}
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-full mx-auto text-sm text-gray-400 border-t border-gray-800 p-5 grid grid-cols-2">
        <div>
          <p>Copyright 2025 Apple Inc. Todos os direitos reservados.</p>
        </div>
        <div className="flex justify-end gap-4">
          {buttonLinks.map((btnLink, btnLink_index) => (
            <a
              className="hover:text-white transition-all duration-200 cursor-pointer"
              key={btnLink_index}
            >
              {btnLink}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
