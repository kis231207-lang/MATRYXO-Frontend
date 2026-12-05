export default function Button({ variant = 'primary', size = 'md', block = false, className = '', type = 'button', ...rest }) {
  return <button type={type} className={`btn btn-${variant} btn-${size}${block ? ' btn-block' : ''} ${className}`} {...rest} />
}
