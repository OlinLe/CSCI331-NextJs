import GitHubInfo from "../components/GitHubInfo";

export default function GitHubPage() {
  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <h1>Project Info & GitHub</h1>
      <GitHubInfo />
    </main>
  );
}

