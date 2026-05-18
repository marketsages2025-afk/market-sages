'use client';

import { ModernPricingPage, PricingCardProps } from "@/components/ui/animated-glassy-pricing";
import { TextReveal } from './TextReveal';

const myPricingPlans: PricingCardProps[] = [
  {
    planName: 'Starter',
    price: '₹5,999',
    description: 'Perfect for small businesses just starting their digital journey.',
    features: [
      'Social media strategy (2 platforms)',
      '20 posts per month (6 reels, 14 static + 10 stories)',
      'Captions & hashtag optimization',
      'Monthly performance report',
      'Basic engagement',
      '6 months (with extra discount)'
    ],
    buttonText: 'Choose Plan',
    buttonVariant: 'secondary',
    isPopular: false,
  },
  {
    planName: 'Growth',
    price: '₹6,999',
    description: 'Ideal for growing brands looking to increase engagement.',
    features: [
      'Social media strategy (3 platforms)',
      '25+ posts per month (reels, static & carousel) + 10–15 stories',
      'Captions & hashtag optimization & trend research',
      'Monthly performance report',
      'Basic engagement',
      '6 months (with extra discount)'
    ],
    buttonText: 'Choose Plan',
    buttonVariant: 'secondary',
    isPopular: false,
  },
  {
    planName: 'Premium',
    price: '₹7,999',
    description: 'Advanced strategies for established brands seeking dominance.',
    features: [
      'Social media strategy (all relevant platforms)',
      '30 posts per month (reels, static & carousel) + 15 stories',
      'Copywriting, competitive analysis, captions & hashtag optimization',
      'Trend research',
      'Monthly performance report',
      'Advanced analytics & weekly reporting',
      'Full engagement (DMs, comments, story replies & community building)',
      '6 months (with extra discount)'
    ],
    buttonText: 'Choose Plan',
    buttonVariant: 'primary',
    isPopular: true,
  },
  {
    planName: 'Performance',
    price: '₹11,999',
    description: 'The ultimate package for aggressive growth and maximum ROI.',
    features: [
      'Social media strategy (all relevant platforms)',
      '30 posts per month (reels, static & carousel) + 15 stories',
      'Copywriting, competitive analysis, captions & hashtag optimization',
      'Trend research',
      'Monthly performance report',
      'Advanced analytics & weekly reporting',
      'Full engagement (DMs, comments, story replies & community building)',
      'Paid ad campaigns (limited budget included for performance boost)',
      '6 months (with extra discount)'
    ],
    buttonText: 'Choose Plan',
    buttonVariant: 'secondary',
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="packages" className="relative z-10">
      <ModernPricingPage
        title={
          <>
            <TextReveal text="Transparent Packages for" />
            <div className="text-gradient pt-4 pb-2 -mt-4 -mb-2"><TextReveal text="Every Stage" delay={0.5} /></div>
          </>
        }
        subtitle="Start for free, then grow with us. Flexible plans for projects of all sizes."
        plans={myPricingPlans}
        showAnimatedBackground={true}
      />
    </section>
  );
}
