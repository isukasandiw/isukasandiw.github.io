import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { personal } from "@/data/personal";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="portfolio-section">
      <Container className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-accent-secondary">Personal portfolio</p>
          <h1 id="hero-heading" className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{personal.name}</h1>
          <p className="mt-5 text-xl text-text-secondary">{personal.title}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-text-secondary">{personal.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button href="#contact">Contact me</Button>{personal.cvUrl ? <Button href={personal.cvUrl} variant="secondary">View CV</Button> : <Button disabled>CV — coming soon</Button>}</div>
        </div>
        <div className="flex aspect-square w-full max-w-64 items-center justify-center rounded-xl border border-border bg-surface p-6 md:w-64">
          {personal.profileImage ? <Image src={personal.profileImage.src} alt={personal.profileImage.alt} width={256} height={256} className="h-full w-full rounded-md object-cover" /> : <p className="text-center text-sm text-text-secondary">Profile image<br />to be added</p>}
        </div>
      </Container>
    </section>
  );
}
