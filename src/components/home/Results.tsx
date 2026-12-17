import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { galleryPhoto, getPublishedGallery } from "@/lib/gallery";
import { CompareSlider } from "./CompareSlider";

export async function Results() {
  const results = await getPublishedGallery();
  // Nothing is shown until the spa publishes real, consented photos.
  if (!results.length) return null;

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Before &" accent="After" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Drag the handle to compare. We only share a guest&rsquo;s photos with
            their written permission, and results differ from person to person.
          </p>
        </Reveal>

        <ul className="mt-14 flex flex-wrap justify-center gap-8">
          {results.map((result, index) => (
            <li key={result.id} className="w-full sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]">
              <Reveal delay={(index % 3) * 120}>
                <CompareSlider
                  treatment={result.treatment}
                  before={galleryPhoto(result.id, "before")}
                  after={galleryPhoto(result.id, "after")}
                />
                <h3 className="mt-5 text-center text-2xl font-semibold text-espresso-900">
                  {result.treatment}
                </h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
