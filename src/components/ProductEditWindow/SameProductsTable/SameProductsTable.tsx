import React from 'react'
import { useNavigate } from 'react-router-dom';

import { SameProduct } from '../../../types/DataType';
import { ReactComponent as GoTo } from '../../../assets/button/goTo.svg'

import styles from './SameProductsTable.module.scss'
import { Table } from '../Table/Table';

interface Props {
  data: SameProduct[];
}
export const SameProductsTable: React.FC<Props> = ({ data }) => {
  const navigate = useNavigate()

  return (
    <section className={styles.container}>
      <div className={styles.container__header}>
        <h5 className={styles.container__title}>same products</h5>
        <span className={styles.container__counter}>{data.length}</span>
      </div>

      <Table data={data}
        renderRowAction={row => (
          <button
            onClick={() => navigate(`/same/${row.original_id}`)}
            style={{ backgroundColor: "transparent", border: "none" }}
          >
            < GoTo />
          </button>
        )}
      />

    </section>
  )
}
