import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { RegistrationSection } from "@/components/sections/RegistrationSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <RegistrationSection />

      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">خدمات</h3>
              <p className="text-gray-400 max-w-sm">
                المنصة الرائدة في المنطقة لربط أصحاب المنازل بمزودي خدمات الصيانة الموثوقين.
              </p>
            </div>
            <div className="text-gray-400 md:text-left">
              <p>© {new Date().getFullYear()} خدمات. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
