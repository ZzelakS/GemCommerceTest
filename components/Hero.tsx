import { FeatureItem } from "@/types/content";
import FeatureCard from "./FeatureCard";
import CtaButton from "./CtaButton";

const leftFeatures: FeatureItem[] = [
  {
    id: "real-food",
    icon: "🥩",
    title: "Real Food",
    description: "Wholesome recipes for dogs with real meat and veggies.",
  },
  {
    id: "premium-ingredient",
    icon: "🌾",
    title: "Premium Ingredient",
    description: "Elevating pet care with unmatched safety and quality.",
  },
];

const rightFeatures: FeatureItem[] = [
  {
    id: "made-fresh",
    icon: "🧊",
    title: "Made Fresh",
    description: "We prioritize maintaining the integrity of whole foods and nutrition.",
  },
  {
    id: "vet-developed",
    icon: "🩺",
    title: "Vet Developed",
    description: "We raise the bar for dog nutrition, surpassing industry expectations.",
  },
];

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
      <h1 className="text-center text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
        What makes us different
        <br />
        makes them stronger
      </h1>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-10 items-center">
        {/* Left feature column */}
        <div className="flex flex-col gap-10 order-2 md:order-1">
          {leftFeatures.map((f) => (
            <FeatureCard key={f.id} feature={f} />
          ))}
        </div>

        {/* Split bowl image (real food vs. kibble) */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-gray-100 shadow-sm">
            {/* Left half: raw/real ingredients */}
            <div className="absolute inset-0 w-1/2 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1604497181015-76590d828b75?q=80&w=3542&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Real meat and vegetable ingredients"
                className="w-[200%] h-full object-cover"
              />
            </div>
            {/* Right half: kibble */}
            <div className="absolute inset-0 left-1/2 w-1/2 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&q=80"
                alt="Dry kibble dog food"
                className="w-[200%] h-full object-cover "
              />
            </div>
            <div className="absolute inset-y-0 left-1/2 w-[2px] bg-white/70" />
          </div>
        </div>

        {/* Right feature column */}
        <div className="flex flex-col gap-10 order-3">
          {rightFeatures.map((f) => (
            <FeatureCard key={f.id} feature={f} align="right" />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center mt-10 gap-3">
        <CtaButton className="sm:px-10">Get your dog&apos;s healthy meal today!</CtaButton>
        <p className="text-xs text-gray-400 flex items-center gap-2">
          <span> 30-day money back guarantee</span>
          <span className="text-gray-300">|</span>
          <img
  src="/payment-methods.png"
  alt="Accepted payment methods: PayPal, Visa, Mastercard, Apple Pay, Google Pay"
  className="h-14 w-auto"
/>
        </p>
      </div>
    </section>
  );
}
