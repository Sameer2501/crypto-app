import React, { useEffect, useState } from 'react';
import Header from './Header';
import axios from 'axios';
import { baseUrl } from './BaseUrl';
import Loader from './Loader';
import OurModel from './OurModel';
import './Exchanges.css';

const Exchanges = () => {
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getExchangeData = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/exchanges`);
        setExchanges(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching exchanges:", error);
      }
    };
    getExchangeData();
  }, []);

  return (
    <>
      {loading ? <Loader /> : (
        <>
          <Header />

          {/* Canvas / 3D Model */}
          <div className="canvas-container">
            <OurModel />
          </div>

          {/* Exchanges List */}
          <div className="exchanges-container">
            {exchanges.map((item, i) => (
              <div className='ex-cards' key={i}>
                <div className="image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="name">{item.name}</div>
                <div className="price">{item.trade_volume_24h_btc.toFixed(0)}</div>
                <div className="rank">{item.trust_score_rank}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default Exchanges;
