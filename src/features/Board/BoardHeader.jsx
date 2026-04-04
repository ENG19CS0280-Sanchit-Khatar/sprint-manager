export default function BoardHeaderRow({ statuses }) {
  return (
    <div className="Board-header-row">
      <div className="Board-header-cell Board-header-assignee" />
      {statuses.map((status) => (
        <div key={status} className="Board-header-cell">
          {status}
        </div>
      ))}
    </div>
  );
}
