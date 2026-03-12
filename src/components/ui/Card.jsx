/**
 * Componente Card reutilizable
 * Contenedor versátil para mostrar contenido con sombra y bordes
 */
export const Card = ({
  children,
  className = '',
  clickable = false,
  ...props
}) => {
  const baseStyles = 'bg-white rounded-lg shadow-md border border-gray-100 p-6';
  const clickableStyles = clickable ? 'cursor-pointer hover:shadow-lg hover:border-green-200 transition-all duration-200' : '';

  const cardClasses = `${baseStyles} ${clickableStyles} ${className}`;

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export default Card;
