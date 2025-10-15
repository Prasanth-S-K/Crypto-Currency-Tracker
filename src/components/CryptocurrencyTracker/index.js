import {Component} from 'react'
import Loader from 'react-loader-spinner'
import CryptocurrenciesList from '../CryptocurrenciesList'
import './index.css'

const url = 'https://apis.ccbp.in/crypto-currency-converter'

class CryptocurrencyTracker extends Component {
  state = {
    cryptoCurrenciesData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getCryptoCurrencies()
  }

  getCryptoCurrencies = async () => {
    const response = await fetch(url)
    const data = await response.json()
    const updatedData = data.map(each => ({
      id: each.id,
      currencyLogoUrl: each.currency_logo,
      currencyName: each.currency_name,
      usdValue: each.usd_value,
      euroValue: each.euro_value,
    }))

    this.setState({
      cryptoCurrenciesData: updatedData,
      isLoading: false,
    })
  }

  renderCryptocurrenciesList = () => {
    const {cryptoCurrenciesData} = this.state
    return <CryptocurrenciesList details={cryptoCurrenciesData} />
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="Rings" height={50} width={50} />
    </div>
  )

  render() {
    const {isLoading} = this.state
    return (
      <div className="app-container">
        {isLoading ? this.renderLoader() : this.renderCryptocurrenciesList()}
      </div>
    )
  }
}

export default CryptocurrencyTracker
