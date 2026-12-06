import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>MFE Header Footer</title>
        <meta
          name="description"
          content="Next.js Pages Router Micro-Frontend Host"
        />
      </Head>
      <main className="flex min-h-screen flex-col items-center justify-center bg-white text-black">
        <p>Header Footer</p>
      </main>
    </>
  );
}
