import { BOARD_STATUS_ORDER } from './Board.constants';
import BoardHeader from './BoardHeader';
import BoardSwimlane from './BoardSwimlane';

export default function BoardGrid({ assignees, issues, sprints }) {
  return (
    <div className="Board-grid">
      <BoardHeader statuses={BOARD_STATUS_ORDER} />
      {assignees.map((assignee) => (
        <BoardSwimlane
          key={assignee.id}
          assignee={assignee}
          statuses={BOARD_STATUS_ORDER}
          issues={issues}
          sprints={sprints}
        />
      ))}
    </div>
  );
}
