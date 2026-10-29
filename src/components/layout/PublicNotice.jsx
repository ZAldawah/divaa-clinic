export default function PublicNotice() {
  return <aside className="public-notice" aria-label="Essential data notice">
    <div className="content-width">
      <strong>Essential only</strong>
      <span>Essential data helps deliver and protect this site. Optional analytics and advertising tracking are not currently enabled.</span>
      <span className="public-notice-status" role="status">Essential only is active.</span>
      <button type="button" disabled aria-describedby="optional-unavailable">Allow optional</button>
      <span id="optional-unavailable">Optional collection is unavailable.</span>
    </div>
  </aside>;
}
