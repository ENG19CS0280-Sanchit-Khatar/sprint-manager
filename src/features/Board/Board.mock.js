import { BOARD_STATUSES, ITEM_TYPES } from './Board.constants';
import { createIssue } from './Board.model';

export const ASSIGNEES = [
  { id: 'u1', name: 'Alice' },
  { id: 'u2', name: 'Bob' },
  { id: 'u3', name: 'Charlie' },
];

export const PROJECTS = [{ id: 'p1', name: 'Sprint Manager' }];

export const SPRINTS = [{ id: 's1', name: 'Sprint 1', isActive: true }];

export const ISSUES = [
  createIssue({
    id: 'i1',
    title: 'Setup project routing',
    projectId: 'p1',
    assigneeId: 'u1',
    status: BOARD_STATUSES.TODO,
    type: ITEM_TYPES.TASK,
    startDate: '2025-03-01',
    endDate: '2025-03-03',
    sprintId: 's1',
  }),
  createIssue({
    id: 'i2',
    title: 'Fix auth redirect',
    projectId: 'p1',
    assigneeId: 'u2',
    status: BOARD_STATUSES.IN_PROGRESS,
    type: ITEM_TYPES.BUG,
    startDate: '2025-03-02',
    endDate: '2025-03-04',
    sprintId: 's1',
  }),
  createIssue({
    id: 'i3',
    title: 'Board layout skeleton',
    projectId: 'p1',
    assigneeId: 'u1',
    status: BOARD_STATUSES.IN_REVIEW,
    type: ITEM_TYPES.TASK,
    sprintId: 's1',
  }),
  createIssue({
    id: 'i4',
    title: 'Sprint page skeleton',
    projectId: 'p1',
    assigneeId: 'u3',
    status: BOARD_STATUSES.IN_TESTING,
    type: ITEM_TYPES.TASK,
    sprintId: 's1',
  }),
  createIssue({
    id: 'i5',
    title: 'Deploy preview',
    projectId: 'p1',
    assigneeId: 'u2',
    status: BOARD_STATUSES.DONE,
    type: ITEM_TYPES.TASK,
    sprintId: 's1',
  }),
];
