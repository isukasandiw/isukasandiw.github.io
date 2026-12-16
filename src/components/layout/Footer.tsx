import Container from "@/components/ui/Container";
import { personal } from "@/data/personal";

export default function Footer() {
  return <footer className="bg-background-secondary py-8"><Container className="flex flex-col gap-4 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p><a href="#home" className="text-link">Back to top</a></Container></footer>;
}
