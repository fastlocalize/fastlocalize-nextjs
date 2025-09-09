# @fastlocalize/nextjs

[![npm version](https://badge.fury.io/js/@fastlocalize/nextjs.svg)](https://badge.fury.io/js/@fastlocalize/nextjs)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

FastLocalize Next.js plugin that provides seamless integration with the FastLocalize platform for automatic internationalization and real-time translation management.

## ✨ Features

- 🚀 **Zero-config Setup** - Get i18n running in minutes
- 🔄 **Auto Collection** - Automatically submit missing translation keys in development
- 🌍 **Full App Router Support** - Native support for Next.js 13+ App Router
- 📱 **Built-in Routing** - Automatic locale detection and routing
- 🎯 **TypeScript First** - Complete type safety and IntelliSense support
- ⚡ **Performance Optimized** - Minimal runtime overhead
- 🛠️ **Developer Friendly** - Rich development tools and error messages

## 📦 Installation

```bash
npm install @fastlocalize/nextjs next-intl
```

Or using other package managers:

```bash
pnpm add @fastlocalize/nextjs next-intl
yarn add @fastlocalize/nextjs next-intl
```

## 🚀 Quick Start

### 1. Environment Setup

Create `.env.local` in your project root:

```env
NEXT_PUBLIC_FASTLOCALIZE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FASTLOCALIZE_SECRET=your_secret_key
NEXT_PUBLIC_FASTLOCALIZE_API_URL=https://api.fastlocalize.com
NEXT_PUBLIC_FASTLOCALIZE_LIVEBOX=latest
```

### 2. Locale Configuration

Create `i18n/config.ts`:

```typescript
import { LocaleConfig } from "@fastlocalize/nextjs";

export const localeConfig: LocaleConfig = {
  locales: ["en", "zh-CN", "ja"],
  defaultLocale: "en",
  localeNames: {
    en: "English",
    "zh-CN": "简体中文",
    ja: "日本語",
  },
};
```

### 3. Request Configuration

Create `i18n/request.ts`:

```typescript
import { createFastLocalizeRequestConfig } from "@fastlocalize/nextjs";
import { localeConfig } from "./config";

export default createFastLocalizeRequestConfig(
  localeConfig,
  async (locale: string) => {
    return (await import(`./locales/${locale}.json`)).default;
  }
);
```

### 4. Routing Configuration

Create `i18n/routing.ts`:

```typescript
import { createFastLocalizeRouting } from "@fastlocalize/nextjs";
import { localeConfig } from "./config";

export const { routing, Link, redirect, usePathname, useRouter, getPathname } =
  createFastLocalizeRouting(localeConfig);
```

### 5. Next.js Configuration

Update `next.config.js`:

```javascript
const { withFastLocalize } = require("@fastlocalize/nextjs");

const nextConfig = {
  // Your existing config
};

module.exports = withFastLocalize("./i18n/request")(nextConfig);
```

### 6. Middleware Setup

Create `middleware.ts`:

```typescript
import { createFastLocalizeMiddleware, defaultMiddlewareConfig } from "@fastlocalize/nextjs";
import { localeConfig } from "./i18n/config";

export default createFastLocalizeMiddleware(localeConfig);
export const config = defaultMiddlewareConfig;
```

### 7. Root Layout Setup

Update `app/[locale]/layout.tsx`:

```typescript
import {
  FastLocalizeProvider,
  getFastLocalizeConfig,
} from "@fastlocalize/nextjs";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { localeConfig } from "@/i18n/config";

export async function generateStaticParams() {
  return localeConfig.locales.map((locale) => ({ locale }));
}

interface LayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function RootLayout({
  children,
  params: { locale },
}: LayoutProps) {
  if (!localeConfig.locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const fastLocalizeConfig = getFastLocalizeConfig();

  return (
    <html lang={locale}>
      <body>
        <FastLocalizeProvider
          locale={locale}
          messages={messages}
          config={fastLocalizeConfig}
        >
          {children}
        </FastLocalizeProvider>
      </body>
    </html>
  );
}
```

### 8. Using Translations

In your components:

```typescript
import { useT, Link } from "@fastlocalize/nextjs";

export default function HomePage() {
  const t = useT("HomePage");

  return (
    <div>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      <Link href="/about">{t("aboutLink")}</Link>
    </div>
  );
}
```

## 📚 API Reference

### Components

#### `FastLocalizeProvider`

Main provider component that wraps your application with FastLocalize functionality.

```typescript
interface FastLocalizeProviderProps {
  children: React.ReactNode;
  locale: string;
  messages: any;
  config: FastLocalizeConfig;
}
```

### Configuration Types

#### `FastLocalizeConfig`

```typescript
interface FastLocalizeConfig {
  projectId: string;                    // FastLocalize project ID
  secret: string;                       // FastLocalize secret key
  apiUrl?: string;                     // API URL, defaults to https://api.fastlocalize.com
  livebox?: string;                    // Livebox name, defaults to "latest"
  enableMissingKeySubmission?: boolean; // Auto-submit missing keys, defaults to true
}
```

#### `LocaleConfig`

```typescript
interface LocaleConfig {
  locales: string[];                           // Supported locales
  defaultLocale: string;                       // Default locale
  localeNames?: Record<string, string>;        // Display names for locales
  localePrefix?: 'as-needed' | 'always' | 'never'; // Route prefix strategy
  localeDetection?: boolean;                   // Enable automatic locale detection
}
```

### Utility Functions

#### `createFastLocalizeRouting(config)`

Creates routing configuration and navigation helpers:

```typescript
const { routing, Link, redirect, usePathname, useRouter, getPathname } = 
  createFastLocalizeRouting(localeConfig);
```

#### `createFastLocalizeMiddleware(config)`

Creates Next.js middleware:

```typescript
export default createFastLocalizeMiddleware(localeConfig);
```

#### `createFastLocalizeRequestConfig(config, messageLoader)`

Creates request configuration:

```typescript
export default createFastLocalizeRequestConfig(
  localeConfig,
  async (locale) => await loadMessages(locale)
);
```

#### `getFastLocalizeConfig()`

Reads FastLocalize configuration from environment variables.

#### `withFastLocalize(requestConfigPath?)`

Next.js configuration wrapper:

```typescript
module.exports = withFastLocalize("./i18n/request")(nextConfig);
```

### Hooks

All next-intl hooks are re-exported for convenience:

```typescript
import { useT, useTranslations, useLocale, useMessages } from "@fastlocalize/nextjs";

// Usage in components
const t = useT("namespace");           // Alias for useTranslations
const locale = useLocale();            // Current locale
const messages = useMessages();        // Current messages
```

## 🔧 Advanced Usage

### Custom Message Loading

```typescript
// i18n/request.ts
export default createFastLocalizeRequestConfig(
  localeConfig,
  async (locale: string) => {
    // Load from API
    const response = await fetch(`/api/translations/${locale}`);
    return await response.json();
    
    // Or merge from multiple sources
    const [common, specific] = await Promise.all([
      import(`./locales/common/${locale}.json`),
      import(`./locales/specific/${locale}.json`),
    ]);
    
    return {
      ...common.default,
      ...specific.default,
    };
  }
);
```

### Disable Auto Submission

Via environment variable:

```env
NEXT_PUBLIC_FASTLOCALIZE_ENABLE_MISSING_KEY_SUBMISSION=false
```

Or in configuration:

```typescript
const config: FastLocalizeConfig = {
  // ... other config
  enableMissingKeySubmission: false,
};
```

### Custom Middleware Configuration

```typescript
// middleware.ts
import { createFastLocalizeMiddleware } from "@fastlocalize/nextjs";
import { localeConfig } from "./i18n/config";

export default createFastLocalizeMiddleware(localeConfig);

export const config = {
  matcher: [
    // Custom matcher rules
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
```

## 🚧 Migration

### From Direct next-intl Usage

1. **Replace Provider**:
   ```typescript
   // Before
   <NextIntlClientProvider messages={messages} locale={locale}>
   
   // After  
   <FastLocalizeProvider messages={messages} locale={locale} config={config}>
   ```

2. **Update Routing Setup**:
   ```typescript
   // Before
   import { createNavigation } from "next-intl/navigation";
   
   // After
   import { createFastLocalizeRouting } from "@fastlocalize/nextjs";
   ```

3. **Add FastLocalize Environment Variables**

4. **Update Middleware**:
   ```typescript
   // Before
   import createMiddleware from 'next-intl/middleware';
   
   // After
   import { createFastLocalizeMiddleware } from "@fastlocalize/nextjs";
   ```

## 🐛 Troubleshooting

### Missing Keys Not Being Submitted

1. Ensure you're in development mode (`NODE_ENV=development`)
2. Check that `enableMissingKeySubmission` is not set to `false`
3. Verify your FastLocalize credentials are correct
4. Check browser console for error messages

### Locale Detection Not Working

1. Verify the locale is included in the `locales` array
2. Check that middleware is properly configured
3. Ensure middleware matcher is not excluding your routes

### TypeScript Errors

Make sure you have the required type dependencies installed:

```bash
npm install --save-dev @types/react @types/node
```

## 📝 Example Project

Check the `examples/basic/` directory for a complete example project including:

- ✅ Complete configuration files
- ✅ Example pages and components
- ✅ Multi-language content
- ✅ Routing and navigation examples

To run the example:

```bash
cd examples/basic
npm install
npm run dev
```

## 🤝 Contributing

Issues and Pull Requests are welcome!

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Related Links

- [FastLocalize Website](https://fastlocalize.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [next-intl Documentation](https://next-intl-docs.vercel.app/)

## 📞 Support

If you have questions, please contact us via:

- 📧 Email: support@fastlocalize.com
- 🐛 GitHub Issues: [Submit an Issue](https://github.com/fastlocalize/fastlocalize/issues)
- 📖 Documentation: [View Docs](https://docs.fastlocalize.com)