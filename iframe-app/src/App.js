import React, { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import { getDummyPrices } from "./dummyYahoo";

export default function App() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const [auth, setAuth] = useState(false);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1️⃣ Fetch fake Yahoo data
  useEffect(() => {
    const fetchData = async () => {
      const data = await getDummyPrices();
      setPrices(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // 2️⃣ Listen for AUTH from parent
  useEffect(() => {
    const handler = (event) => {
      if (event.data?.type === "AUTH") {
        if (event.data.token === "dummy-google-jwt") {
          setAuth(true);
        } else {
          window.parent.postMessage({ type: "LOGOUT" }, "*");
        }
      }
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  // 3️⃣ Init chart ONLY when ready
  useEffect(() => {
    if (!auth || loading || prices.length === 0) return;

    // Reuse chart if already exists
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const chart = chartInstance.current;

    chart.setOption({
      xAxis: { type: "time" },
      yAxis: { type: "value" },
      series: [{ data: prices, type: "line" }],
    });

    const resizeHandler = () => chart.resize();
    window.addEventListener("resize", resizeHandler);

    // Click to mark order
    chart.getZr().on("click", (params) => {
      const price = Math.round(
        chart.convertFromPixel("grid", [
          params.offsetX,
          params.offsetY,
        ])[1]
      );

      chart.setOption({
        graphic: [
          {
            type: "line",
            shape: {
              x1: params.offsetX,
              y1: 0,
              x2: params.offsetX,
              y2: chart.getHeight(),
            },
            style: { stroke: "red", lineWidth: 2 },
          },
        ],
      });

      window.parent.postMessage(
        { type: "MARK_ORDER", payload: { price } },
        "*"
      );
    });

    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, [auth, loading, prices]);

  // 4️⃣ Loader UI
  if (!auth) {
    return <h3>🔐 Waiting for authentication…</h3>;
  }

  if (loading) {
    return <h3>⏳ Loading market data…</h3>;
  }

  return (
    <>
      <h3>🔓 Welcome!</h3>
      <div
        ref={chartRef}
        style={{ width: "100%", height: "500px" }}
      />
    </>
  );
}
