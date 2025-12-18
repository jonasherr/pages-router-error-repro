import "@/styles/globals.css";
import type { AppProps } from "next/app";
import LanguageSelector from "@/components/LanguageSelector";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <LanguageSelector />
      <Component {...pageProps} />
    </>
  );
}
