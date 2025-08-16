import React, { useEffect, useState } from "react";
import { getCity, getCountries, getState } from "../Hook/CustomHooks";

const LocationForm = () => {
  const [adminEmail, setAdminEmail] = useState("");

  // Selected location objects
  const [orgAddress, setOrgAddress] = useState({
    orgCountry: null, // { iso2, name }
    orgState: null,   // { iso2, name }
    orgCity: "",
  });

  // Separate inputs to allow typing freely
  const [countryInput, setCountryInput] = useState("");
  const [stateInput, setStateInput] = useState("");
  const [cityInput, setCityInput] = useState("");

  const [orgCountries, setOrgCountries] = useState([]);
  const [orgStates, setOrgStates] = useState([]);
  const [orgCities, setOrgCities] = useState([]);

  const [filteredOrgCountryOptions, setFilteredOrgCountryOptions] = useState([]);
  const [filteredStateOptions, setFilteredStateOptions] = useState([]);
  const [filteredOrgCityOptions, setFilteredOrgCityOptions] = useState([]);

  // useEffect(() => {
  //   const email = localStorage.getItem("AdminEmail");
  //   console.log("Admin email fetched:", email);
  //   setAdminEmail(email);
  // }, []);

  // Fetch countries once
  useEffect(() => {
    console.log("Fetching countries...");
    getCountries()
      .then((countries) => {
        console.log("Countries fetched:", countries);
        setOrgCountries(countries);
        setFilteredOrgCountryOptions(countries);
      })
      .catch((error) => console.error("Error fetching countries:", error));
  }, []);

  // Fetch states when a country is selected
  useEffect(() => {
    if (orgAddress.orgCountry?.iso2) {
      console.log("Fetching states for country ISO:", orgAddress.orgCountry.iso2);
      getState(orgAddress.orgCountry.iso2)
        .then((states) => {
          console.log("States fetched:", states);
          setOrgStates(states);
          setFilteredStateOptions(states);
        })
        .catch((error) => console.error("Error fetching states:", error));
    } else {
      console.log("No country selected - clearing states");
      setOrgStates([]);
      setFilteredStateOptions([]);
      setOrgAddress((prev) => ({ ...prev, orgState: null, orgCity: "" }));
      setStateInput("");
      setCityInput("");
      setOrgCities([]);
      setFilteredOrgCityOptions([]);
    }
  }, [orgAddress.orgCountry]);

  // Fetch cities when a state is selected
  useEffect(() => {
    if (orgAddress.orgCountry?.iso2 && orgAddress.orgState?.iso2) {
      console.log(
        `Fetching cities for country ISO ${orgAddress.orgCountry.iso2} and state ISO ${orgAddress.orgState.iso2}`
      );
      getCity(orgAddress.orgCountry.iso2, orgAddress.orgState.iso2)
        .then((cities) => {
          console.log("Cities fetched:", cities);
          setOrgCities(cities);
          setFilteredOrgCityOptions(cities);
        })
        .catch((error) => console.error("Error fetching cities:", error));
    } else {
      console.log("No state or country selected - clearing cities");
      setOrgCities([]);
      setFilteredOrgCityOptions([]);
      setOrgAddress((prev) => ({ ...prev, orgCity: "" }));
      setCityInput("");
    }
  }, [orgAddress.orgCountry, orgAddress.orgState]);

  // Handle input changes — update input state + filtered options
  const handleInputChangeOrgCountry = (value) => {
    console.log("Country input changed:", value);
    setCountryInput(value);

    // Clear selected country because user is typing new value
    setOrgAddress((prev) => ({ ...prev, orgCountry: null, orgState: null, orgCity: "" }));
    setStateInput("");
    setCityInput("");
    setOrgStates([]);
    setFilteredStateOptions([]);
    setOrgCities([]);
    setFilteredOrgCityOptions([]);

    const filtered = orgCountries.filter((country) =>
      country.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredOrgCountryOptions(filtered);
  };

  const handleInputChangeOrgState = (value) => {
    console.log("State input changed:", value);
    setStateInput(value);

    setOrgAddress((prev) => ({ ...prev, orgState: null, orgCity: "" }));
    setCityInput("");
    setOrgCities([]);
    setFilteredOrgCityOptions([]);

    const filtered = orgStates.filter((state) =>
      state.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredStateOptions(filtered);
  };

  const handleInputChangeOrgCity = (value) => {
    console.log("City input changed:", value);
    setCityInput(value);
    setOrgAddress((prev) => ({ ...prev, orgCity: value }));

    const filtered = orgCities.filter((city) =>
      city.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredOrgCityOptions(filtered);
  };

  // When user selects a country from dropdown
  const handleOptionClickOrgCountry = (country) => {
    console.log("Country selected:", country);
    setOrgAddress({ orgCountry: country, orgState: null, orgCity: "" });
    setCountryInput(country.name);
    setFilteredOrgCountryOptions([]);
    setStateInput("");
    setCityInput("");
  };

  // When user selects a state from dropdown
  const handleOptionClickOrgState = (state) => {
    console.log("State selected:", state);
    setOrgAddress((prev) => ({ ...prev, orgState: state, orgCity: "" }));
    setStateInput(state.name);
    setFilteredStateOptions([]);
    setCityInput("");
  };

  // When user selects a city from dropdown
  const handleOptionClickOrgCity = (city) => {
    console.log("City selected:", city);
    setOrgAddress((prev) => ({ ...prev, orgCity: city.name }));
    setCityInput(city.name);
    setFilteredOrgCityOptions([]);
  };

  return (
    <div>
      <h1>Location Form</h1>

      <div>
        <label>Country</label>
        <input
          type="text"
          value={countryInput}
          onChange={(e) => handleInputChangeOrgCountry(e.target.value)}
          placeholder="Select country"
        />
        <ul>
          {filteredOrgCountryOptions.map((country) => (
            <li
              key={country.iso2}
              onClick={() => handleOptionClickOrgCountry(country)}
              style={{ cursor: "pointer" }}
            >
              {country.name}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <label>State</label>
        <input
          type="text"
          value={stateInput}
          onChange={(e) => handleInputChangeOrgState(e.target.value)}
          placeholder="Select state"
          disabled={!orgAddress.orgCountry}
        />
        <ul>
          {filteredStateOptions.map((state) => (
            <li
              key={state.iso2}
              onClick={() => handleOptionClickOrgState(state)}
              style={{ cursor: "pointer" }}
            >
              {state.name}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <label>City</label>
        <input
          type="text"
          value={cityInput}
          onChange={(e) => handleInputChangeOrgCity(e.target.value)}
          placeholder="Select city"
          disabled={!orgAddress.orgState}
        />
        <ul>
          {filteredOrgCityOptions.map((city) => (
            <li
              key={city.name}
              onClick={() => handleOptionClickOrgCity(city)}
              style={{ cursor: "pointer" }}
            >
              {city.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LocationForm;
//added a sample location for m with new api 
