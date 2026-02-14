import React from 'react'
import styles from "./CarDetails.module.css"
const CarDetails = ({modelo, marca, ano}) => {
  return (
    <div className={styles['card']}>
        <h1>Carro</h1>
        <p>Modelo:{modelo}</p>
        <p>Marca:{marca}</p>
        <p>Ano:{ano}</p>
    </div>
  )
}

export default CarDetails