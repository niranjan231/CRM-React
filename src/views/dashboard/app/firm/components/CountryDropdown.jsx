import React, { useState, useEffect } from "react";
import { getCountries, getCity, getState } from "../../Hook/CustomHooks";

const CountryStateCityDropdown = ({ handleChange }) => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");

  useEffect(() => {
    // Fetch countries when the component loads
    const fetchCountries = async () => {
      try {
        const response = await getCountries(); // Assume getCountries() is defined elsewhere
        setCountries(response);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      // Fetch states when a country is selected
      const fetchStates = async () => {
        try {
          const response = await getState(selectedCountry); // Assume getState() is defined elsewhere
          setStates(response);
        } catch (error) {
          console.error("Error fetching states:", error);
        }
      };

      fetchStates();
    } else {
      setStates([]);
      setCities([]);
    }
  }, [selectedCountry]);

  useEffect(() => {
    if (selectedState) {
      // Fetch cities when a state is selected
      const fetchCities = async () => {
        try {
          const response = await getCity(selectedCountry, selectedState); // Assume getCity() is defined elsewhere
          setCities(response);
        } catch (error) {
          console.error("Error fetching cities:", error);
        }
      };

      fetchCities();
    } else {
      setCities([]);
    }
  }, [selectedState]);

  return (
    <div>
      {/* Country Dropdown */}
      <div className="form-group">
        <label htmlFor="country">
          Country <span className="text-danger">*</span>
        </label>
        <select
          id="country"
          name="country"
          className="w-100 p-2 border border-primary"
          style={{ background: "#fff", borderRadius: "5px" }}
          onChange={(e) => {
            const countryISO = e.target.value;
            setSelectedCountry(countryISO); // Update country selection state
            handleChange(e); // Update the form data in the parent component
          }}
        >
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country.iso2} value={country.iso2}>
              {country.name}
            </option>
          ))}
        </select>
      </div>

      {/* State Dropdown */}
      <div className="form-group">
        <label htmlFor="state">

          State {/*removed danger to kepp it optional*/}

        </label>
        <select
          id="state"
          name="state"
          className="w-100 p-2 border border-primary"
          style={{ background: "#fff", borderRadius: "5px" }}
          onChange={(e) => {
            const stateISO = e.target.value;
            setSelectedState(stateISO); // Update state selection state
            handleChange(e); // Update the form data in the parent component
          }}
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state.iso2} value={state.iso2}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      {/* City Dropdown */}
      <div className="form-group">
        <label htmlFor="city">

          City {/*removed danger to kepp it optional*/}

        </label>
        <select
          id="city"
          name="city"
          className="w-100 p-2 border border-primary"
          style={{ background: "#fff", borderRadius: "5px" }}
          onChange={(e) => handleChange(e)} // Directly pass the event to the parent handleChange
        >
          <option value="">Select City</option>
          {cities.map((city, index) => (
            <option key={index} value={city.name}>
              {city.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default CountryStateCityDropdown;
