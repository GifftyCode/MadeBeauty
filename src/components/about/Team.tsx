import { LogoMark } from "@/components/brand/LogoMark";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { credentials, teamRoles } from "@/config/about";

export function Team() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Meet the" accent="Team" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            The people who will be looking after you. Names and photographs are
            on the way.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamRoles.map((member, index) => (
            <li key={member.role}>
              <Reveal delay={index * 120} className="text-center">
                <div className="mx-auto grid aspect-[4/5] max-w-xs place-items-center rounded-t-full rounded-b-[2rem] bg-blush text-clay-500">
                  <LogoMark className="h-20 w-auto" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-espresso-900">
                  {member.role}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-7 text-muted">
                  {member.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line lg:grid-cols-3">
            {credentials.map((item) => (
              <li key={item.title} className="bg-white p-8 text-center">
                <h3 className="text-2xl font-semibold text-clay-700">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
