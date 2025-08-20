import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { baseUrl } from './BaseUrl'
import Loader from './Loader'
import Header from './Header'
import './Coins.css'
import { Link } from 'react-router-dom'
const Coins = () => {
  const [loading, setLoading] = useState(true)
  const [coins, setCoins] = useState([])
  const [currency, setCurrency] = useState('usd')
    const [search, setSearch]=useState('')
  const currencySymbol = currency === 'inr' ? '₹' : '$'

  useEffect(() => {
    const getCoinsData = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/coins/markets?vs_currency=${currency}`)
        console.log(data)
        setCoins(data)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching coins:", error)
      }
    }
    getCoinsData()
  }, [currency])

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Header />
          <div className="search-bar">
            <input type="text" 
            placeholder='Search Your Coins ' 
            onChange={(e)=>setSearch(e.target.value)}
            />
           </div>

          <div className='btns'>
            <button onClick={() => setCurrency('inr')}>INR</button>
            <button onClick={() => setCurrency('usd')}>USD</button>
          </div>

          <div className="coins-container">
  {coins.filter((data) => {
       if(data === '') return data;
       else if(data.name.toLowerCase().includes(search.toLowerCase())){
           return data
       }
    }).map((item, i) => (
    <CoinCard key={i} item={item} i={i} currencySymbol={currencySymbol} id={item.id} />
  ))}
</div>

        </>
      )}
    </>
  )
}

const CoinCard = ({ item, i, currencySymbol,id }) => {
  const profit=item.price_change_percentage_24h>0;

  return (
    <Link to={`/coins/${id}`} style={{textDecoration:"none",color:"white"}}>
      
    <div className='ex-cards'>
      <div className="image">
        <img src={item.image} alt={item.name} height="50px" />
      </div>
      <div className="name">
        <p>{item.name}</p>
      </div>
      <div className="price">
        <p>{currencySymbol} {item.current_price}</p>
      </div>
      <div className="rank" style={profit?{color:"green"}:{color:"red"}}>
        <p>{profit ? "+" +item.price_change_percentage_24h.toFixed(2) : item.price_change_percentage_24h.toFixed(2)}</p>
      </div>
    </div>
    </Link>
  )
}

export default Coins
