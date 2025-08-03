import React from 'react'
import { EbayListing, ProductData } from '../../../types/DataType';

import styles from './EbayListingTable.module.scss'
import { Table } from '../Table/Table';

interface Props {
  data: EbayListing[];
}


export const EbayListingTable: React.FC<Props> = ({ data }) => {
  return (
    <section className={styles.ebay}>
      <div className={styles.ebay__header}>
        <h5 className={styles.ebay__title}>list ebay vision listings</h5>
        <span className={styles.ebay__counter}>{data.length}</span>
      </div>

      <Table data={data} />

      {/* <div className={styles.ebay__table_wrapper}>
        <table className={styles.ebay__table}>
          <thead className={styles.ebay__thead}>
            <tr>
              <th>Listing_id</th>
              <th>SKU</th>
              <th>condition_id</th>
              <th>product_id</th>
              <th>title</th>
              <th>price</th>
              <th>listing_qty User</th>
              <th>inventory_q</th>
            </tr>
          </thead>


          <tbody className={styles.ebay__tbody}>
            {data.ebay_listings.map((e, i) => (
              <tr className={styles.ebay__row} key={e.listing_id + i}>
                <td>{e.listing_id}</td>
                <td>{e.sku}</td>
                <td>{e.condition_id}</td>
                <td>{e.product_id}</td>
                <td>{e.title}</td>
                <td>{e.price}</td>
                <td>{e.listing_qty}</td>
                <td>{e.inventory_qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> */}
    </section>
  )
}
