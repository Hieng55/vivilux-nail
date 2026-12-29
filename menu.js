// Each row contains a service, its price or price options, and optional details.
const finishes = (dry, gel) => [
  ["Dazzle Dry", dry],
  ["Gel Polish", gel],
];
const builder = [
  ["Overlay on Natural Nails", 65],
  ["Regular Length", 75],
  ["Long", 85],
  ["Add Gel Color", "+10"],
];
export default [
  [
    "Manicure",
    [
      [
        "Classic Manicure",
        28,
        "Soaking, shaping, buffing, cuticle care, and moisturizing massage. Finished with Dazzle Dry base and top coats.",
      ],
      [
        "Classic Gel Manicure",
        43,
        "Soaking, shaping, buffing, cuticle care, and moisturizing massage, finished with gel polish.",
      ],
      [
        "21-Day Gel Manicure",
        55,
        "Soaking, shaping, buffing, cuticle care, and moisturizing massage. A specialized three-layer base system designed for up to 21 days of chip-free wear. The thin, natural-looking application is ideal for weak nails or nails that have recently had extensions removed.",
      ],
      [
        "Deluxe Manicure",
        finishes(45, 55),
        "Elevate your manicure with a vegan collagen-infused glove enriched with mint and botanical extracts to soothe and deeply hydrate your skin, leaving your hands softer, smoother, and nourished.",
      ],
    ],
  ],
  [
    "Pedicure",
    [
      [
        "Deluxe Pedicure",
        finishes(55, 65),
        "Soaking, shaping, buffing, cuticle care, light callus removal, natural exfoliating sugar scrub with fresh orange, foot mask, moisturizing treatment, hot stone massage, and paraffin treatment for the heels.",
      ],
      [
        "Vivilux Pedicure",
        finishes(75, 85),
        "Transform your service into a moment of restorative self-care. Includes a soothing neck warmer, soaking, shaping, buffing, cuticle care, callus removal, natural exfoliating sugar scrub with fresh orange, hydrating steam treatment, foot mask, moisturizing treatment, relaxing hot stone massage, and full-foot paraffin treatment.",
      ],
    ],
  ],
  [
    "BIAB & Builder Gel",
    [
      [
        "BIAB Gel Manicure",
        [
          ["Regular", 65],
          ["Add Gel Color", "+10"],
        ],
        "Gentle nail preparation using a fine-grit bit, cuticle care, BIAB gel application, filing, smoothing, and moisturizing.",
      ],
      [
        "BIAB vs. Builder Gel",
        null,
        "BIAB comes in a bottle with a built-in brush and is ideal for strengthening and overlaying natural nails. Traditional builder gel often comes in a pot, has a thicker consistency, and is better suited for extensions.",
      ],
      [
        "Builder Gel Application",
        builder,
        "Nail shaping, cuticle care, and builder gel application to create a structured, strengthening, long-lasting manicure. Finished with gel polish, cuticle oil, and hand cream.",
      ],
      [
        "Builder Gel Fill",
        builder,
        "Existing gel polish is carefully removed, followed by nail shaping and cuticle care. Builder gel is applied to rebalance and strengthen the existing nail structure. Finished with gel polish, cuticle oil, and hand cream.</p><p><em>For best results, builder gel is limited to two fills before a removal and fresh set are recommended. Builder gel applied at another salon must be removed before a new application.</em>",
      ],
      ["Hybrid Tap Gel", 75, "With gel color +$10"],
    ],
  ],
  [
    "Aprés Gel-X Extensions",
    [
      ["Gel-X Short", 60],
      ["Gel-X Medium", 65],
      ["Gel-X Long", 70],
      ["Add Gel Color", "+10"],
    ],
  ],
  [
    "Dip Powder",
    [
      ["Dip Powder", 60],
      ["Dip Powder with Tips", 70],
      ["French Dip", 75],
      ["Ombré Dip", 80],
      ["Soak-Off with Service", 5],
    ],
  ],
  [
    "Press-On Nails",
    [
      ["Medium", 55],
      ["Long", 60],
      [
        "Why We Love It",
        null,
        "<strong>Handcrafted Details</strong> — Artful finishes, made to stand out.<br><strong>Your Shape. Your Fit.</strong> — Choose the shape and size that work for you.<br><strong>Wear It Your Way</strong> — A polished look, whenever you want it.<br><strong>A Size for Everyone</strong> — Available in a full range of sizes to ensure a comfortable, natural-looking fit.",
      ],
    ],
  ],
  [
    "Nail Removal",
    [
      ["Gel-X, Builder Gel or TAP Gel Removal with Services", 10],
      [
        "Gel-X, Builder Gel or TAP Gel Removal Only",
        20,
        "Gel extensions are gently buffed and wrapped in acetone-soaked foil. A warm hand wrap helps soften the gel for careful removal while protecting the natural nails.",
      ],
    ],
  ],
  [
    "Waxing",
    [
      ["Brow Wax", 20, "Shape and define your beautiful brows with waxing."],
      ["Lip Wax", 15, "Removal of unwanted hair from the upper lip."],
      [
        "Brow & Lip Wax",
        30,
        "Shape and define your brows with waxing or tweezing, while removing unwanted hair from the upper lip.",
      ],
      [
        "Chin Wax",
        15,
        "Hair removal from below the lower lip to just below the jawline.",
      ],
      ["Cheek Wax", 15, "Removal of unwanted facial hair from the cheeks."],
      [
        "Full Face Wax with Brows",
        50,
        "Hair removal from the sideburns, cheeks, chin, upper lip, forehead, and brows.",
      ],
      ["Foot Wax", 15, "Hair removal from the top of the feet and toes."],
      [
        "Lower Leg Wax",
        35,
        "Hair removal from the toes to the top of the knee.",
      ],
    ],
  ],
  [
    "Add-On Services",
    [
      ["French Polish (+10 min)", 10],
      ["5-Minute Neck & Shoulder Massage", 10],
      ["10-Minute Neck & Shoulder Massage", 15],
      ["Recharge Under-Eye Treatment", 10],
    ],
  ],
];

export const refreshments = [
  ["guava", "Guava Juice"],
  ["trio", "Trio Fruit", "Passion Fruit, Mango, Raspberry & Sparkling Lime"],
  ["blue-hawaiian", "Blue Hawaiian Soda"],
  ["pomegranate", "Pomegranate Juice"],
  ["sweet-tea", "Sweet Tea with Lemon"],
  ["coffee", "Vietnamese Himalayan Salt Coffee"],
  ["green-tea", "Green Tea with Lemon & Honey"],
  ["chrysanthemum", "Chrysanthemum Tea with Honey"],
  ["snacks", "Complimentary Snacks"],
];
