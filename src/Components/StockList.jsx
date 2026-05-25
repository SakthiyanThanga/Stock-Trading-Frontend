import { useEffect, useState } from "react";
import API from "../services/api";

function StockList() {

    const [stocks, setStocks] = useState([]);

    useEffect(() => {

        fetchStocks();

    }, []);

    const fetchStocks = async () => {

        try {

            const response = await API.get("/stocks");

            setStocks(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    return (

        <div>

            <h2 className="text-2xl font-bold mb-5 text-blue-700">

                Available Stocks

            </h2>

            <div className="overflow-x-auto">

                <table className="min-w-full border border-gray-300 rounded-lg">

                    <thead className="bg-blue-600 text-white">

                    <tr>

                        <th className="p-3">ID</th>
                        <th className="p-3">Symbol</th>
                        <th className="p-3">Company</th>
                        <th className="p-3">Price</th>

                    </tr>

                    </thead>

                    <tbody>

                    {
                        stocks.map(stock => (

                            <tr
                                key={stock.id}
                                className="text-center border-b hover:bg-gray-100"
                            >

                                <td className="p-3">
                                    {stock.id}
                                </td>

                                <td className="p-3 font-bold text-blue-600">
                                    {stock.symbol}
                                </td>

                                <td className="p-3">
                                    {stock.companyName}
                                </td>

                                <td className="p-3 text-green-600 font-semibold">
                                    ₹ {stock.currentPrice}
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

export default StockList;