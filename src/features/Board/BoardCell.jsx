import { findSprintById, formatDisplayDate } from './Board.model';
import BoardCard from './BoardCard';

export default function BoardCell({ status, assignee, issues, sprints }) {
  const cellIssues = issues.filter(
    (i) => i.status === status && i.assigneeId === assignee.id
  );

  return (
    <div className="Board-cell">
      {cellIssues.length === 0 ? (
        <div className="Board-empty">—</div>
      ) : (
        cellIssues.map((issue) => {
          const sprint = findSprintById(sprints, issue.sprintId);

          return (
            <BoardCard
              key={issue.id}
              issue={issue}
              assigneeName={assignee.name}
              sprintName={sprint?.name ?? 'No sprint'}
              startDateLabel={formatDisplayDate(issue.startDate) ?? 'Not set'}
              endDateLabel={formatDisplayDate(issue.endDate) ?? 'Not set'}
            />
          );
        })
      )}
    </div>
  );
}
