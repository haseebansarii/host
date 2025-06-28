
import React from 'react';

interface TasmaniaInterestFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const TasmaniaInterestForm: React.FC<TasmaniaInterestFormProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card p-6 rounded-lg max-w-md w-full border border-border">
        <h3 className="text-2xl font-bold mb-4 text-foreground">Tasmania Interest Form</h3>
        <p className="text-muted-foreground mb-6">
          Get notified when Tasmania events become available.
        </p>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full p-3 border border-border rounded-lg bg-background text-foreground"
          />
          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Subscribe
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-border text-foreground px-4 py-2 rounded-lg hover:bg-accent transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TasmaniaInterestForm;
