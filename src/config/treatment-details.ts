import { treatmentSlug } from "./treatments";

/**
 * DRAFT clinical wording. Every entry must be checked and approved by a
 * qualified practitioner before launch. Never promise results.
 */
type Detail = {
  benefits: string[];
  suits: string;
  sessions: string;
  downtime: string;
  /** Added to the category's reasons to hold off or speak to us first. */
  cautions?: string[];
};

const d = (
  benefits: string[],
  suits: string,
  sessions: string,
  downtime: string,
  cautions?: string[],
): Detail => ({ benefits, suits, sessions, downtime, cautions });

const asNeeded = "As often as you like";
const course = "Usually a course, agreed at consultation";
const none = "None expected";
const mild = "Some redness for a day or two is possible";

export const treatmentDetails: Record<string, Detail> = {
  "Relaxation massage": d(["Time to unwind", "Ease everyday tension", "Support restful sleep"], "Anyone who wants to slow down and relax.", asNeeded, none),
  "Deep tissue massage": d(["Work on tight areas", "Ease muscle stiffness", "Support comfortable movement"], "People with tension from desk work, training or long days.", asNeeded, "You may feel tender for a day", ["Blood-thinning medication"]),
  "Hot stone therapy": d(["Soothing warmth", "Loosen tense muscles", "Deep relaxation"], "Guests who enjoy heat with their massage.", asNeeded, none, ["Reduced feeling in the skin", "Heat sensitivity or uncontrolled blood pressure"]),
  "Aromatherapy massage": d(["A calming scent", "Gentle relaxation", "Softer-feeling skin"], "Guests who enjoy scented oils.", asNeeded, none, ["Allergy to essential oils or nut oils"]),
  "Body scrub": d(["Remove dry surface skin", "Smoother texture", "A fresh feeling"], "Dry or rough-feeling skin.", "Every few weeks if you like", none, ["Recent sun burn, waxing or shaving"]),
  "Hand & foot spa": d(["Soften dry skin", "Rest tired feet", "Neater-looking hands"], "Anyone on their feet or working with their hands.", asNeeded, none, ["Cuts, fungal infection or diabetes affecting the feet"]),
  "Deep cleansing facial": d(["Clear away build-up", "Care for blocked pores", "Fresher-looking skin"], "Oily, combination or congested skin.", "Often monthly", mild),
  "Hydrating facial": d(["Add moisture", "Softer-feeling skin", "Reduce the look of dullness"], "Dry, tight or tired-looking skin.", "Often monthly", none),
  "Acne treatment": d(["Care for active breakouts", "Help manage oil", "A home routine to follow"], "Teenagers with a parent's consent, and adults with breakouts.", course, mild, ["Current prescription acne medicine"]),
  "Skin analysis test": d(["Understand your skin type", "Identify your main concerns", "Get a suggested plan"], "Anyone unsure where to start.", "Once, then repeated to track progress", none),
  "Brightening body wash": d(["All-over cleanse", "Smoother-feeling skin", "A fresher-looking glow"], "Guests wanting a full-body refresh.", "Every few weeks if you like", none, ["Sensitivity to brightening ingredients"]),
  "Derma filler": d(["Add volume to chosen areas", "Soften the look of lines", "A plan agreed with you first"], "Suitable adults after a medical consultation.", "Reviewed after the first visit", "Swelling or bruising may last several days", ["Autoimmune or bleeding disorders", "A history of severe allergic reactions"]),
  "Fat reduction session": d(["Focus on chosen areas", "Non-surgical", "Fits around your day"], "Adults near a stable weight with stubborn areas.", course, mild, ["A pacemaker or metal implants", "Liver or kidney disease"]),
  "Cellulite treatment": d(["Care for dimpled areas", "Smoother-feeling skin", "Non-surgical"], "Adults bothered by the look of cellulite.", course, mild, ["Varicose veins in the area"]),
  "Tummy sculpting": d(["Shape and firm the midsection", "Non-surgical", "A plan around your goals"], "Adults near a stable weight.", course, mild, ["Recent abdominal surgery or childbirth", "A pacemaker or metal implants"]),
  "Arm & waist contouring": d(["Targeted shaping", "Firmer-feeling skin", "Non-surgical"], "Adults near a stable weight.", course, mild, ["A pacemaker or metal implants"]),
  "Stretch mark treatment": d(["Soften the look of marks", "Care for skin texture", "Aftercare to follow"], "Adults with stretch marks. Older marks tend to change more slowly.", course, mild, ["A tendency to form raised scars"]),
  "Sun burn care": d(["Soothe the skin", "Add moisture", "Advice on sun protection"], "Mild sun burn. Blistering burns need a doctor.", "One or two visits", none, ["Blisters, fever or broken skin"]),
  "Skin tag removal": d(["Assessed before removal", "A quick visit", "Aftercare to follow"], "Adults with benign skin tags.", "Often a single visit", "A small scab while the area heals", ["A growth that has changed colour, shape or bleeds"]),
  "Bumps treatment": d(["Care for ingrown hairs", "Calmer-looking skin", "Advice on shaving"], "Razor bumps on the face or body.", course, mild),
  "Knuckles treatment": d(["Care for darker areas", "Smoother-feeling skin", "A home routine"], "Adults wanting a more even look on hands and joints.", course, mild, ["Broken or irritated skin"]),
  "Permanent pink lips": d(["Colour agreed with you first", "Long-wearing tint", "Aftercare to follow"], "Adults after a consultation and patch test.", "Usually a first visit and a touch-up", "Swelling and peeling for several days", ["Cold sores", "A tendency to form raised scars"]),
  "Teeth whitening": d(["A brighter-looking smile", "Lift common stains", "Done in one sitting"], "Adults with healthy teeth and gums.", "One, with top-ups if wanted", "Teeth may feel sensitive for a day or two", ["Gum disease, cavities or very sensitive teeth"]),
  "Teeth polishing": d(["Remove surface stains", "Smoother-feeling teeth", "A fresh finish"], "Most adults with healthy gums.", "Every few months", none, ["Gum disease or loose teeth"]),
  "Smile consultation": d(["Talk through your goals", "Understand your options", "No obligation"], "Anyone thinking about cosmetic dental care.", "One visit", none),
  "IV drip": d(["Fluids given under supervision", "A health check first", "A quiet rest while it runs"], "Adults who pass the health screening.", "Agreed after screening", "Possible bruising where the needle went in", ["Heart or kidney disease", "Current medication or allergies"]),
  "Wellness consultation": d(["Time to talk about your goals", "Practical routine ideas", "A suggested plan"], "Anyone wanting guidance.", "Once, with follow-ups if useful", none),
  "Personalised wellness package": d(["Treatments chosen around you", "One joined-up plan", "Regular check-ins"], "Guests who want ongoing care.", course, "Depends on the treatments chosen"),
};

