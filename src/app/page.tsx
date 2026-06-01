"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Award, Gift, Heart, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeMediumTitles"
        background="grid"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3o2vom"
      logoAlt="Tall Guys Burgers & Fries Logo"
      brandName="Tall Guys Burgers & Fries"
      bottomLeftText="San Angelo, TX"
      bottomRightText="(325) 650-5244"
      button={{
        text: "Order Online",
        href: "https://www.ubereats.com/store/tall-guys-burgers-and-fries/t78yN_o2RXe2L9j2G3L5zA",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroLogoBillboard
      background={{
        variant: "radial-gradient",
      }}
      logoText="Tall Guys Burgers & Fries"
      description="Serving San Angelo the Juiciest Smashburgers & Crispiest Fries. Fresh, Flavorful, and Unforgettable!"
      buttons={[
        {
          text: "Order Pickup",
          href: "https://www.ubereats.com/store/tall-guys-burgers-and-fries/t78yN_o2RXe2L9j2G3L5zA",
        },
        {
          text: "Order Delivery",
          href: "https://www.ubereats.com/store/tall-guys-burgers-and-fries/t78yN_o2RXe2L9j2G3L5zA",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-beef-burgers-with-bacon-cutlery_23-2148784479.jpg"
      imageAlt="Large juicy smashburger with fries"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={true}
      title="About Tall Guys Burgers & Fries"
      description="Tall Guys Burgers and Fries is a beloved San Angelo, Texas restaurant, renowned for our generously portioned, incredibly flavorful smashburgers and signature fries. We pride ourselves on quality ingredients, offering unique creations like the 'Mushroom SmashBurger' and a rotating 'Burger of the Month', ensuring every visit is a delicious adventure."
      bulletPoints={[
        {
          title: "Generous Portions",
          description: "Our burgers and fries are large; a regular order of fries is often enough to share, ensuring no one leaves hungry.",
        },
        {
          title: "Quality Ingredients",
          description: "We're known for fresh, hot buns and flavorful, juicy patties, crafted from high-quality ingredients for the best smashburgers in town.",
        },
        {
          title: "Unique Flavors",
          description: "Discover unique options like our rich 'Mushroom SmashBurger' and a continuously rotating 'Burger of the Month' to keep things exciting.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-blur-hotel-interior_1203-8505.jpg"
      imageAlt="Interior of Tall Guys Burgers & Fries restaurant"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="menu-highlights" data-section="menu-highlights">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Heart,
          title: "Smashburgers",
          description: "Features multiple smashed beef patties with cheese, crisp lettuce, fresh tomato, and our signature sauce on a toasted brioche bun.",
        },
        {
          icon: Sparkles,
          title: "Specialty Burgers",
          description: "Explore unique creations like the rich 'Mushroom SmashBurger' or our savory chicken tender smashburger for an elevated experience.",
        },
        {
          icon: Gift,
          title: "Crispy Fries",
          description: "Enjoy our classic regular fries or try the sweet potato fries, both often served with our delicious special dipping sauce.",
        },
        {
          icon: Award,
          title: "Burger of the Month",
          description: "Indulge in our rotating, off-menu specialty burger, designed to bring new and exciting flavors every time you visit.",
        },
      ]}
      title="Our Signature Menu Highlights"
      description="Discover what makes Tall Guys a local favorite. From classic smashburgers to unique monthly specials, we've got something to satisfy every craving."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "product-1",
          brand: "Tall Guys",
          name: "Double Smash Burger",
          price: "$12.99",
          rating: 5,
          reviewCount: "212",
          imageSrc: "http://img.b2bpic.net/free-photo/fish-hamburger-with-french-fries_1203-9012.jpg",
          imageAlt: "Double Smash Burger",
        },
        {
          id: "product-2",
          brand: "Tall Guys",
          name: "Triple Smash Burger",
          price: "$15.99",
          rating: 5,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-photo/man-taking-out-knife-from-burger_114579-3420.jpg",
          imageAlt: "Triple Smash Burger",
        },
        {
          id: "product-3",
          brand: "Tall Guys",
          name: "Mushroom SmashBurger",
          price: "$14.99",
          rating: 5,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-photo/composition-with-delicious-vegan-burger_23-2149039334.jpg",
          imageAlt: "Mushroom SmashBurger",
        },
        {
          id: "product-4",
          brand: "Tall Guys",
          name: "Chicken Tender Smashburger",
          price: "$13.99",
          rating: 4,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-photo/hamburger-with-black-bread_1203-2383.jpg",
          imageAlt: "Chicken Tender Smashburger",
        },
        {
          id: "product-5",
          brand: "Tall Guys",
          name: "Regular Fries",
          price: "$4.99",
          rating: 5,
          reviewCount: "200",
          imageSrc: "http://img.b2bpic.net/free-photo/crispy-golden-french-fries-close-up_84443-72275.jpg",
          imageAlt: "Regular Fries",
        },
        {
          id: "product-6",
          brand: "Tall Guys",
          name: "Sweet Potato Fries",
          price: "$5.99",
          rating: 5,
          reviewCount: "170",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-sweet-potato-fries-sauce_23-2148678822.jpg",
          imageAlt: "Sweet Potato Fries with Special Sauce",
        },
      ]}
      title="Explore Our Full Menu"
      description="Dive into our extensive selection of mouth-watering burgers and sides. Each item crafted with care and packed with flavor."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "testimonial-1",
          name: "Sarah J.",
          handle: "@sarah_eats",
          testimonial: "Burgers and fries, no one leaves hungry here! Huge burgers and a regular order of fries is enough to share. Definitely the best smashburgers in town!",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-with-delicious-burger_23-2150347938.jpg",
          imageAlt: "Sarah Johnson",
        },
        {
          id: "testimonial-2",
          name: "Michael C.",
          handle: "@burger_connoisseur",
          testimonial: "My wife went with their 'Mushroom SmashBurger'—three patties with lots of mushrooms and sauce. She chose sweet potato fries. Absolutely devoured it!",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-stylish-woman-eating-healthy-food-sitting-beautiful-interior-with-green-flowers_273443-1899.jpg",
          imageAlt: "Michael Chen",
        },
        {
          id: "testimonial-3",
          name: "Emily R.",
          handle: "@foodie_explorer",
          testimonial: "My lovely wife doesn't eat a lot, but she finished this entire Mushroom SmashBurger, and I think she even licked the wrapper. She loved it!",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-extended-family-having-fun-while-toasting-lunch-dining-table-focus-is-young-man_637285-2868.jpg",
          imageAlt: "Emily Rodriguez",
        },
        {
          id: "testimonial-4",
          name: "David K.",
          handle: "@sanangelo_food",
          testimonial: "The Double Smash is a Tall Guys classic! Some burgers come and go, but this one stays. It's the burger that built the reputation, and for good reason.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-working-service-industry_23-2150722787.jpg",
          imageAlt: "David Kim",
        },
        {
          id: "testimonial-5",
          name: "Jessica L.",
          handle: "@hungry_jess",
          testimonial: "Big cravings deserve BIG flavor, and they don't play small at Tall Guys! Juicy, stacked, and made fresh every time—this is the real deal.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-people-enyoing-dinner-party_23-2150717869.jpg",
          imageAlt: "Jessica Lee",
        },
      ]}
      title="What Our Guests Are Saying"
      description="Don't just take our word for it. Our customers consistently rate us high for our delicious food and generous portions."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Facebook",
        "Yelp",
        "Tripadvisor",
        "Uber Eats",
        "DoorDash",
        "San Angelo Standard-Times",
        "Texas Foodie Blog",
      ]}
      title="Featured In & Loved By"
      description="Proudly recognized by local and national food enthusiasts for our exceptional burgers and service."
      speed={40}
      showCard={false}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Do you accept reservations?",
          content: "Tall Guys Burgers and Fries does not accept reservations. We operate on a first-come, first-served basis, ensuring everyone gets a chance to enjoy our delicious food.",
        },
        {
          id: "faq-2",
          title: "Do you have a kids' menu?",
          content: "Yes, we offer a selection of kid-friendly options for our younger guests, ensuring there's something tasty for everyone in the family.",
        },
        {
          id: "faq-3",
          title: "What are your operating hours?",
          content: "We are open daily until 9 PM. If you prefer a quieter environment, lunchtime is often more relaxed than evenings.",
        },
        {
          id: "faq-4",
          title: "Where are you located?",
          content: "You can find us at 2402 Martin Luther King Dr, San Angelo, TX 76903. Easily accessible with ample parking available.",
        },
        {
          id: "faq-5",
          title: "Do you offer delivery or pickup?",
          content: "Yes, you can order pickup directly from our website or find us on Uber Eats for convenient delivery right to your door.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Got questions about our restaurant, menu, or services? We've got answers to help make your visit enjoyable."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "downward-rays-static",
      }}
      text="Ready for a taste of the best burgers in San Angelo? Visit us, order online, or give us a call! We're here to serve you the freshest burgers and fries."
      buttons={[
        {
          text: "View Map",
          href: "https://www.google.com/maps/dir/?api=1&destination=2402+Martin+Luther+King+Dr,+San+Angelo,+TX+76903",
        },
        {
          text: "Call Us",
          href: "tel:+13256505244",
        },
        {
          text: "Order Online",
          href: "https://www.ubereats.com/store/tall-guys-burgers-and-fries/t78yN_o2RXe2L9j2G3L5zA",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Smashburgers",
              href: "#menu",
            },
            {
              label: "Specialty Burgers",
              href: "#menu",
            },
            {
              label: "Fries & Sides",
              href: "#menu",
            },
            {
              label: "Burger of the Month",
              href: "#menu",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Location",
              href: "#contact",
            },
            {
              label: "Order Pickup",
              href: "https://www.ubereats.com/store/tall-guys-burgers-and-fries/t78yN_o2RXe2L9j2G3L5zA",
            },
            {
              label: "Order Delivery",
              href: "https://www.ubereats.com/store/tall-guys-burgers-and-fries/t78yN_o2RXe2L9j2G3L5zA",
            },
            {
              label: "Call Us",
              href: "tel:+13256505244",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Tall Guys Burgers & Fries. All rights reserved."
      bottomRightText="Made with ❤️ in Texas"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
