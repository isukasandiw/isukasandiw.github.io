import { ArrowUp } from "lucide-react";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-row">
          <p>© {new Date().getFullYear()} {personal.name}</p>
          <div className="footer-actions">
            <SocialLinks />
            <a href="#home" className="icon-button" aria-label="Back to top"><ArrowUp size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
