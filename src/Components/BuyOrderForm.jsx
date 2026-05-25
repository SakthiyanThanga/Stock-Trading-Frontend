import { useState } from "react";
import API from "../services/api";

function BuyOrderForm() {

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
            const response = await API.post("/orders/buy", formData);
            console.log(response.data);
            alert("Buy Order Placed Successfully");

        } catch (error) {

            console.error("Full Error:", error);

            if (error.response) {

                console.log("Response Data:", error.response.data);
                console.log("Status:", error.response.status);
            }

            alert("Error While Placing Buy Order");
        }
    };

    return (

        <div>

            <h2 className="text-2xl font-bold mb-5 text-green-700">

                Buy Stocks

            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="number"
                    name="userId"
                    placeholder="User ID"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <input
                    type="text"
                    name="stockSymbol"
                    placeholder="Stock Symbol"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
                    className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
                >
                    Buy Stock
                </button>

            </form>

        </div>
    );
}
export default BuyOrderForm;