import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Blog from './Blog.jsx';
import { posts } from '../../content.js';

const allTags = [...new Set(posts.flatMap(({ tags }) => tags))].sort();

describe('Blog', () => {
  it('renders the page heading and subtitle', () => {
    render(<Blog />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Blog' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Thoughts on frontend, design systems and more')
    ).toBeInTheDocument();
  });

  it('renders all posts initially', () => {
    render(<Blog />);

    for (const { title } of posts) {
      expect(
        screen.getByRole('heading', { level: 2, name: title })
      ).toBeInTheDocument();
    }
  });

  it('shows an "All" chip plus one chip per unique tag', () => {
    render(<Blog />);

    const group = screen.getByRole('group', {
      name: 'Filter posts by tag',
    });
    const chips = [...group.querySelectorAll('button')];
    expect(chips).toHaveLength(allTags.length + 1);
    expect(chips[0]).toHaveTextContent('All');
    expect(chips[0]).toHaveAttribute('aria-pressed', 'true');
    for (const tag of allTags) {
      expect(screen.getByRole('button', { name: tag })).toBeInTheDocument();
    }
  });

  it('filters posts when a tag chip is clicked', async () => {
    const user = userEvent.setup();
    render(<Blog />);

    const engineeringPosts = posts.filter(({ tags }) =>
      tags.includes('Engineering')
    );
    const otherPosts = posts.filter(
      ({ tags }) => !tags.includes('Engineering')
    );

    await user.click(screen.getByRole('button', { name: 'Engineering' }));

    for (const { title } of engineeringPosts) {
      expect(
        screen.getByRole('heading', { level: 2, name: title })
      ).toBeInTheDocument();
    }
    for (const { title } of otherPosts) {
      expect(
        screen.queryByRole('heading', { level: 2, name: title })
      ).not.toBeInTheDocument();
    }
    expect(
      screen.getByRole('button', { name: 'Engineering' })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('restores all posts when "All" is clicked', async () => {
    const user = userEvent.setup();
    render(<Blog />);

    await user.click(screen.getByRole('button', { name: allTags[0] }));
    await user.click(screen.getByRole('button', { name: 'All' }));

    for (const { title } of posts) {
      expect(
        screen.getByRole('heading', { level: 2, name: title })
      ).toBeInTheDocument();
    }
  });

  it('links each post with a slugified href and shows formatted date', () => {
    render(<Blog />);

    const { title, date } = posts[0];
    const link = screen.getByRole('link', { name: new RegExp(title) });
    expect(link).toHaveAttribute('href', expect.stringContaining('blog/'));

    const expectedDate = new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-US',
      { year: 'numeric', month: 'short', day: 'numeric' }
    );
    expect(screen.getByText(expectedDate)).toBeInTheDocument();
  });
});
