export default function BoardSummary({ summary }) {
  return (
    <section className="Board-summary" aria-label="Board summary">
      <div className="Board-summary-card">
        <span className="Board-summary-label">Active Sprint</span>
        <strong>{summary.activeSprintName}</strong>
      </div>

      <div className="Board-summary-card">
        <span className="Board-summary-label">Issues</span>
        <strong>{summary.totalIssues}</strong>
      </div>

      <div className="Board-summary-card">
        <span className="Board-summary-label">Assignees</span>
        <strong>{summary.totalAssignees}</strong>
      </div>

      <div className="Board-summary-card Board-summary-coverage">
        <span className="Board-summary-label">Date Coverage</span>
        <strong>
          {summary.dateCoverage
            ? `${summary.dateCoverage.startDate} - ${summary.dateCoverage.endDate}`
            : 'No date coverage'}
        </strong>
      </div>

      <div className="Board-summary-card Board-summary-statuses">
        <span className="Board-summary-label">By Status</span>
        <div className="Board-summary-status-list">
          {summary.issuesByStatus.map((item) => (
            <span key={item.status} className="Board-summary-status-item">
              {item.status}: {item.count}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
