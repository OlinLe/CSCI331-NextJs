import Counter from "../components/Counter";

export default function CountersPage() {
  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <h1>Counters</h1>
      <p>
        Two instances of the same counter component, using different props for
        step size and button color. Each counter resets to 0 when the value
        exceeds 10.
      </p>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Counter
          step={1}
          buttonColor="teal"
          label="Counter 1 (increments by 1)"
        />
        <Counter
          step={2}
          buttonColor="purple"
          label="Counter 2 (increments by 2)"
        />
      </div>
    </main>
  );
}

