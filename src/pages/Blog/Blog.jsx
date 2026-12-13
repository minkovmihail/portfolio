import { posts } from '../../content.js';
import './Blog.scss';

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function Blog() {
  return (
    <div className="page__inner blog">
      <header className="blog__header">
        <h1>Blog</h1>
        <p>
          Placeholder intro. Describe what you write about and who it is for.
        </p>
      </header>

      <ul className="post-list">
        {posts.map(({ title, date, readTime, excerpt, tags }) => (
          <li key={title}>
            <a className="post-list__link" href={`#/blog/${title.toLowerCase().replaceAll(' ', '-')}`}>
              <div className="post-list__meta">
                <time className="post-list__date" dateTime={date}>
                  {formatDate(date)}
                </time>
                <span>{readTime}</span>
              </div>
              <h2 className="post-list__title">{title}</h2>
              <p className="post-list__excerpt">{excerpt}</p>
              <ul className="post-list__tags" aria-label="Tags">
                {tags.map((tag) => (
                  <li className="post-list__tag" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
