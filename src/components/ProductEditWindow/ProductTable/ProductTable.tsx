import React from 'react'
import { useNavigate } from 'react-router-dom';

import { Location } from '../../../types/DataType';
import { ReactComponent as GoTo } from '../../../assets/button/goTo.svg'
import { Table } from '../Table/Table';

import styles from './ProductTable.module.scss'

interface Props {
  data: Location[];
}

export const ProductTable: React.FC<Props> = ({ data }) => {
  const navigate = useNavigate()


  return (
    <section className={styles.location}>
      <div className={styles.location__header}>
        <h5 className={styles.location__title}>list location</h5>
        <span className={styles.location__counter}>{data.length}</span>
      </div>


      <Table
        data={data}
        renderRowAction={(row: Location) => (
          <button
            onClick={() => navigate(`/location/${row.qty}`)}
            style={{ backgroundColor: "transparent", border: "none" }}
          >
            < GoTo />
          </button>
        )}
      />

    </section>
  )
}
