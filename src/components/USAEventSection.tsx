
import React from 'react';

const USAEventSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">USA Events</h2>
          <p className="text-xl text-muted-foreground">
            Discover America's most haunted and mysterious locations
          </p>
        </div>
        <div className="bg-card p-8 rounded-lg border border-border">
          <h3 className="text-2xl font-bold mb-4 text-foreground">Coming Soon</h3>
          <p className="text-muted-foreground mb-6">
            From historic battlefields to abandoned asylums, we're curating 
            unforgettable paranormal experiences across the United States.
          </p>
          <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Join Interest List
          </button>
        </div>
      </div>
    </section>
  );
};

export default USAEventSection;
