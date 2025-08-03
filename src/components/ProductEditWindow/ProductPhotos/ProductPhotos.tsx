import React from 'react'

import productPhotosFoto from '../../../assets/products/G112082.png'
import productPhotosPlateFoto from '../../../assets/products/G112082_plate.png'

import styles from './ProductPhotos.module.scss';

export const ProductPhotos = () => {
  return (
    <section className={styles.productPhotos}>
      <figure className={styles.productPhotos__figure}>
        <figcaption className={styles.productPhotos__title}>Product photo title</figcaption>
        <img className={styles.productPhotos__img} src={productPhotosFoto} alt="" />
      </figure>

      <figure className={styles.productPhotos__figure}>
        <figcaption className={styles.productPhotos__title}>Product data plate</figcaption>
        <img className={styles.productPhotos__img} src={productPhotosPlateFoto} alt="Product data plate" />
      </figure>
    </section>
  )
}
