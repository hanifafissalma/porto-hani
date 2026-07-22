import { Container } from "@/components/Container";
import { About } from "@/features/About";
import { Contact } from "@/features/Contact";
import { Experience } from "@/features/Experience";
import { Hero } from "@/features/Hero";
import { Portfolio } from "@/features/Portfolio";
import { Skills } from "@/features/Skills";

export default function Home() {
  return (
    <Container>
      <Hero/>
      <About/>
      <Experience/>
      <Skills/>
      <Portfolio/>
      <Contact/>
    </Container>
  );
}
