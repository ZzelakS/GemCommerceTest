import { FeatureItem } from "@/types/content";

interface FeatureCardProps {
  feature: FeatureItem;
  align?: "left" | "right";
}

/**
 * Small icon + title + description block. There are four of these
 * arranged around the hero image (two on the left, two on the right).
 */
export default function FeatureCard({ feature, align = "left" }: FeatureCardProps) {
  return (
    <div className={`flex gap-3 ${align === "right" ? "text-left" : "text-left"}`}>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-lg">
        {feature.icon}
      </div>
      <div>
        <h3 className="font-semibold text-sm text-gray-900">{feature.title}</h3>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed max-w-[200px]">
          {feature.description}
        </p>
      </div>
    </div>
  );
}
