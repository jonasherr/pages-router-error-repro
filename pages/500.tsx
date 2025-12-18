import type { GetStaticProps } from "next";

interface ErrorPageProps {
  locale: string;
}

function ErrorPage({ locale }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-zinc-900 dark:text-zinc-50">
          500
        </h1>
        <p className="mt-4 text-xl text-zinc-600 dark:text-zinc-400">
          An error 500 occurred on server
        </p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
          Current locale: <span className="font-mono font-semibold">{locale}</span>
        </p>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<ErrorPageProps> = async (context) => {
  return {
    props: {
      locale: context.locale || "en-US",
    },
  };
};

export default ErrorPage;
