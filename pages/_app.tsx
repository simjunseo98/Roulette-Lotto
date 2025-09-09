import type { AppProps } from "next/app";
import GlobalStyles from "@/styles/globals";
import Head from "next/head";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </Head>
      <GlobalStyles />
      <Component {...pageProps} />
    </>
  );
}
