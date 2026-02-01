const Deal = require('../models/Deal');

const seedDeals = async () => {
  const existingDeals = await Deal.countDocuments();

  // Avoid reseeding every restart
  if (existingDeals > 0) return;

  await Deal.insertMany([
    {
      title: "AWS Cloud Credits",
      description: "Get credits to scale your startup infrastructure.",
      category: "Cloud",
      partnerName: "Amazon Web Services",
      discountDetails: "$5,000 in cloud credits",
      accessLevel: "verified",
      eligibilityText: "For registered startups less than 2 years old.",
    },
    {
      title: "Notion Team Plan",
      description: "Collaborate and organize your team knowledge.",
      category: "Productivity",
      partnerName: "Notion",
      discountDetails: "6 months free Team plan",
      accessLevel: "public",
      eligibilityText: "Available to all registered users.",
    },
  ]);

  console.log("Deals seeded");
};

module.exports = seedDeals;
