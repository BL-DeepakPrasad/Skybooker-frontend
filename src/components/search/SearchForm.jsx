import React, { useState } from 'react';

const SearchForm = ({ onSearch, isLoading }) => {
    const [tripType, setTripType] = useState('oneway'); // 'oneway' or 'roundtrip'
    const [origin, setOrigin] = useState('DEL');
    const [destination, setDestination] = useState('BOM');
    const [departureDate, setDepartureDate] = useState('');
    const [returnDate, setReturnDate] = useState('');
    const [passengers, setPassengers] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!origin || !destination || !departureDate || passengers < 1) {
            alert('Please fill all required fields.');
            return;
        }
        
        if (tripType === 'roundtrip' && !returnDate) {
            alert('Please select return date for round-trip.');
            return;
        }
        
        if (tripType === 'roundtrip' && new Date(returnDate) <= new Date(departureDate)) {
            alert('Return date must be after departure date.');
            return;
        }
        
        onSearch({
            tripType,
            origin,
            destination,
            departureDate,
            returnDate: tripType === 'roundtrip' ? returnDate : null,
            passengers
        });
    };

    return (
        <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto mt-8 border border-gray-200">
            {/* Trip Type Toggle */}
            <div className="flex gap-4 mb-4 border-b pb-3">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        value="oneway" 
                        checked={tripType === 'oneway'}
                        onChange={() => setTripType('oneway')}
                        className="w-4 h-4 text-blue-600"
                    />
                    <span className="font-medium">One Way</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        value="roundtrip" 
                        checked={tripType === 'roundtrip'}
                        onChange={() => setTripType('roundtrip')}
                        className="w-4 h-4 text-blue-600"
                    />
                    <span className="font-medium">Round Trip</span>
                </label>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Origin</label>
                        <input 
                            type="text" 
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value.toUpperCase())}
                            placeholder="e.g., JFK, DEL, LHR"
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                        <input 
                            type="text" 
                            value={destination}
                            onChange={(e) => setDestination(e.target.value.toUpperCase())}
                            placeholder="e.g., LAX, BOM, CDG"
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Departure Date</label>
                        <input 
                            type="date" 
                            value={departureDate}
                            onChange={(e) => setDepartureDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    {tripType === 'roundtrip' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Return Date</label>
                            <input 
                                type="date" 
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                                min={departureDate || new Date().toISOString().split('T')[0]}
                                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
                        <input 
                            type="number" 
                            min="1"
                            max="9"
                            value={passengers}
                            onChange={(e) => setPassengers(parseInt(e.target.value))}
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-300"
                        >
                            {isLoading ? 'Searching...' : 'Search Flights'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default SearchForm;