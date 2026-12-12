import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import {
  ConsultIcon,
  HandsIcon,
  HonestIcon,
  HygieneIcon,
} from "@/components/ui/Icons";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { reasons } from "@/config/about";
import { Leaves } from "./HeroDecor";

const icons = {
  consult: ConsultIcon,
  hands: HandsIcon,
  hygiene: HygieneIcon,
  honest: HonestIcon,
};

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <Leaves className="absolute top-10 left-6 hidden h-48 -rotate-12 text-clay-500/40 md:block" />
      <Leaves className="absolute right-6 bottom-10 hidden h-48 rotate-[160deg] text-clay-500/40 md:block" />

      <Container className="relative">
        <Reveal className="text-center">
          <ScriptHeading lead="Why Choose" accent="Us" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Good results come from careful habits. These are the ones we hold
            ourselves to.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = icons[reason.icon];
            return (
              <li key={reason.title}>
                <Reveal delay={index * 120} className="h-full">
                  <div className="group h-full rounded-[2rem] bg-white p-8 text-center transition-[translate,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-soft">
                    <span className="mx-auto grid size-20 place-items-center rounded-[58%_42%_47%_53%/45%_48%_52%_55%] bg-blush text-clay-700 transition-colors duration-500 group-hover:bg-clay-700 group-hover:text-ivory">
                      <Icon width="32" height="32" />
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold text-balance text-espresso-900">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {reason.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
