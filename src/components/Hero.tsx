const Hero = () => {
  return (
    <section className="bg-hero-gradient text-white py-20 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          Welcome to Computer Science
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-95 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
          Empowering the next generation of innovators, developers, and technology leaders
          through cutting-edge education and research excellence at KL University.
        </p>
      </div>
    </section>
  );
};

export default Hero;
