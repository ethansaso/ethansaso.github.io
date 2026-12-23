function BadgeList({ badges, label }: { badges: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {badges.map((badge) => (
        <li
          key={badge}
          className="rounded-full border border-base-300 bg-base-100 px-3 py-1 text-xs font-semibold"
        >
          {badge}
        </li>
      ))}
    </ul>
  );
}

export default BadgeList;
