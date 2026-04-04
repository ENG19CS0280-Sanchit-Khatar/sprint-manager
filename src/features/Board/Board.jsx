import { BOARD_STATUS_ORDER } from './Board.constants';
import { ASSIGNEES, ISSUES, SPRINTS } from './Board.mock';
import { createBoardSummary } from './Board.model';
import BoardGrid from './BoardGrid';
import BoardSummary from './BoardSummary';
import './Board.css';

export default function Board() {
  const summary = createBoardSummary({
    issues: ISSUES,
    assignees: ASSIGNEES,
    sprints: SPRINTS,
    statuses: BOARD_STATUS_ORDER,
  });

  return (
    <div className="Board-page">
      <h1>Board</h1>
      <BoardSummary summary={summary} />
      <BoardGrid assignees={ASSIGNEES} issues={ISSUES} sprints={SPRINTS} />
    </div>
  );
}
