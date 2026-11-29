import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getContent } from "@/content/site";

export default function NotFoundPage() {
  const content = getContent("en");

  return (
    <section className="bg-[#151515] py-24 text-[#EDE6D6] sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Error {content.notFound.code}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-5xl">
            {content.notFound.heading}
          </h1>
          <GoldDivider align="center" className="mt-6" />
          <p className="mt-6 text-base leading-relaxed text-[#C4BCA9]">
            {content.notFound.description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <LinkButton href="/" variant="primary">
              {content.notFound.homeCta}
            </LinkButton>
            <LinkButton href="/services" variant="outline-dark">
              {content.notFound.servicesCta}
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
