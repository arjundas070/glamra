import FadeIn from '../../components/common/FadeIn';
import Button from '../../components/common/Button';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import { LazyImage } from '../../components/common/LazyImage';
import Logo from '../../components/common/Logo';
import { Shield, Sparkles, Award, Gem, Droplets, Sun, Heart } from 'lucide-react';

const steelBenefits = [
  { icon: Droplets, label: 'Water Resistant', desc: 'Wear daily without worry' },
  { icon: Sun, label: 'Tarnish Free', desc: 'Lasting shine, year after year' },
  { icon: Heart, label: 'Hypoallergenic', desc: 'Gentle on sensitive skin' },
];

const values = [
  {
    icon: Shield,
    title: 'Premium Materials',
    desc: 'Finest 316L stainless steel, built to last.',
  },
  {
    icon: Sparkles,
    title: 'Expert Craftsmanship',
    desc: 'Every piece inspected to our exacting standards.',
  },
  {
    icon: Award,
    title: 'Quality Guarantee',
    desc: 'We stand behind everything we create.',
  },
  {
    icon: Gem,
    title: 'Affordable Luxury',
    desc: 'Elevated design without the elevated price.',
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-accent-gold text-xs md:text-sm font-medium tracking-[0.25em] uppercase mb-4">
      {children}
    </p>
  );
}

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-16 md:my-24">
      <span className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-accent-gold/60" />
      <span className="w-2 h-2 rotate-45 border border-accent-gold/80" />
      <span className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-accent-gold/60" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-soft" />
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_30%_20%,#B76E79_0%,transparent_50%)]" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-28 lg:py-32 text-center">
          <FadeIn>
            <Logo size="md" className="mx-auto mb-8" />
            <SectionLabel>About Glamra</SectionLabel>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text leading-[1.1] mb-6 max-w-4xl mx-auto">
              Crafted for the Woman Who Wears Her Confidence
            </h1>
            <p className="text-text-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A Qatar-born jewellery house redefining everyday luxury through
              timeless stainless steel designs.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Editorial Story */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="absolute -inset-3 md:-inset-4 rounded-[2rem] border border-primary/15 rotate-1" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden luxury-shadow-lg">
                <LazyImage
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80"
                  alt="Glamra jewellery"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="font-heading text-3xl md:text-4xl text-text mb-8 leading-snug">
              Born in Qatar, Made for Every Day
            </h2>
            <p className="text-text-light leading-[1.85] text-base md:text-lg mb-6">
              Glamra Jewellery was created with a simple belief: every woman deserves
              to feel beautiful without compromise. Founded in the heart of Qatar, we
              craft exquisite stainless steel pieces that blend timeless elegance with
              modern design.
            </p>
            <p className="text-text-light leading-[1.85] text-base md:text-lg mb-10">
              Our collections are designed for the woman who moves through life with
              grace — from morning coffee to evening gatherings — always adorned, never
              overdone.
            </p>
            <blockquote className="border-l-2 border-accent-gold pl-6 italic text-text/80 font-heading text-lg md:text-xl leading-relaxed">
              &ldquo;Luxury isn&apos;t a price tag. It&apos;s how you feel when you wear it.&rdquo;
            </blockquote>
          </FadeIn>
        </div>
      </section>

      <GoldDivider />

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pb-16 md:pb-24">
        <FadeIn className="text-center mb-14 md:mb-20">
          <SectionLabel>Purpose</SectionLabel>
          <h2 className="font-heading text-3xl md:text-4xl text-text">What Drives Us</h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <FadeIn delay={0.05}>
            <article className="group relative bg-card rounded-3xl p-10 md:p-12 luxury-shadow overflow-hidden h-full">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent-gold to-primary" />
              <span className="font-heading text-6xl md:text-7xl text-primary/10 absolute top-6 right-8 select-none">
                01
              </span>
              <SectionLabel>Our Mission</SectionLabel>
              <h3 className="font-heading text-2xl md:text-3xl text-text mb-5 relative">
                Accessible Luxury
              </h3>
              <p className="text-text-light leading-[1.85] relative">
                To provide premium stainless steel jewellery that combines timeless
                elegance with everyday wearability, making luxury accessible to every
                woman in Qatar and beyond.
              </p>
            </article>
          </FadeIn>

          <FadeIn delay={0.1}>
            <article className="group relative bg-card rounded-3xl p-10 md:p-12 luxury-shadow overflow-hidden h-full">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-gold via-primary to-accent-gold" />
              <span className="font-heading text-6xl md:text-7xl text-primary/10 absolute top-6 right-8 select-none">
                02
              </span>
              <SectionLabel>Our Vision</SectionLabel>
              <h3 className="font-heading text-2xl md:text-3xl text-text mb-5 relative">
                A Beloved Brand
              </h3>
              <p className="text-text-light leading-[1.85] relative">
                To become the most trusted jewellery brand in the region — known for
                exceptional quality, stunning designs, and personal service through
                WhatsApp ordering.
              </p>
            </article>
          </FadeIn>
        </div>
      </section>

      {/* Stainless Steel Feature */}
      <section className="bg-text text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,#B76E79_0%,transparent_60%)]" />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-28 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <FadeIn>
              <SectionLabel>Why Stainless Steel</SectionLabel>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white mb-8 leading-tight">
                The Smart Choice for Modern Jewellery
              </h2>
              <p className="text-white/75 leading-[1.85] text-base md:text-lg mb-6">
                Stainless steel offers the perfect balance of beauty, durability, and
                value. Our 316L grade steel is the same premium material trusted in
                fine watchmaking — now crafted into jewellery you&apos;ll reach for every day.
              </p>
              <p className="text-white/75 leading-[1.85] text-base md:text-lg">
                No special care. No tarnishing. Just lasting brilliance from day one
                to day three hundred and sixty-five.
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="space-y-5">
                {steelBenefits.map((item, i) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-7"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary/30 flex items-center justify-center shrink-0">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-heading text-xl text-white mb-1">{item.label}</p>
                      <p className="text-white/60 text-sm">{item.desc}</p>
                    </div>
                    <span className="ml-auto font-heading text-3xl text-white/10 hidden sm:block">
                      0{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-28">
        <FadeIn className="text-center mb-14 md:mb-20">
          <SectionLabel>Our Promise</SectionLabel>
          <h2 className="font-heading text-3xl md:text-4xl text-text mb-5">
            The Glamra Standard
          </h2>
          <p className="text-text-light text-lg max-w-lg mx-auto">
            Four pillars that define every piece we create
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.06}>
              <article className="text-center px-4 py-8 md:py-10">
                <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-primary/15 to-accent-gold/10 flex items-center justify-center mx-auto mb-6 ring-1 ring-primary/10">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-lg md:text-xl text-text mb-3">{item.title}</h3>
                <p className="text-text-light text-sm leading-relaxed">{item.desc}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pb-20 md:pb-28">
        <FadeIn>
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 gradient-primary opacity-95" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&q=80')] bg-cover bg-center mix-blend-overlay opacity-20" />
            <div className="relative px-8 py-14 md:px-16 md:py-20 text-center text-white">
              <SectionLabel>Begin Your Journey</SectionLabel>
              <h2 className="font-heading text-3xl md:text-4xl mb-5 max-w-lg mx-auto leading-tight">
                Discover Pieces Made for You
              </h2>
              <p className="text-white/85 mb-10 max-w-md mx-auto leading-relaxed">
                Explore our collections or chat with us on WhatsApp for a personal recommendation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button to="/collections" variant="cta" size="lg" className="min-w-[200px]">
                  View Collections
                </Button>
                <WhatsAppButton variant="cta" size="lg" className="min-w-[200px]">
                  Chat With Us
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
