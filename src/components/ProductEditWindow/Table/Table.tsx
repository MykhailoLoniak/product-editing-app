import React from 'react'
import styles from './Table.module.scss'

type Props<T extends object> = {
  data: T[];
  renderRowAction?: (row: T) => React.ReactNode
};

export const Table = <T extends object>({ data, renderRowAction }: Props<T>) => {
  const keys = data.length > 0
    ? (Object.keys(data[0]) as Array<keyof T>)
    : [];

  return (
    <div className={styles.table__wrapper}>
      <table className={styles.table__table}>
        <thead className={styles.table__thead}>
          <tr>
            {keys.map(key => (
              <th key={String(key)}>{String(key)}</th>
            ))}
          </tr>
        </thead>
        <tbody className={styles.table__tbody}>
          {data.map((row, i) => (
            <tr key={i} className={styles.table__row}>
              {keys.map(key => (
                <td key={String(key) + i}>
                  {String(row[key])}
                </td>
              ))}
              {renderRowAction && (
                <td className={styles.table__cell}>
                  {renderRowAction(row)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


