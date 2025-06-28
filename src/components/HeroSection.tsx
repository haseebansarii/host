
import React from 'react';

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 text-foreground">
          Paranormal Holiday
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-3xl mx-auto">
          Custom travel experiences to historical and unexplained locations. 
          Paranormal investigations and historical site visits with expert guides.
        </p>
        <div className="space-x-4">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors">
            Explore Events
          </button>
          <button className="border border-border text-foreground px-8 py-3 rounded-lg text-lg font-semibold hover:bg-accent transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
