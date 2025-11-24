// src/contexts/AirportContext.jsx

import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from '../api/axios';

const AirportContext = createContext(null);

export const AirportProvider = ({ children }) => {
    const [airports, setAirports] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAirports = async () => {
            try {
                const response = await axios.get('/airports');
                if (response.EC === 0) {
                    setAirports(response.DT);
                }
            } catch (error) {
                console.error("Failed to fetch airports", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAirports();
    }, []);

    const value = { airports, isLoading };

    return (
        <AirportContext.Provider value={value}>
            {children}
        </AirportContext.Provider>
    );
};

export const useAirports = () => {
    return useContext(AirportContext);
};