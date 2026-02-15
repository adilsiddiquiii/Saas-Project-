import Button from "../ui/Button";
import bgImage from "../../assets/hero-bg.png";
import dashboardImg from "../../assets/below.png";

const Hero = () => {
  return (
    <section className="relative min-h-[700px] overflow-visible">
      {/* Background Image */}
      <img
        src={bgImage}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#02040a]/60" />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #1f2937 1px, transparent 1px)",
          backgroundSize: "120px 100%",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center pt-40 px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Beautiful Landing Page <br />
          Design for You
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mb-8">
          A good design is not only aesthetically pleasing, but also functional.
          It should be able to solve the problem
        </p>

        <Button size="lg">Download Template</Button>
      </div>

      {/* Dashboard Preview (Half Overlapping) */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[-120px] z-30">
        <img
          src={dashboardImg}
          alt="dashboard"
          className="w-[700px] max-w-[92vw] drop-shadow-2xl"
        />
      </div>
    </section>
  );
};

export default Hero;
