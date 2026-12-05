import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>MFE Host</title>
        <meta name="description" content="Next.js Pages Router Micro-Frontend Host" />
      </Head>
      <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-8 text-zinc-900 dark:bg-black dark:text-zinc-50">
        <p>Header Footer</p>
      </main>
    </>
  );
}
