import Container from "@/components/layout/Container/Container";
import Logo from "@/components/layout/Logo/Logo";
import Navigation from "@/components/layout/Navigation/Navigation";
import Button from "@/components/ui/Button/Button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">

          <Logo />

          <Navigation />

          <Button href="#contacts">
            Замовити консультацію
          </Button>

        </div>
      </Container>
    </header>
  );
}