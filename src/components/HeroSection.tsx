
const HeroSection = () => {
  return (
    <section className="relative px-6 py-20 md:py-32 overflow-hidden">
      {/* Shimmer background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#403514]/10 to-transparent animate-shimmer"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#E7B008]/5 via-transparent to-[#403514]/5 animate-pulse"></div>
      
      <div className="max-w-6xl mx-auto text-center animate-fade-in-up relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
          Paranormal Holiday
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto">
          Your invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
