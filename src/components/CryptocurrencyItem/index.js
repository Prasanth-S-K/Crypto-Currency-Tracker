import './index.css'

const CryptocurrencyItem = props => {
  const {details} = props
  const {currencyLogoUrl, currencyName, usdValue, euroValue} = details

  return (
    <li className="item-container">
      <div className="logo-container">
        <img className="logo-img" src={currencyLogoUrl} alt={currencyName} />
        <p className="currency-name">{currencyName}</p>
      </div>
      <div className="usd-euro-container">
        <p className="currency-value">{usdValue}</p>
        <p className="currency-value">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem
