export function StatusBar({ saved }: { saved: string }) {
  return (
    <footer className="status-bar">
      <span className="saved" role="status">
        {saved}
      </span>
    </footer>
  );
}
