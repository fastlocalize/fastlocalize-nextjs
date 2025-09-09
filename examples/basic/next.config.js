const { withFastLocalize } = require("@fastlocalize/nextjs");

const nextConfig = {
  // Your existing Next.js config
  experimental: {
    // Enable if needed
    // serverComponentsExternalPackages: ["@fastlocalize/nextjs"]
  },
};

module.exports = withFastLocalize("./i18n/request")(nextConfig);