import { useT, Link } from "@fastlocalize/nextjs";

export default function HomePage() {
  const t = useT("HomePage");

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{t("title")}</h1>
      <p className="text-lg mb-4">{t("description")}</p>
      
      <nav className="mb-8">
        <h2 className="text-xl font-semibold mb-4">{t("navigation")}</h2>
        <ul className="space-y-2">
          <li>
            <Link href="/about" className="text-blue-600 hover:underline">
              {t("aboutLink")}
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-blue-600 hover:underline">
              {t("contactLink")}
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">{t("features")}</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>{t("feature1")}</li>
          <li>{t("feature2")}</li>
          <li>{t("feature3")}</li>
        </ul>
      </div>
    </main>
  );
}