type Guide = {
  steps: string[];
  before: string[];
  after: string[];
  cautions: string[];
};

/** Keyed by category id. */
export const categoryGuides: Record<string, Guide> = {
  "spa-relaxation": {
    steps: ["A short chat about pressure and problem areas", "You settle in privately", "Your treatment, with check-ins on comfort", "A few quiet minutes before you go"],
    before: ["Avoid a heavy meal just before", "Tell us about injuries or health conditions"],
    after: ["Drink water", "Take it easy for the rest of the day"],
    cautions: ["Fever or infection", "Recent injury or surgery", "Pregnancy (ask us first)", "Skin infection or open wounds"],
  },
  "skin-facials": {
    steps: ["Consultation and skin check", "Cleansing and preparation", "Your chosen treatment", "Protection and home-care advice"],
    before: ["Arrive without heavy make-up if you can", "Tell us about medication and allergies", "Pause strong exfoliants a few days before"],
    after: ["Use sunscreen daily", "Avoid picking or scrubbing", "Follow the routine we give you"],
    cautions: ["Active skin infection or cold sore", "Recent peel or laser", "Pregnancy or breastfeeding (ask us first)"],
  },
  "body-contouring": {
    steps: ["Consultation, measurements and health check", "The area is prepared", "Treatment with comfort checks", "Aftercare and next-session plan"],
    before: ["Drink water beforehand", "Avoid a heavy meal", "Share your health history"],
    after: ["Keep hydrated", "Stay active", "Keep to a balanced diet"],
    cautions: ["Pregnancy or breastfeeding", "Heart conditions", "Hernia or recent surgery"],
  },
  "skin-correction": {
    steps: ["Assessment of the area", "Discussion of options and likely outcome", "Treatment of the area", "Aftercare and review date"],
    before: ["Keep the area clean", "Avoid sun exposure beforehand", "Tell us about past scarring"],
    after: ["Protect the area from sun", "Do not pick scabs or peeling", "Contact us if it worsens"],
    cautions: ["Infection or broken skin", "Pregnancy or breastfeeding (ask us first)", "Diabetes or slow healing"],
  },
  "dental-aesthetics": {
    steps: ["Check of teeth and gums", "Shade and goals discussed", "The treatment", "Care advice"],
    before: ["Brush and floss as usual", "Mention crowns, veneers or fillings"],
    after: ["Limit coffee, tea and red wine for two days", "Brush gently twice a day"],
    cautions: ["Pregnancy or breastfeeding", "Under 18 years old"],
  },
  wellness: {
    steps: ["Health questions and screening", "Agreeing your goals", "Your session", "Follow-up advice"],
    before: ["Eat something light", "Bring a list of your medication"],
    after: ["Rest if you need to", "Tell us about anything unusual, and see a doctor if it is serious"],
    cautions: ["Pregnancy or breastfeeding", "A serious medical condition without your doctor's advice"],
  },
};

const bySlug = Object.fromEntries(
  Object.entries(treatmentDetails).map(([name, detail]) => [
    treatmentSlug(name),
    detail,
  ]),
);

/** Treatments added later by the spa have no drafted wording yet. */
const generic: Detail = {
  benefits: [],
  suits: "Tell us what you would like and we will say whether it is right for you at your consultation.",
  sessions: "Agreed at your consultation",
  downtime: "Discussed at your consultation",
};

export const detailFor = (slug: string): Detail => bySlug[slug] ?? generic;
