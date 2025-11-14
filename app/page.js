import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <h1>CSCI 331 NextJS Homework - user41</h1>
      <p>Select a component to view:</p>
      <ul>
        <li>
          <Link href="/counters">Counters component</Link>
        </li>
        <li>
          <Link href="/github">GitHub paragraph component</Link>
        </li>
        <li>
          <Link href="/store">Store + search bar component</Link>
        </li>
      </ul>
    </main>
  );
}

