import { MotionRoot } from "./_components/motion-root";
import { Hero } from "./_components/hero";
import { Capabilities, CapitalProtection, Services } from "./_components/interactive";
import { Cta, Footer, Metrics, Statement } from "./_components/sections";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Statement />
        <Capabilities />
        <Metrics />
        <Services />
        <CapitalProtection />
        <Cta />
      </main>
      <Footer active="/" />
      <MotionRoot />
    </>
  );
}
