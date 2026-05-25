import { useEffect, useState } from "react";
import API from "../services/api";

function OrderBook() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const response = await API.get("/orders/user/1");

            setOrders(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    return (

        <div>

            <h2 className="text-2xl font-bold mb-5 text-purple-700">

                Order Book

            </h2>

            <div className="overflow-x-auto">

                <table className="min-w-full border border-gray-300">

                    <thead className="bg-purple-600 text-white">

                    <tr>

                        <th className="p-3">Order ID</th>
                        <th className="p-3">Stock</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Quantity</th>
                        <th className="p-3">Status</th>

                    </tr>

                    </thead>

                    <tbody>

                    {
                        orders.map(order => (

                            <tr
                                key={order.id}
                                className="text-center border-b hover:bg-gray-100"
                            >

                                <td className="p-3">
                                    {order.id}
                                </td>

                                <td className="p-3">
                                    {order.stock.symbol}
                                </td>

                                <td className="p-3">
                                    {order.orderType}
                                </td>

                                <td className="p-3">
                                    ₹ {order.price}
                                </td>

                                <td className="p-3">
                                    {order.quantity}
                                </td>

                                <td className="p-3 font-semibold text-green-600">
                                    {order.status}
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

export default OrderBook;