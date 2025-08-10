import {Component} from 'react'

import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

class Capitals extends Component {
  state = {activeCapitalId: countryAndCapitalsList[0].id}

  onChangeCountry = event => {
    this.setState({activeCapitalId: event.target.value})
  }

  getCapitalAndCountry = () => {
    const {activeCapitalId} = this.state

    const captialOf = countryAndCapitalsList.find(
      eachCapital => eachCapital.id === activeCapitalId,
    )
    return captialOf.country
  }

  render() {
    const {activeCapitalId} = this.state
    const capitalOfCountry = this.getCapitalAndCountry(activeCapitalId)

    return (
      <div className="container">
        <div className="country-con">
          <h1 className="heading">Countries And Capitals</h1>
          <div className="options-con">
            <select
              className="select-con"
              onChange={this.onChangeCountry}
              value={activeCapitalId}
            >
              {countryAndCapitalsList.map(eachCapital => (
                <option
                  key={eachCapital.id}
                  value={eachCapital.id}
                  className="option"
                >
                  {eachCapital.capitalDisplayText}
                </option>
              ))}
            </select>
            <span className="caption">is capital of which country?</span>
          </div>
          <h1 className="capital-name">{capitalOfCountry}</h1>
        </div>
      </div>
    )
  }
}

export default Capitals
