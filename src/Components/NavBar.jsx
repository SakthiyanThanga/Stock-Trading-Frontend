function Navbar() {

    return (

        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-lg">

            <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

                <h1 className="text-3xl font-bold tracking-wide">

                    Stock Trading Platform

                </h1>

                <div className="space-x-6 text-lg">

                    <button className="hover:text-yellow-300">
                        Dashboard
                    </button>

                    <button className="hover:text-yellow-300">
                        Orders
                    </button>

                    <button className="hover:text-yellow-300">
                        Trades
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Navbar;