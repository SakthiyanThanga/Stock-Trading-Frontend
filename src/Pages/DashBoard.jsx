import Navbar from "../components/Navbar";
import StockList from "../components/StockList";
import BuyOrderForm from "../components/BuyOrderForm";
import SellOrderForm from "../components/SellOrderForm";
import OrderBook from "../components/OrderBook";
import TradeHistory from "../components/TradeHistory";

function Dashboard() {

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="max-w-7xl mx-auto p-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <BuyOrderForm />

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <SellOrderForm />

                    </div>

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">

                    <StockList />

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <OrderBook />

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <TradeHistory />

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;