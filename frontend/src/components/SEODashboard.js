import React from 'react';
import './SEODashboard.css';

const StatusIcon = ({ status }) => {
  if (status === 'valid') return <span className="status-icon valid">✅</span>;
  if (status === 'warning') return <span className="status-icon warning">⚠️</span>;
  if (status === 'error') return <span className="status-icon error">❌</span>;
  return null;
};

const TagItem = ({ title, status, value, issues }) => {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div className={`tag-item ${status}`}>
      <div className="tag-header" onClick={() => setExpanded(!expanded)}>
        <StatusIcon status={status} />
        <div className="tag-info">
          <div className="tag-title">{title}</div>
          {issues && issues.length > 0 && (
            <div className="tag-subtitle">
              {issues[0].message}
            </div>
          )}
        </div>
      </div>
      {expanded && value && (
        <div className="tag-details">
          <div className="tag-value">
            {typeof value === 'object' ? (
              <pre>{JSON.stringify(value, null, 2)}</pre>
            ) : (
              <div>{value}</div>
            )}
          </div>
          {issues && issues.length > 0 && (
            <div className="tag-issues">
              {issues.map((issue, idx) => (
                <div key={idx} className={`issue-item ${issue.type}`}>
                  {issue.message}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const SEODashboard = ({ tagStatuses }) => {
  return (
    <div className="seo-dashboard">
      <h2 className="dashboard-title">Meta Tags</h2>
      <div className="tags-list">
        <TagItem
          title="Title"
          status={tagStatuses.title.status}
          value={tagStatuses.title.value}
          issues={tagStatuses.title.issues}
        />
        <TagItem
          title="Description"
          status={tagStatuses.description.status}
          value={tagStatuses.description.value}
          issues={tagStatuses.description.issues}
        />
        <TagItem
          title="Canonical"
          status={tagStatuses.canonical.status}
          value={tagStatuses.canonical.value}
          issues={tagStatuses.canonical.issues}
        />
        <TagItem
          title="Robots"
          status={tagStatuses.robots.status}
          value={tagStatuses.robots.value}
          issues={tagStatuses.robots.issues}
        />
        <TagItem
          title="Open Graph"
          status={tagStatuses.openGraph.status}
          value={tagStatuses.openGraph.value}
          issues={tagStatuses.openGraph.issues}
        />
        <TagItem
          title="Twitter Card"
          status={tagStatuses.twitterCard.status}
          value={tagStatuses.twitterCard.value}
          issues={tagStatuses.twitterCard.issues}
        />
      </div>
    </div>
  );
};

export default SEODashboard;
