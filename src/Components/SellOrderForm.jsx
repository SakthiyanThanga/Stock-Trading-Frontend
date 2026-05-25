import { useState } from "react";
import API from "../services/api";

function SellOrderForm() {

    const [formData, setFormData] = useState({
        userId: "",
        stockSymbol: "",
        price: "",
        quantity: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/orders/sell", formData);

            alert("Sell Order Placed Successfully");

        } catch (error) {

            console.error(error);
        }
    };

    return (

        <div>

            <h2 className="text-2xl font-bold mb-5 text-red-700">

                Sell Stocks

            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="number"
                    name="userId"
                    placeholder="User ID"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />

                <input
                    type="text"
                    name="stockSymbol"
                    placeholder="Stock Symbol"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
                >
                    Sell Stock
                </button>

            </form>

        </div>
    );
}

export default SellOrderForm;