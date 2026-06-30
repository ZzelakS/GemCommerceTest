import Hero from "@/components/Hero";
import NutritionSection from "@/components/NutritionSection";
import ImageTextSection from "@/components/ImageTextSection";

export default function HomePage() {
  return (
    <main className="bg-white">
      <Hero />
      <NutritionSection />
      <ImageTextSection
        heading="Improve overall gastrointestinal health for better nutrient absorption"
        body="Through rigorous scientific studies and consultations with veterinarians, we have created a breakthrough formula exclusively tailored to combat the health challenges prevalent in dogs. A staggering 91% of our customers have reported significant improvements in their dogs' health after incorporating our product into their diet."
        imageSrc="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=900&q=80"
        imageAlt="Two dogs eating from bowls"
        imageSide="left"
      />
      <ImageTextSection
        heading="Prebiotics nourish the beneficial gut bacteria, supporting digestive health"
        body="Our dog food formula contains carefully selected prebiotics that work in harmony with the gut microbiota, providing the necessary nutrients for the growth and maintenance of beneficial bacteria, ultimately supporting digestive health."
        imageSrc="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=900&q=80"
        imageAlt="Close up of dry dog food kibble"
        imageSide="right"
      />
    </main>
  );
}
