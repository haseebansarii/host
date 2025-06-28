
import React from 'react';

const ContentBlocks = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Historical Sites</h3>
            <p className="text-muted-foreground">
              Visit legendary locations with rich histories and unexplained phenomena.
            </p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Expert Guides</h3>
            <p className="text-muted-foreground">
              Learn from experienced paranormal investigators and historians.
            </p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Custom Tours</h3>
            <p className="text-muted-foreground">
              Tailored experiences based on your interests and comfort level.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentBlocks;
