import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { membershipPlans } from "@/config/memberships";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

const interestLink = (plan: string) =>
  `${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hello, please tell me about the ${plan} membership when it opens.`,
  )}`;

export function Membership() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Member" accent="Circle" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Memberships are coming soon. Tell us which one interests you and we
            will let you know when it opens.
          </p>
        </Reveal>

        <ul className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {membershipPlans.map((plan, index) => (
            <li key={plan.name}>
              <Reveal delay={index * 120} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col rounded-[2rem] border p-8 text-center",
                    plan.featured
                      ? "border-espresso-900 bg-espresso-900 text-ivory shadow-soft"
                      : "border-line bg-cream text-espresso-900",
                  )}
                >
                  <h3 className="font-display text-4xl font-semibold">
                    {plan.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm",
                      plan.featured ? "text-champagne" : "text-muted",
                    )}
                  >
                    {plan.summary}
                  </p>
                  <ul className="mt-6 mb-8 grow text-sm">
                    {plan.perks.map((perk) => (
                      <li
                        key={perk}
                        className={cn(
                          "border-t py-3",
                          plan.featured ? "border-white/15" : "border-line",
                        )}
                      >
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={interestLink(plan.name)}
                    target="_blank"
                    rel="noreferrer"
                    variant={plan.featured ? "light" : "primary"}
                    aria-label={`Register interest in ${plan.name} on WhatsApp (opens in a new tab)`}
                  >
                    Register interest
                  </ButtonLink>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
