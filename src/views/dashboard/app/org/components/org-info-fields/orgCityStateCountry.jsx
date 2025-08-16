import React, { useState, useEffect } from "react";
import { Col, Row, Form } from "react-bootstrap";
import { getCity, getCountries, getState } from "../../../Hook/CustomHooks";
import useOrgStore from "../../../store/orgStore/orgStore";

const OrgCityStateCountry = () => {
  const { form: orgDetails, setFormFields } = useOrgStore();
  const { orgCountry, orgState, orgCity, code } = orgDetails;

  const [orgCountries, setOrgCountries] = useState([]);
  const [orgStates, setOrgStates] = useState([]);
  const [orgCities, setOrgCities] = useState([]);

  const [countryInput, setCountryInput] = useState(orgCountry || "");
  const [stateInput, setStateInput] = useState(orgState || "");
  const [cityInput, setCityInput] = useState(orgCity || "");

  const [filteredOrgCountryOptions, setFilteredOrgCountryOptions] = useState(
    []
  );
  const [filteredStateOptions, setFilteredStateOptions] = useState([]);
  const [filteredOrgCityOptions, setFilteredOrgCityOptions] = useState([]);

  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  // Load email once

  // useEffect(() => {
  //   // const email = localStorage.getItem("AdminEmail") || "";
  //   // if (email) {
  //   //   setFormFields({ contactEmail: email });
  //   // }
  // }, [setFormFields]);

  useEffect(() => {
    // const email = localStorage.getItem("AdminEmail") || "";
    // if (email) {
    //   setFormFields({ contactEmail: email });
    // }
  }, [setFormFields]);

  // Load countries on mount
  useEffect(() => {
    getCountries()
      .then((countries) => {
        setOrgCountries(countries);
        setFilteredOrgCountryOptions(countries);
      })
      .catch((error) => console.error("Error fetching countries:", error));
  }, []);

  // When orgCountry changes, load states or reset states and cities
  useEffect(() => {
    if (orgCountry) {
      console.log("[Effect] orgCountry changed:", orgCountry);
      const countryObj = orgCountries.find((c) => c.name === orgCountry);
      console.log("[Effect] Matched countryObj:", countryObj);
      if (countryObj?.iso2) {
        getState(countryObj.iso2)
          .then((states) => {
            setOrgStates(states);
            setFilteredStateOptions(states);
          })
          .catch((error) => console.error("Error fetching states:", error));
      } else {
        resetStateAndCity();
      }
    } else {
      resetStateAndCity();
    }
  }, [orgCountry, orgCountries]);

  // When orgCountry or orgState changes, load cities or reset cities
  useEffect(() => {
    if (orgCountry && orgState) {
      console.log(
        "[Effect] orgCountry or orgState changed:",
        orgCountry,
        orgState
      );
      const countryObj = orgCountries.find((c) => c.name === orgCountry);
      const stateObj = orgStates.find((s) => s.name === orgState);
      console.log(
        "[Effect] Matched countryObj & stateObj:",
        countryObj,
        stateObj
      );
      if (countryObj?.iso2 && stateObj?.iso2) {
        getCity(countryObj.iso2, stateObj.iso2)
          .then((cities) => {
            setOrgCities(cities);
            setFilteredOrgCityOptions(cities);
          })
          .catch((error) => console.error("Error fetching cities:", error));
      } else {
        resetCity();
      }
    } else {
      resetCity();
    }
  }, [orgCountry, orgState, orgCountries, orgStates]);

  // Sync input text with form state strings
  useEffect(() => {
    setCountryInput(orgCountry || "");
  }, [orgCountry]);

  useEffect(() => {
    setStateInput(orgState || "");
  }, [orgState]);

  useEffect(() => {
    setCityInput(orgCity || "");
  }, [orgCity]);

  // Reset states and cities when country changes to null
  const resetStateAndCity = () => {
    setOrgStates([]);
    setFilteredStateOptions([]);
    setOrgCities([]);
    setFilteredOrgCityOptions([]);

    setStateInput("");
    setCityInput("");

    setFormFields({ orgState: "", orgCity: "" });
  };

  // Reset cities when state changes to null
  const resetCity = () => {
    setOrgCities([]);
    setFilteredOrgCityOptions([]);
    setCityInput("");
    setFormFields({ orgCity: "" });
  };

  // Filtering functions
  const filterCountries = (value) => {
    const filtered = orgCountries.filter((c) =>
      c.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredOrgCountryOptions(filtered);
  };

  const filterStates = (value) => {
    const filtered = orgStates.filter((s) =>
      s.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredStateOptions(filtered);
  };

  const filterCities = (value) => {
    const filtered = orgCities.filter((c) =>
      c.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredOrgCityOptions(filtered);
  };

  // Handle input change + filter options + show dropdown
  const handleInputChange = (
    inputSetter,
    filterFn,
    value,
    showDropdownSetter
  ) => {
    inputSetter(value);
    filterFn(value);
    showDropdownSetter(true);
  };

  // Selection handlers now store only names as strings
  const handleCountrySelect = (country) => {
    console.log("[Country Selected]:", country);
    const countryName = country.name || country;
    setFormFields({ orgCountry: countryName, orgState: "", orgCity: "" });
    setCountryInput(countryName);
    resetStateAndCity();
    setShowCountryDropdown(false);
  };

  const handleStateSelect = (state) => {
    console.log("[State Selected]:", state);
    const stateName = state.name || state;
    setFormFields({ ...orgDetails, orgState: stateName, orgCity: "" });
    setStateInput(stateName);
    resetCity();
    setShowStateDropdown(false);
  };

  const handleCitySelect = (city) => {
    const cityName = city.name || city;
    console.log("[City Selected]:", cityName);
    setFormFields({ ...orgDetails, orgCity: cityName });
    setCityInput(cityName);
    setShowCityDropdown(false);
  };

  return (
    <div className="org-location-form">
      <Row>
        <Col className="mt-3" sm={12} md={6}>
          <InputWithDropdown
            label={
              <>
                Select Country
                <span style={{ color: "red", marginLeft: "4px" }}>*</span>
              </>
            }
            placeholder="Select Country"
            value={countryInput}
            options={filteredOrgCountryOptions}
            onInputChange={(value) =>
              handleInputChange(
                setCountryInput,
                filterCountries,
                value,
                setShowCountryDropdown
              )
            }
            onOptionClick={handleCountrySelect}
            disabled={false}
            showDropdown={showCountryDropdown}
            setShowDropdown={setShowCountryDropdown}
          />
        </Col>

        <Col className="mt-3" sm={12} md={6}>
          <InputWithDropdown
           label={
              <>
                Select State
                <span style={{ color: "red", marginLeft: "4px" }}>*</span>
              </>
            }
            placeholder="Select State"
            value={stateInput}
            options={filteredStateOptions}
            onInputChange={(value) =>
              handleInputChange(
                setStateInput,
                filterStates,
                value,
                setShowStateDropdown
              )
            }
            onOptionClick={handleStateSelect}
            disabled={!orgCountry}
            showDropdown={showStateDropdown}
            setShowDropdown={setShowStateDropdown}
          />
        </Col>

        <Col className="mt-3" sm={12} md={6}>
          <InputWithDropdown
            label={
              <>
                Select City
                <span style={{ color: "red", marginLeft: "4px" }}>*</span>
              </>
            }
            placeholder="Select City"
            value={cityInput}
            options={filteredOrgCityOptions}
            onInputChange={(value) =>
              handleInputChange(
                setCityInput,
                filterCities,
                value,
                setShowCityDropdown
              )
            }
            onOptionClick={handleCitySelect}
            disabled={!orgState}
            showDropdown={showCityDropdown}
            setShowDropdown={setShowCityDropdown}
          />
        </Col>

        {/* Uncomment if you want Zip/Pin input later
        <Col className="mt-3" sm={12} md={6}>
          <Form.Group>
            <Form.Label>Pincode / Zipcode</Form.Label>
            <input
              type="number"
              name="code"
              value={code || ""}
              onChange={(e) => setFormFields({ code: e.target.value })}
              className="form-control"
              placeholder="Pincode / Zipcode"
            />
          </Form.Group>
        </Col>
        */}
      </Row>
    </div>
  );
};

const InputWithDropdown = ({
  label,
  placeholder,
  value,
  options,
  onInputChange,
  onOptionClick,
  disabled = false,
  showDropdown,
  setShowDropdown,
}) => {
  // Close dropdown when clicking outside input or dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".input-with-dropdown")) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setShowDropdown]);

  return (
    <Form.Group
      style={{ position: "relative" }}
      className="input-with-dropdown"
    >
      <Form.Label>{label}</Form.Label>
      <input
        type="text"
        className="form-control"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onInputChange(e.target.value)}
        autoComplete="off"
        disabled={disabled}
        onFocus={() => setShowDropdown(true)}
        style={{ zIndex: 1000 }}
      />
      {showDropdown && options.length > 0 && (
        <ul
          className="dropdown-menu show"
          style={{
            maxHeight: "150px",
            overflowY: "auto",
            width: "100%",
            position: "absolute",
            top: "100%",
            left: 0,
            zIndex: 1050,
            cursor: "pointer",
          }}
        >
          {options.map((option, index) => {
            const key =
              option.id ?? (option.name ? option.name + index : option + index);
            const label = option.name || option;
            return (
              <li
                key={key}
                className="dropdown-item"
                onClick={() => {
                  onOptionClick(option);
                }}
              >
                {label}
              </li>
            );
          })}
        </ul>
      )}
    </Form.Group>
  );
};

export default OrgCityStateCountry;
