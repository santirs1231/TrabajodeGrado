/**
 * Componente Table
 * Tabla responsive y reutilizable
 */
export const Table = ({ headers, rows, actions }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {headers.map((header, idx) => (
              <th
                key={idx}
                className="px-6 py-3 font-semibold text-gray-700 text-sm uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
            {actions && <th className="px-6 py-3 font-semibold text-gray-700 text-sm uppercase tracking-wider">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={idx}
              className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150"
            >
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className="px-6 py-4 text-gray-800 text-sm"
                >
                  {cell}
                </td>
              ))}
              {actions && (
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    {actions(idx)}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
