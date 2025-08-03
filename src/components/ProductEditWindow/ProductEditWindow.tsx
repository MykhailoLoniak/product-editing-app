import { ProductDetails } from './ProductDetails'
import { ReactComponent as Edit } from '../../assets/button/edit.svg'
import { ReactComponent as Close } from '../../assets/button/close.svg'
import { ReactComponent as Arows } from '../../assets/button/arows.svg'
import { ReactComponent as ArowsRight } from '../../assets/button/big-arows-right.svg'
import { ReactComponent as ArowsLeft } from '../../assets/button/big-arows-left.svg'
import { EbayListingTable } from './EbayListingTable'
import { ProductTable } from './ProductTable'
import { SameProductsTable } from './SameProductsTable'
import data from '../../assets/api/data.json';

import styles from './ProductEditWindow.module.scss';
import { useState } from 'react'

export const ProductEditWindow = () => {
  const [edit, setEdit] = useState<boolean>(false)

  const handliClickEdit = () => setEdit(!edit)


  return (
    <div className={styles.window}>
      <header className={styles.header}>
        <h3 className={styles.header__title}>{data.id}</h3>
        <div className={styles.header__control}>
          <button
            className={styles.header__button}
            onClick={handliClickEdit}
          >
            {!edit ?
              <>
                <Edit />
                <span>Edit</span>
              </>
              :
              <span>Save</span>
            }
          </button>
          <div className="verticalLine"></div>
          <button className={styles.header__button_icon}>
            <ArowsLeft />
          </button>
          <button className={styles.header__button_icon}>
            <ArowsRight />
          </button>
          <button className={styles.header__button_icon}>
            <Arows />
          </button>
          <button className={styles.header__button_icon}>
            <Close />
          </button>
        </div>
      </header>

      <div className="line"></div>

      <main>
        <ProductDetails data={data} edit={edit} />

        <div className="line"></div>

        <ProductTable data={data.location} />

        <div className="line"></div>

        <EbayListingTable data={data.ebay_listings} />

        <div className="line"></div>

        <SameProductsTable data={data.same_products} />
      </main>
      <footer className={styles.footer}>
        <button className={`${styles.footer__button} ${styles.footer__button_expand}`}>
          Expand
        </button>
        <button className={`${styles.footer__button} ${styles.footer__button_add}`}>
          Add
        </button>
      </footer>
    </div>
  )
}
