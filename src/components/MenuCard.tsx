interface MenuCardProps {
  course: string;
  title?: string;
  description?: string;
  pairing?: string;
}

export function MenuCard({
  course,
  description,
  pairing,
  title,
}: MenuCardProps) {
  return (
    <article className="menu-card">
      <h3 className="course">{course}</h3>
      <h2 className="title">{title}</h2>
      <p className="description">{description}</p>
      <div className="pairing-wrapper">
        <span className="material-symbols-outlined">wine_bar</span>
        <p className="pairing">{pairing}</p>
      </div>
    </article>
  );
}
