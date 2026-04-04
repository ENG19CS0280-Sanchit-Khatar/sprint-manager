import BoardCell from './BoardCell';

export default function BoardSwimlane({ assignee, statuses, issues, sprints }) {
  return (
    <div className="Board-swimlane">
      <div className="Board-assignee">{assignee.name}</div>

      {statuses.map((status) => (
        <BoardCell
          key={status}
          status={status}
          assignee={assignee}
          issues={issues}
          sprints={sprints}
        />
      ))}
    </div>
  );
}
