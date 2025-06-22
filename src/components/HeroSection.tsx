
const HeroSection = () => {
  return (
    <section className="relative px-6 py-20 md:py-32 overflow-hidden">
      {/* Enhanced shimmer background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#403514]/30 to-transparent animate-shimmer"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#E7B008]/15 via-transparent to-[#403514]/15 animate-pulse"></div>
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#E7B008]/10 to-transparent animate-shimmer" style={{ animationDelay: '1s' }}></div>
      
      <div className="max-w-6xl mx-auto text-center animate-fade-in-up relative z-10">
        <div className="relative mb-8">
          {/* Main heading with bold, paranormal styling and mobile optimization */}
          <h1 className="relative text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black mb-6 text-foreground tracking-tight leading-none">
            <span className="relative inline-block">
              <span className="absolute inset-0 text-[#403514]/30 blur-sm transform translate-x-2 translate-y-2">
                PARANORMAL
              </span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-b from-foreground via-foreground to-muted-foreground">
                PARANORMAL
              </span>
            </span>
            <br />
            <span className="relative inline-block">
              <span className="absolute inset-0 text-[#E7B008]/40 blur-sm transform -translate-x-1 translate-y-1">
                HOLIDAY
              </span>
              {/* Knockout/Hollow effect for HOLIDAY */}
              <span className="relative text-transparent bg-clip-text bg-gradient-to-b from-[#E7B008] via-[#E7B008] to-[#403514] [-webkit-text-stroke:2px_#E7B008] [text-stroke:2px_#E7B008] sm:[-webkit-text-stroke:3px_#E7B008] sm:[text-stroke:3px_#E7B008]">
                HOLIDAY
              </span>
            </span>
          </h1>
          
          {/* Ghostly overlay effect */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-4 left-4 w-full h-full text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-[#403514]/10 blur-md animate-pulse">
              PARANORMAL HOLIDAY
            </div>
          </div>
        </div>
        
        {/* Smaller subtext for better hierarchy */}
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed px-4">
          Your invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
