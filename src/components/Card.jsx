export default function Card({ children, className = '', hover = false, style = {} }) {
  return (
    <div
      style={style}
      className={`bg-white border border-neutral-200/80 rounded-xl ${
        hover
          ? 'transition-all duration-300 hover:shadow-lg hover:border-neutral-300'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
