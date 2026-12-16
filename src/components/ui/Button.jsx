import { Link } from 'react-router-dom';

// variant: 'outline' (default) | 'primary' (blue) | 'dark'
export default function Button({ variant = 'outline', to, onClick, children, ...rest }) {
  const cls = `btn ${variant === 'primary' ? 'f' : variant === 'dark' ? 'k' : ''}`.trim();
  if (to) return <Link className={cls} to={to} {...rest}>{children}</Link>;
  return <a className={cls} href="#" onClick={onClick} {...rest}>{children}</a>;
}
