import {
  Leaf,
  Compass,
  Award,
  ShieldCheck,
  HeartHandshake,
  Globe2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { TEAM_MEMBERS } from '../data/tourismData';

const MILESTONES = [
  {
    year: '2011',
    title: 'Born in the Hill Capital',
    desc: 'Founded in Kandy by local travel curators passionate about sharing authentic Sri Lankan hospitality.',
  },
  {
    year: '2016',
    title: 'Eco-Tourism Pledge',
    desc: 'Launched our Tropical Green conservation initiative supporting wildlife corridors and plastic-free touring.',
  },
  {
    year: '2021',
    title: 'Boutique Villa Collection',
    desc: 'Partnered with 60+ heritage tea bungalows, coastal sanctuaries, and luxury wilderness camps island-wide.',
  },
  {
    year: '2026',
    title: 'Global Luxury Recognition',
    desc: 'Proudly welcoming over 12,400 travelers from 40+ countries with a 4.9-star satisfaction legacy.',
  },
];

export default function AboutUs() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. EDITORIAL PAGE HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/hero1.jpg"
          alt="Twilight Palms at Coconut Tree Hill, Mirissa"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            Our Story &amp; Heritage
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Crafting Soulful Journeys Across{' '}
            <span className="text-elegant-gold italic font-medium">Sri Lanka</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Ceylora is a boutique Sri Lankan destination specialist dedicated to thoughtful luxury, cultural authenticity, and sustainable exploration of our emerald island.
          </p>
        </div>
      </section>

      {/* 2. BRAND STORY ASYMMETRICAL SPLIT */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Overlapping Editorial Photos */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 sm:grid-cols-12 gap-3 sm:gap-4 sm:items-end">
                <div className="col-span-1 sm:col-span-7 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[4/5] sm:aspect-[3/4]">
                  <img
                    src="/2.jpg"
                    alt="Sigiriya Ancient Fortress"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="contents sm:block sm:col-span-5 sm:space-y-4">
                  <div className="col-span-2 order-3 sm:order-none rounded-2xl bg-soft-cream border border-deep-navy/8 px-4 py-3.5 sm:p-5 flex items-center gap-3.5 sm:block">
                    <p className="font-serif text-2xl sm:text-3xl font-bold text-tropical-green leading-none shrink-0">
                      100%
                    </p>
                    <p className="text-xs font-semibold text-deep-navy sm:mt-1 leading-snug">
                      Sri Lankan Owned &amp; Locally Guided
                    </p>
                  </div>
                  <div className="col-span-1 order-2 sm:order-none rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[4/5]">
                    <img
                      src="/4.jpg"
                      alt="Temple of the Sacred Tooth Relic Kandy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="Rooted in Tradition, Designed for"
                highlight="Modern Explorers"
                accent="green"
              />

              <div className="mt-6 space-y-4 text-sm sm:text-base text-deep-navy/75 leading-relaxed">
                <p>
                  Named in tribute to historic <em>Ceylon</em> and the natural <em>aura</em> of our island, Ceylora was founded to bridge the gap between mass-market tours and truly meaningful private travel.
                </p>
                <p>
                  We know the quiet sunrise trail behind Sigiriya, the family-run spice gardens of Matale, the tea planters of Nuwara Eliya, and the marine conservationists of Mirissa. Every itinerary is built from first-hand knowledge—never a generic template.
                </p>
              </div>

              <blockquote className="mt-7 border-l-4 border-elegant-gold bg-soft-cream rounded-r-2xl p-5 italic text-sm sm:text-base text-deep-navy">
                &ldquo;When you travel with Ceylora, you do not simply see Sri Lanka through a window—you taste, hear, and belong to the rhythm of the island.&rdquo;
                <footer className="mt-2 not-italic text-xs font-bold uppercase tracking-wider text-tropical-green">
                  — Rohan Wijesekera, Founder
                </footer>
              </blockquote>

              <div className="mt-7 sm:mt-8 flex flex-wrap gap-2.5 sm:gap-3.5">
                <Button
                  to="/packages"
                  variant="navy"
                  size="md"
                  className="!px-4 !py-2 !text-xs !gap-1.5 sm:!px-6 sm:!py-3 sm:!text-sm sm:!gap-2"
                >
                  Explore Curated Tours
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </Button>
                <Button
                  to="/contact"
                  variant="outline"
                  size="md"
                  className="!px-4 !py-2 !text-xs sm:!px-6 sm:!py-3 sm:!text-sm"
                >
                  Meet Our Concierge
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION, VISION & SUSTAINABILITY PILLARS */}
      <section className="bg-soft-cream py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Guided by Purpose &"
            highlight="Island Care"
            subtitle="Three core commitments shape every route, hotel partnership, and cultural encounter we curate."
            align="center"
            accent="green"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Compass,
                color: 'bg-deep-navy text-elegant-gold',
                title: 'Our Mission',
                desc: 'To deliver seamless, deeply personalized Sri Lankan journeys that celebrate ancient heritage, natural wonders, and warm island hospitality at the highest international standard.',
              },
              {
                icon: Globe2,
                color: 'bg-elegant-gold text-dark-navy',
                title: 'Our Vision',
                desc: 'To stand as Sri Lanka’s most trusted luxury boutique travel house—inspiring travelers worldwide to experience our island with curiosity, comfort, and respect.',
              },
              {
                icon: Leaf,
                color: 'bg-tropical-green text-white',
                title: 'Sustainable Tourism',
                desc: 'We partner with eco-certified lodges, champion ethical wildlife viewing in national parks, eliminate single-use plastics on vehicles, and invest directly in rural artisan communities.',
              },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div
                key={title}
                className="rounded-3xl bg-white border border-deep-navy/8 p-7 sm:p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div
                  className={`h-12 w-12 rounded-2xl ${color} flex items-center justify-center mb-5 shadow-sm`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-deep-navy">
                  {title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-deep-navy/70 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE CEYLORA (DARK NAVY SECTION) */}
      <section className="bg-dark-navy text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="The Ceylora Difference"
                title="Why Discerning Travelers"
                highlight="Choose Us"
                subtitle="From airport VIP arrival to your final sunset toast in Galle, every detail is handled with quiet precision."
                dark
              />

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'SLTDA Licensed & Fully Insured Operator',
                  'Private Luxury Chauffeur-Driven Vehicles',
                  'English, French, German & Japanese Guides',
                  '24/7 On-Island WhatsApp & Phone Concierge',
                  'Hand-Inspected Boutique & 5-Star Properties',
                  'Flexible Custom Itineraries With Zero Pressure',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-xl bg-deep-navy/75 border border-white/10 p-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-elegant-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-white/90 font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl aspect-[4/5]">
                <img
                  src="/11.jpg"
                  alt="Galle Fort Historic Clock Tower"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Impact Metrics Bar */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { value: '15+', label: 'Years of Island Expertise', icon: Award },
              { value: '12,400+', label: 'Happy Global Travelers', icon: HeartHandshake },
              { value: '60+', label: 'Boutique Partner Stays', icon: ShieldCheck },
              { value: '100%', label: 'Eco-Conscious Routes', icon: Leaf },
            ].map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl bg-deep-navy/80 border border-white/10 p-6 text-center"
              >
                <Icon className="w-6 h-6 text-elegant-gold mx-auto mb-3" />
                <p className="font-serif text-3xl sm:text-4xl font-bold text-white">
                  {value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET OUR SPECIALISTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our People"
            title="Meet Your Sri Lanka"
            highlight="Journey Designers"
            subtitle="Passionate historians, naturalists, and hospitality specialists dedicated to making your trip extraordinary."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="rounded-3xl overflow-hidden bg-soft-cream border border-deep-navy/8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-dark-navy relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-dark-navy/80 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-elegant-gold">
                    {member.experience}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-bold text-deep-navy">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-tropical-green mt-1">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-deep-navy/70 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. JOURNEY TIMELINE & CTA */}
      <section className="bg-soft-cream py-20 sm:py-24 border-t border-deep-navy/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Milestones"
            title="Our Journey"
            highlight="Through the Years"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl bg-white border border-deep-navy/8 p-6 shadow-xs"
              >
                <span className="inline-block rounded-full bg-deep-navy text-elegant-gold px-3.5 py-1 font-serif text-lg font-bold">
                  {item.year}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-deep-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-deep-navy/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button
              to="/contact"
              variant="navy"
              size="lg"
              className="!px-5 !py-2.5 !text-xs !gap-1.5 sm:!px-7 sm:!py-3.5 sm:!text-base sm:!gap-2.5"
            >
              Plan Your Journey With Our Team
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
