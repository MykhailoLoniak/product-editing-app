import React, { useEffect, useState } from 'react';
import { ProductData } from '../../../types/DataType';
import { ProductPhotos } from '../ProductPhotos';
import { ReactComponent as GoTo } from '../../../assets/button/goTo.svg';
import { ReactComponent as ExternalLink } from '../../../assets/button/external-link.svg';
import styles from './ProductDetails.module.scss';
import { Link } from 'react-router-dom';

interface Props {
  data: ProductData;
  edit: boolean;
}

export const ProductDetails: React.FC<Props> = ({ data, edit }) => {
  const [store, setStore] = useState<ProductData | null>(null);

  useEffect(() => {
    if (Object.keys(data).length) {
      setStore(data);
    }
  }, [data]);

  const handleChange = (field: keyof ProductData, value: string) => {
    if (!store) return;
    setStore({ ...store, [field]: value });
  };

  const Field = ({
    label,
    field,
    isLink,
    icon,
  }: {
    label: string;
    field: keyof ProductData;
    isLink?: boolean;
    icon?: React.ReactNode;
  }) => {
    const value = store?.[field];

    const isEditableValue = typeof value === 'string' || typeof value === 'number';

    return (
      <li className={`${styles.details__item} ${!icon && isLink ? styles.details__item_icon : ''}`}>
        <span className={styles.details__property}>{label}</span>

        {edit && isEditableValue ? (
          <input
            className={styles.details__input}
            type="text"
            value={String(value ?? '')}
            onChange={(e) => handleChange(field, e.target.value)}
          />
        ) : (
          <span className={styles.details__detail}>
            <>
              {value || '—'}
              {isLink && (
                <Link to="#">
                  <GoTo className={styles.details__detail_icon} />
                </Link>
              )}
            </>
            {icon}
          </span>
        )}
      </li>
    );
  };

  return (
    <section className={styles.container}>
      <ul className={styles.details}>
        <Field label="Brand" field="brand" isLink={!edit} />
        <Field label="Model/Series" field="model_series" />
        <Field label="Device P/N" field="device_pn" />
        <Field label="Dev. Type" field="dev_type" />
        <Field label="RNK" field="rnk" />
        <Field label="Min price" field="min_price" />
        <Field label="Max price" field="max_price" />
        <Field label="Quantity" field="quantity" />
        <Field label="ePrq" field="ePrq" />
        <Field label="eA4q" field="eA4q" />
        <Field
          label="Photo device"
          field="photo_device"
          icon={edit && <ExternalLink className={styles.details__detail_icon} />}
        />
      </ul>

      <div className="verticalLine"></div>

      <ul className={styles.details}>
        <Field label="SKU" field="sku" isLink={!edit} />
        <Field label="L-user" field="l_user" isLink={!edit} />
        <Field label="Category" field="category" isLink={!edit} />
        <Field label="E-user" field="e_user" isLink={!edit} />
        <Field label="Green ID" field="green_id" />
        <Field label="Edited at" field="edit_at" />
        <Field label="Created at" field="create_at" />
        <Field
          label="Amazon listing src"
          field="amazon_listing_src"
          icon={
            <Link to="#">
              <ExternalLink className={styles.details__detail_icon} />
            </Link>
          }
        />
        <Field label="eLCCq" field="elCcq" />
        <Field label="Amazq" field="amazq" />
        <Field label="Notes" field="notes" />
      </ul>

      <div className="verticalLine"></div>

      <ProductPhotos />
    </section>
  );
};
