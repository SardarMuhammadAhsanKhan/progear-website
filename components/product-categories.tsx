'use client'

import ProductSection from './product-section'

export default function ProductCategories() {
  const sections = [
    {
      id: 'combat',
      title: 'Combat Sports Gear',
      description: 'Professional boxing and MMA equipment for serious fighters',
      products: [
        {
          id: 1,
          name: 'PG A1 Black Short-Sleeve Rash Guard',
          category: 'Combat Sports',
          rating: 4.8,
          image: '/images/apparel.jpg',
          description: 'Lightweight and flexible for all training sessions. Keeps you cool and dry while you move. Durable flatlock stitching for long-lasting wear. Made with 80% polyester, 20% spandex for stretch and comfort. Can be customized with your gym or brand logo.',
          material: '80% Polyester, 20% Spandex',
        },
        {
          id: 2,
          name: 'PG A3 Black Professional Boxing Hand Wraps',
          category: 'Combat Sports',
          rating: 4.9,
          image: '/images/apparel.jpg',
          description: '180" length for secure wrist and knuckle protection. Breathable, stretchy cotton blend for comfort. Durable hook-and-loop fastener for easy use. Reinforced stitching for long-lasting performance. Can be customized with your gym or brand logo.',
          material: '70% Cotton, 30% Elastic',
          badge: 'Best Seller',
        },
        {
          id: 3,
          name: 'PG A5 Black Focus Pads',
          category: 'Combat Sports',
          rating: 4.9,
          image: '/images/focus-pads.jpg',
          description: "Designed for precise strikes and quick target drills. Comfortable padding to protect trainer's hands. Secure straps for a stable fit during training. Suitable for boxing, MMA, and fitness workouts. Can be customized with your gym or brand logo.",
          badge: 'Best Seller',
        },
        {
          id: 4,
          name: 'PG A7 Black MMA Sparring Gloves (7 oz)',
          category: 'Combat Sports',
          rating: 4.8,
          image: '/images/boxing-gloves.jpg',
          description: 'Designed for controlled sparring and partner drills. Balanced padding for protection and comfort. Secure wrist strap for stable fit. Ideal for MMA and striking practice. Can be customized with your gym or brand logo.',
        },
        {
          id: 5,
          name: 'PG A11 Black Leather Boxing Gloves',
          category: 'Combat Sports',
          rating: 4.9,
          image: '/images/boxing-gloves.jpg',
          description: 'Made with genuine leather for durability. Comfortable padding for protection and impact control. Secure wrist strap for a stable fit. Ideal for bag work, mitt drills, and regular training. Can be customized with your gym or brand logo.',
        },
        {
          id: 6,
          name: 'PG A12 Black MMA Grappling Gloves',
          category: 'Combat Sports',
          rating: 4.8,
          image: '/images/products/pg-a12-grappling-gloves.jpg',
          description: 'Open-palm design for grip and control. Comfortable padding for sparring and drills. Secure wrist strap for a snug fit. Ideal for MMA training, grappling, and ground work. Can be customized with your gym or brand logo.',
        },
        {
          id: 7,
          name: 'PG A16 Black MMA Sparring Gloves',
          category: 'Combat Sports',
          rating: 4.8,
          image: '/images/boxing-gloves.jpg',
          description: 'Designed for sparring and partner drills. Comfortable padding for protection and support. Secure wrist strap for a stable fit. Ideal for MMA and striking practice. Can be customized with your gym or brand logo.',
        },
        {
          id: 8,
          name: 'PG A18 Black Focus Pads',
          category: 'Combat Sports',
          rating: 4.8,
          image: '/images/focus-pads.jpg',
          description: "Designed for precise striking and pad drills. Comfortable padding for trainer's hands. Secure straps for a stable grip. Great for boxing, MMA, and fitness training. Can be customized with your gym or brand logo.",
        },
        {
          id: 9,
          name: 'PG A19 Black Boxing Training Gloves',
          category: 'Combat Sports',
          rating: 4.7,
          image: '/images/boxing-gloves.jpg',
          description: 'Comfortable padding for training and bag work. Secure wrist strap for a stable fit. Classic black design for everyday use. Great for boxing, cardio, and gym sessions. Can be customized with your gym or brand logo.',
        },
      ],
    },
    {
      id: 'protective',
      title: 'Protective Gear',
      description: 'Complete protection for training and competition',
      products: [
        {
          id: 10,
          name: 'PG A4 Black Shin & Instep Guards',
          category: 'Protective Gear',
          rating: 4.9,
          image: '/images/shin-guards.jpg',
          description: 'Full coverage protection for shin and instep areas. High-density foam layering for impact absorption. Comfortable lining with secure straps for a snug fit. Durable outer material built for daily training. Can be customized with your gym or brand logo.',
          material: 'Outer: Synthetic PU Fabric, Inner: High-Density EVA Foam, Lining: Breathable Fabric',
          badge: 'Top Rated',
        },
        {
          id: 11,
          name: 'PG A8 White Shin & Instep Guard',
          category: 'Protective Gear',
          rating: 4.8,
          image: '/images/shin-guards.jpg',
          description: 'Protective coverage for shin and instep areas. Comfortable fit with secure straps. Durable design made for regular training. Ideal for striking drills, bag work, and sparring. Can be customized with your gym or brand logo.',
        },
        {
          id: 12,
          name: 'PG A9 Black MMA Shin Guards',
          category: 'Protective Gear',
          rating: 4.8,
          image: '/images/shin-guards.jpg',
          description: 'Designed for striking and sparring protection. Comfortable fit with secure straps. Lightweight yet supportive for training sessions. Ideal for MMA, kickboxing, and multi-discipline workouts. Can be customized with your gym or brand logo.',
        },
        {
          id: 13,
          name: 'PG A10 Black Kick Shield',
          category: 'Protective Gear',
          rating: 4.9,
          image: '/images/leg-guards.jpg',
          description: 'Designed for powerful kicks and knee strikes. Thick padding for impact absorption. Comfortable grip straps for secure handling. Ideal for striking drills and partner training. Can be customized with your gym or brand logo.',
          badge: 'Best Seller',
        },
        {
          id: 14,
          name: 'PG A13 Black Body Protector',
          category: 'Protective Gear',
          rating: 4.8,
          image: '/images/leg-guards.jpg',
          description: 'Full torso protection for striking drills. Thick padding to absorb impact. Adjustable straps for secure fit. Comfortable design for trainer and athlete use. Can be customized with your gym or brand logo.',
        },
        {
          id: 15,
          name: 'PG A14 Black Head Guard with Nose Protection Bar',
          category: 'Protective Gear',
          rating: 4.9,
          image: '/images/knee-pads.jpg',
          description: 'Full head coverage with added nose protection. Comfortable padding for training and sparring. Secure straps for a stable fit. Designed for boxing and contact training. Can be customized with your gym or brand logo.',
        },
        {
          id: 16,
          name: 'PG A17 Black Head Guard',
          category: 'Protective Gear',
          rating: 4.8,
          image: '/images/knee-pads.jpg',
          description: 'Full head protection for sparring and training. Comfortable padding with secure fit. Designed for boxing and MMA contact sessions. Classic black look for a professional feel. Can be customized with your gym or brand logo.',
        },
        {
          id: 17,
          name: 'PG A21 Black Head Guard',
          category: 'Protective Gear',
          rating: 4.8,
          image: '/images/knee-pads.jpg',
          description: 'Reliable head protection for training and sparring. Comfortable padding with secure strap fit. Designed for boxing and contact workouts. Classic black design for everyday use. Can be customized with your gym or brand logo.',
        },
        {
          id: 18,
          name: 'PG A22 Chest Protector',
          category: 'Protective Gear',
          rating: 4.8,
          image: '/images/leg-guards.jpg',
          description: 'Protects the chest and ribs during striking drills. Thick padding for impact absorption. Adjustable straps for a secure fit. Comfortable for trainer and athlete use. Can be customized with your gym or brand logo.',
        },
      ],
    },
    {
      id: 'apparel',
      title: 'Sports Apparel',
      description: 'Professional-grade clothing and performance wear',
      products: [
        {
          id: 19,
          name: 'PG A6 Black MMA Fight Shorts',
          category: 'Sports Apparel',
          rating: 4.9,
          image: '/images/products/pg-a6-fight-shorts.jpg',
          description: 'Designed for freedom of movement during training and competition. Comfortable fit with side slits for flexibility. Secure waistband for a snug, distraction-free feel. Ideal for MMA, grappling, and striking workouts. Can be customized with your gym or brand logo.',
          badge: 'Best Seller',
        },
      ],
    },
  ]

  return (
    <section className="w-full bg-black py-20">
      {sections.map((section) => (
        <ProductSection
          key={section.id}
          id={section.id}
          title={section.title}
          description={section.description}
          products={section.products}
        />
      ))}
    </section>
  )
}
