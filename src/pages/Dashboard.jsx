import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ContentContext } from '../context/ContentContext';
import { FileText, CheckCircle } from 'lucide-react';

const ContentCard = React.memo(({ article }) => (
  <div className="content-card">
    <h3 className="card-title">{article.title}</h3>
    <p className="card-body">{article.body}</p>
    <div className="card-footer">
      <span className={`badge ${article.status}`}>
        {article.status.toUpperCase()}
      </span>
      <Link to={`/editor/${article.id}`} className="edit-link" aria-label={`Edit ${article.title}`}>
        Edit
      </Link>
    </div>
  </div>
));

export default function Dashboard() {
  const { articles } = useContext(ContentContext);

  const drafts = useMemo(() => articles.filter(a => a.status === 'draft'), [articles]);
  const published = useMemo(() => articles.filter(a => a.status === 'published'), [articles]);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Content Overview</h2>
      
      <div className="dashboard-grid">
        <div className="column">
          <h3 className="column-title">
            <FileText color="#d97706" aria-hidden="true" /> Drafts ({drafts.length})
          </h3>
          <div className="content-list" role="list">
            {drafts.length === 0 ? <p className="empty-state">No drafts available.</p> : drafts.map(article => <ContentCard key={article.id} article={article} />)}
          </div>
        </div>

        <div className="column">
          <h3 className="column-title">
            <CheckCircle color="#059669" aria-hidden="true" /> Published ({published.length})
          </h3>
          <div className="content-list" role="list">
            {published.length === 0 ? <p className="empty-state">No published content.</p> : published.map(article => <ContentCard key={article.id} article={article} />)}
          </div>
        </div>
      </div>
    </div>
  );
}