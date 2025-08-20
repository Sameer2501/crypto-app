import React, { useState, useEffect } from "react";
import axios from "axios";
import { baseUrl } from "./BaseUrl";
import { useParams } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import Loader from "./Loader";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const CoinChart = ({ currency }) => {
  const [chartData, setChartData] = useState([]);
  const { id } = useParams();
  const [days, setDays] = useState(1);

  const CoinChartData = async () => {
    try {
      const { data } = await axios.get(
        `${baseUrl}/coins/${id}/market_chart?vs_currency=${currency || "usd"}&days=${days}`
      );
      setChartData(data.prices);
    } catch (error) {
      console.log("Error fetching chart data:", error);
    }
  };

  useEffect(() => {
    CoinChartData();
  }, [currency, id, days]);

  if (chartData.length === 0) {
    return <Loader />;
  }

  // ChartJS data
  const myData = {
    labels: chartData.map((value) => {
      const date = new Date(value[0]);
      const time =
        date.getHours() > 12
          ? `${date.getHours() - 12}:${date.getMinutes()} PM`
          : `${date.getHours()}:${date.getMinutes()} AM`;
      return days === 1 ? time : date.toLocaleDateString();
    }),
    datasets: [
      {
        label: `${id ? id.toUpperCase() : "COIN"} Price (Last ${days} days) in ${(currency || "usd").toUpperCase()}`,
        data: chartData.map((value) => value[1]),
        borderColor: "orange",
        backgroundColor: "rgba(255, 165, 0, 0.2)",
        fill: true,
        tension: 0.3,
        pointRadius: 0,
      },
    ],
  };

  // ChartJS options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: "top" },
      tooltip: { mode: "index", intersect: false },
    },
    interaction: { mode: "nearest", axis: "x", intersect: false },
    scales: {
      x: { ticks: { maxRotation: 90, minRotation: 45 } },
      y: { beginAtZero: false },
    },
    elements: {
      point: {
        radius: 1,
      },
    },
  };

 return (
  <div className="chart-container">
    <Line data={myData} options={options} />

    <div className="btn" style={{ marginTop: "30px" }}>
      <button onClick={() => setDays(1)}>24 Hours</button>
      <button onClick={() => setDays(30)}>1 Month</button>
      <button onClick={() => setDays(365)}>1 Year</button>
    </div>
  </div>
);

};

export default CoinChart;
