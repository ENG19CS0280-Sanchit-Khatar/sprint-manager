/**
 * Issue (Card) shape
 */
export function createIssue({
  id,
  title,
  projectId,
  assigneeId,
  status,
  type,
  startDate = null,
  endDate = null,
  sprintId = null,
}) {
  return {
    id,
    title,
    projectId,
    assigneeId,
    status,
    type,
    startDate,
    endDate,
    sprintId,
  };
}

/**
 * Derived field: duration in days (read-only)
 * Returns number or null if dates are incomplete
 */
export function calculateDuration(startDate, endDate) {
  if (!startDate || !endDate) return null;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffMs = end - start;
  if (diffMs < 0) return null;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function findAssigneeById(assignees, assigneeId) {
  return assignees.find((assignee) => assignee.id === assigneeId) ?? null;
}

export function findSprintById(sprints, sprintId) {
  return sprints.find((sprint) => sprint.id === sprintId) ?? null;
}

export function formatDisplayDate(dateString) {
  if (!dateString) return null;

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function getDateCoverage(issues) {
  const starts = issues
    .map((issue) => issue.startDate)
    .filter(Boolean)
    .map((date) => new Date(date))
    .filter((date) => !Number.isNaN(date.getTime()));
  const ends = issues
    .map((issue) => issue.endDate)
    .filter(Boolean)
    .map((date) => new Date(date))
    .filter((date) => !Number.isNaN(date.getTime()));

  if (starts.length === 0 || ends.length === 0) {
    return null;
  }

  const earliestStart = new Date(Math.min(...starts));
  const latestEnd = new Date(Math.max(...ends));

  if (latestEnd < earliestStart) {
    return null;
  }

  return {
    startDate: formatDisplayDate(earliestStart.toISOString()),
    endDate: formatDisplayDate(latestEnd.toISOString()),
  };
}

export function createBoardSummary({
  issues,
  assignees,
  sprints,
  statuses,
}) {
  const activeSprint = sprints.find((sprint) => sprint.isActive) ?? null;
  const issuesByStatus = statuses.map((status) => ({
    status,
    count: issues.filter((issue) => issue.status === status).length,
  }));

  return {
    activeSprintName: activeSprint?.name ?? 'No active sprint',
    totalIssues: issues.length,
    totalAssignees: assignees.length,
    issuesByStatus,
    dateCoverage: getDateCoverage(issues),
  };
}
