function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">
      <img
        className="absolute inset-0 w-full h-full object-cover object-top pt-20 z-0"
        src="/img/hero.jpg"
      ></img>
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/70"></div>
      <a
        href="#resume"
        className="absolute bottom-8 left-1/2 z-10 animate-bounce cursor-pointer"
        aria-label="Ir para a seção Resume"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </a>
    </section>
  );
}

export default Hero;
