import { useEffect, useState } from "react";
import API from "../services/api";

function TradeHistory() {

    const [trades, setTrades] = useState([]);

    useEffect(() => {

        fetchTrades();

        const interval = setInterval(() => {

            fetchTrades();

        }, 3000);

        return () => clearInterval(interval);

    }, []);

    const fetchTrades = async () => {

        try {

            const response = await API.get("/trades");

            setTrades(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    return (

        <div>

            <h2 className="text-2xl font-bold mb-5 text-orange-700">

                Trade History

            </h2>

            <div className="overflow-x-auto">

                <table className="min-w-full border border-gray-300">

                    <thead className="bg-orange-500 text-white">

                    <tr>

                        <th className="p-3">Trade ID</th>
                        <th className="p-3">Stock</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Quantity</th>

                    </tr>

                    </thead>

                    <tbody>

                    {
                        trades.map(trade => (

                            <tr
                                key={trade.id}
                                className="text-center border-b hover:bg-gray-100"
                            >

                                <td className="p-3">
                                    {trade.id}
                                </td>

                                <td className="p-3 font-semibold text-blue-600">
                                    {trade.buyOrder?.stock?.symbol || trade.sellOrder?.stock?.symbol}
                                </td>

                                <td className="p-3">
                                    ₹ {trade.price}
                                </td>

                                <td className="p-3">
                                    {trade.quantity}
                                </td>

                            </tr>
                        ))
                    }

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default TradeHistory;