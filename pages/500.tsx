import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

function ErrorPage() {
  const { t, i18n } = useTranslation("error");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-zinc-900 dark:text-zinc-50">
          {t("500.title")}
        </h1>
        <p className="mt-4 text-xl text-zinc-600 dark:text-zinc-400">
          {t("500.message")}
        </p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
          {t("500.locale_label")}{" "}
          <span className="font-mono font-semibold">{i18n.language}</span>
        </p>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["error", "common"])),
    },
  };
};

export default ErrorPage;
