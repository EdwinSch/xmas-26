interface MenuItemProps {
  course: string;
  description?: string;
  pairing?: string;
}

export function MenuItem({ course, description, pairing }: MenuItemProps) {
  return (
    <article className="menu-item">
      <h2 className="textPrimary">{course}</h2>
      <p className="description">{description}</p>
      <hr />
      <p className="pairing">{pairing}</p>
    </article>
  );
}
