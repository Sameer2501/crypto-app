import React from 'react'
import { useEffect,useState } from 'react'
import { baseUrl } from './BaseUrl'
import axios from 'axios'
import Loader from './Loader'
import { useParams } from 'react-router-dom'
import { TiArrowUpThick } from "react-icons/ti";
import { TiArrowDownThick } from "react-icons/ti";
import { IoPulseOutline } from "react-icons/io5";
import './coinDetails.css'
import CoinChart from './CoinChart'
const CoinDetails = () => {
 
  const [loading, setLoading] = useState(true)
  const [coins, setCoins] = useState([])
  const [currency, setCurrency] = useState('inr')
  const currencySymbol = currency === 'inr' ? '₹' : '$'
     const profit=coins.market_data?.price_change_percentage_24h>0;
  const {id}=useParams()
  useEffect(()=>{
    const getCoin=async ()=>{

      try{
        const {data}=await axios.get(`${baseUrl}/coins/${id}`)
        console.log(data)
        setCoins(data)
        setLoading(false)
      }
      catch(error){
        console.log(error)
        setLoading(false)
      }
    }
    getCoin()
  },[])
  return (
    <>
    {
      loading ? <Loader/> :<>
      <div className="coin-detail">
        <div className="coin-info">
          <div className='btn'>
            <button onClick={() => setCurrency('inr')}>INR</button>
            <button onClick={() => setCurrency('usd')}>USD</button>
          </div>
          <div className="time">{coins.last_updated}</div>
          <div className="coin-image">
            <img src={coins.image.large} alt="" height={"120px"}/>
          </div>
          <div className="coin-name">
            {coins.name}
          </div>
          <div className="coin-price">{currencySymbol} {coins.market_data.current_price [currency]}</div>
          <div className="coin-profit">  {profit? <TiArrowUpThick color='green' />: <TiArrowDownThick color='red' />}  {coins.market_data.price_change_percentage_24h} % </div>
          <div className="market-rank"> <IoPulseOutline color='orange'/> Market Rank # {coins.market_cap_rank}</div>
          <div className="coin-desc">{coins.description['en'].split('.')[0]}</div>
        </div>
        <CoinChart/>
      </div>
      </>
    }</>
  )
}

export default CoinDetails