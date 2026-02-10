import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {total: 0, heads: 0, tails: 0, val: 0}

  tossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2)
    if (tossResult === 1) {
      this.setState(prevState => ({
        total: prevState.total + 1,
        tails: prevState.tails + 1,
        val: tossResult,
      }))
    } else {
      this.setState(prevState => ({
        total: prevState.total + 1,
        heads: prevState.heads + 1,
        val: tossResult,
      }))
    }
  }

  render() {
    const {total, tails, heads, val} = this.state
    return (
      <div className="bg">
        <div className="box">
          <h1 className="head">Coin Toss Game</h1>
          <p className="para">Heads (or) Tails</p>
          <img
            src={
              val === 1
                ? 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
            }
            alt="toss result"
            className="img"
          />
          <button type="button" className="button" onClick={this.tossCoin}>
            Toss Coin
          </button>
          <div className="text">
            <p className="paragraph">Total:{total}</p>
            <p className="paragraph">Heads:{heads}</p>
            <p className="paragraph">Tails:{tails}</p>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
