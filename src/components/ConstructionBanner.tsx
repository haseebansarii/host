
import { Construction } from "lucide-react";

const ConstructionBanner = () => {
  return (
    <section className="bg-[#403514] border-b border-border px-6 py-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center mb-2">
          <Construction className="w-6 h-6 text-[#E7B008] mr-2" />
          <h2 className="text-lg font-semibold text-[#E7B008]">Website Under Construction</h2>
        </div>
        <p className="text-[#E7B008]/80">
          We're working on an exciting new version of our site. Check back soon for updates!!
        </p>
      </div>
    </section>
  );
};

export default ConstructionBanner;
