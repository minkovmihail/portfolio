import { useMemo, useState } from 'react';
import { posts } from '../../content.js';
import './Blog.scss';

const ALL = 'all';

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function Blog() {
  const [tagFilter, setTagFilter] = useState(ALL);

  const tags = useMemo(
    () => [...new Set(posts.flatMap(({ tags: postTags }) => postTags))].sort(),
    []
  );

  const visiblePosts =
    tagFilter === ALL
      ? posts
      : posts.filter(({ tags: postTags }) => postTags.includes(tagFilter));

  return (
    <div className="page__inner blog">
      <header className="blog__header">
        <h1>Blog</h1>
        <p>Thoughts on frontend, design systems and more</p>
      </header>

      <div className="blog__filters" role="group" aria-label="Filter posts by tag">
        <button
          type="button"
          className={`blog__chip${tagFilter === ALL ? ' blog__chip--active' : ''}`}
          aria-pressed={tagFilter === ALL}
          onClick={() => setTagFilter(ALL)}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`blog__chip${tagFilter === tag ? ' blog__chip--active' : ''}`}
            aria-pressed={tagFilter === tag}
            onClick={() => setTagFilter(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <ul className="post-list">
        {visiblePosts.map(({ title, date, readTime, excerpt, tags: postTags }) => (
          <li key={title}>
            <a
              className="post-list__link"
              href={`#/blog/${title.toLowerCase().replaceAll(' ', '-')}`}
            >
              <div className="post-list__meta">
                <time className="post-list__date" dateTime={date}>
                  {formatDate(date)}
                </time>
                <span>{readTime}</span>
              </div>
              <h2 className="post-list__title">{title}</h2>
              <p className="post-list__excerpt">{excerpt}</p>
              <ul className="post-list__tags" aria-label="Tags">
                {postTags.map((tag) => (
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