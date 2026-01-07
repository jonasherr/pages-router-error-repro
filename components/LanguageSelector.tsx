import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from 'next-i18next';

const getLocaleNameKey = (locale: string): string => {
  const mapping: Record<string, string> = {
    'en': 'language_selector.english',
    'fr': 'language_selector.french',
    'nl': 'language_selector.dutch',
  };
  return mapping[locale] || locale;
};

export default function LanguageSelector() {
  const router = useRouter();
  const { t } = useTranslation('common');
  const { locales, locale: currentLocale, pathname, query, asPath } = router;

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <title>Translate Icon</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
            />
          </svg>
          {t(getLocaleNameKey(currentLocale || 'en'))}
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <title>Open Menu Icon</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        <div className="pointer-events-none invisible absolute right-0 mt-2 w-48 rounded-lg border border-zinc-300 bg-white opacity-0 shadow-lg transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="py-1">
            {locales?.map((locale) => (
              <Link
                key={locale}
                href={{ pathname, query }}
                as={asPath}
                locale={locale}
                className={`block px-4 py-2 text-sm transition hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                  locale === currentLocale
                    ? "font-semibold text-zinc-900 dark:text-zinc-100"
                    : "text-zinc-700 dark:text-zinc-300"
                }`}
              >
                {t(getLocaleNameKey(locale))}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
