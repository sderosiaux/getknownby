import { CtaBand } from "@/components/editorial/cta-band";
import { DemoStage } from "@/components/editorial/demo-stage";
import { HeroCover } from "@/components/editorial/hero-cover";
import { ProblemSplit } from "@/components/editorial/problem-split";
import { QuoteBand } from "@/components/editorial/quote-band";
import { RewardsBand } from "@/components/editorial/rewards-band";
import { Differentiation } from "@/components/differentiation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HowItWorks } from "@/components/how-it-works";
import { InfluenceGraph } from "@/components/influence-graph";
import { Integrations } from "@/components/integrations";
import { Measurement } from "@/components/measurement";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroCover />
        <DemoStage />
        <ProblemSplit />
        <HowItWorks />
        <QuoteBand />
        <InfluenceGraph />
        <Integrations />
        <RewardsBand />
        <Measurement />
        <Differentiation />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
