import { Layout } from "@/components/layout/Layout";
import { EntryHero } from "@/components/home/EntryHero";
import { SleepSections } from "@/components/home/SleepSections";
import { TrustSection } from "@/components/home/TrustSection";

const Index = () => {
  return (
    <Layout>
      <EntryHero />
      <SleepSections />
      <TrustSection />
    </Layout>
  );
};

export default Index;
