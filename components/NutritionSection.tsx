import { StatItem } from "@/types/content";
import CtaButton from "./CtaButton";

const stats: StatItem[] = [
  {
    id: "stat-97",
    value: "97%",
    description:
      "Dogs choose our dog food over leading brands because of its real functional ingredients and delicious flavor.",
  },
  {
    id: "stat-84",
    value: "84%",
    description:
      "Our dog food provides superior nutrition and a patented probiotic for optimal nutrient absorption.",
  },
  {
    id: "stat-92",
    value: "92%",
    description:
      "Our dog food's high protein and fat digestibility contribute to ideal stool quality.",
  },
];

export default function NutritionSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 leading-snug">
            Nutrition is the foundation for longer, healthier lives in dogs.
          </h2>
          <p className="text-sm text-gray-500 mt-4 leading-relaxed">
            Invest in your dog&apos;s future with our scientifically formulated superfood-powered
            supplements. Give them the nutrition they deserve and watch them thrive with vitality,
            energy, and the joy of a longer, healthier life.
          </p>

          <h3 className="text-sm font-semibold text-gray-800 mt-8 mb-2">Key Points:</h3>
          <div className="divide-y divide-gray-200 border-t border-gray-200">
            {stats.map((stat) => (
              <div key={stat.id} className="flex items-center gap-5 py-4">
                <span className="text-2xl font-bold text-[#e8784a] w-16 shrink-0">
                  {stat.value}
                </span>
                <p className="text-xs text-gray-500 leading-relaxed">{stat.description}</p>
              </div>
            ))}
          </div>

          <CtaButton className="mt-6">Give your furry friend the gift of wholesome nutrition</CtaButton>
        </div>

        <div className="rounded-xl overflow-hidden shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=900&q=80"
            alt="Happy dog next to dog food packaging"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
