/** Ícones de traço fino — estética minimalista. */
const stroke = { stroke: "currentColor", strokeWidth: 1.5, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

export function IconDashboard(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...props}>
      <circle cx="12" cy="12" r="3" {...stroke} />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M19.07 4.93l-2.83 2.83M5.76 16.24l-2.83 2.83" {...stroke} />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...props}>
      <circle cx="10.5" cy="10.5" r="6" {...stroke} />
      <path d="M15 15l6 6" {...stroke} />
    </svg>
  );
}

export function IconPackage(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...props}>
      <path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" {...stroke} />
      <path d="M4 8l8 4 8-4M12 12v9" {...stroke} />
    </svg>
  );
}

export function IconLayers(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...props}>
      <path d="M12 3L3 8l9 5 9-5-9-5z" {...stroke} />
      <path d="M3 12l9 5 9-5M3 16l9 5 9-5" {...stroke} />
    </svg>
  );
}

export function IconSettings(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...props}>
      <circle cx="12" cy="12" r="3" {...stroke} />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" {...stroke} />
    </svg>
  );
}

export function IconMark(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden {...props}>
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" {...stroke} />
    </svg>
  );
}
