import { Link } from "react-router";

interface TagPillProps {
  tag: { name: string; color: string };
  linked?: boolean;
}

export function TagPill({ tag, linked = false }: TagPillProps) {
  const style = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.75rem",
    fontWeight: 600,
    color: tag.color,
    background: `${tag.color}18`,
    border: `1px solid ${tag.color}38`,
    borderRadius: "6px",
    padding: "4px 10px",
    whiteSpace: "nowrap" as const,
    textDecoration: "none",
    transition: "background 0.15s",
  };

  if (linked) {
    return (
      <Link
        to={`/tag/${tag.name}`}
        style={style}
        onMouseEnter={(e) => (e.currentTarget.style.background = `${tag.color}30`)}
        onMouseLeave={(e) => (e.currentTarget.style.background = `${tag.color}18`)}
      >
        {tag.name}
      </Link>
    );
  }

  return <span style={style}>{tag.name}</span>;
}
