import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";

export default function Contact() {
  return <section id="contact" aria-labelledby="contact-heading" className="portfolio-section bg-background-secondary"><Container>
    <SectionHeading id="contact-heading" title="Contact" description="Ways to get in touch." />
    <div className="portfolio-card space-y-5">
      <div><h3 className="font-semibold text-foreground">Email</h3>{personal.email ? <a href={`mailto:${personal.email}`} className="text-link mt-2 inline-block break-all">{personal.email}</a> : <p className="mt-2 text-text-secondary">Email address — to be added</p>}</div>
      <div><h3 className="font-semibold text-foreground">Social links</h3>{personal.socialLinks.length ? <ul className="mt-2 flex flex-wrap gap-4">{personal.socialLinks.map((link) => <li key={link.url}><a href={link.url} className="text-link">{link.label}</a></li>)}</ul> : <p className="mt-2 text-text-secondary">Social profiles — to be added</p>}</div>
    </div>
  </Container></section>;
}
