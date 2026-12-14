import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { direction, stats } from "@/config/about";

export function Story() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <ScriptHeading lead="Our" accent="Story" />
          <p className="mt-6 text-lg leading-8 text-espresso-700">
            MadeBeauty began with a simple idea: good skin and body care should
            feel personal, and nobody should be rushed or sold what they do not
            need.
          </p>
          <p className="mt-4 leading-8 text-muted">
            Today we bring spa relaxation and skin clinic treatments together in
            one place. Our philosophy is steady care over quick fixes. We look at
            what is really going on, agree a plan with you, and help you keep the
            results at home.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 lg:grid-cols-2">
          {direction.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 150} className="h-full">
                <div className="h-full rounded-[3rem_1.25rem] bg-cream p-10 text-center">
                  <h3 className="text-3xl font-semibold text-clay-700">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-8 text-espresso-700">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <dl className="mt-14 grid grid-cols-3 divide-x divide-line border-y border-line py-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse px-2">
                <dt className="mt-1 text-xs text-muted sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl font-semibold text-clay-700 tabular-nums sm:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
