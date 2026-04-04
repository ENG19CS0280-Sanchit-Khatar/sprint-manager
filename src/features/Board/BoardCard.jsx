import { calculateDuration } from './Board.model';

export default function BoardCard({
  issue,
  assigneeName,
  sprintName,
  startDateLabel,
  endDateLabel,
}) {
  const duration = calculateDuration(issue.startDate, issue.endDate);

  return (
    <div className="Board-card">
      <div className="Board-card-title">{issue.title}</div>
      <div className="Board-card-meta">
        <span className="badge">{issue.type}</span>
        <span className="Board-card-chip">{assigneeName}</span>
        <span className="Board-card-chip">{sprintName}</span>
        {duration !== null && <span className="duration">{duration}d</span>}
      </div>
      <div className="Board-card-dates">
        <span>Start: {startDateLabel}</span>
        <span>End: {endDateLabel}</span>
      </div>
    </div>
  );
}
