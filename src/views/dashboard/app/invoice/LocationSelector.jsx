import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Form } from "react-bootstrap";

const LocationSelector = ({
  label,
  placeholder,
  apiFetch,
  dependentValues = {},
  value,
  onChange,
  disabled = false,
}) => {
  const [options, setOptions] = useState([]);
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [inputValue, setInputValue] = useState(value || "");
  const [showDropdown, setShowDropdown] = useState(false);

  // Memoize dependent values
  const memoizedDependentValues = useMemo(
    () => dependentValues,
    [JSON.stringify(dependentValues)]
  );

  // Memoize apiFetch to prevent unnecessary re-renders
  const memoizedApiFetch = useCallback(apiFetch, [apiFetch]);

  // Track when and why the useEffect is firing
  useEffect(() => {
    console.log("Triggered useEffect for fetching:", {
      dependentValues: memoizedDependentValues,
      apiFetch: !!memoizedApiFetch,
    });

    if (
      memoizedApiFetch &&
      Object.values(memoizedDependentValues).every((val) => val)
    ) {
      memoizedApiFetch(memoizedDependentValues)
        .then((fetchedOptions) => {
          console.log(`Fetched options for ${label}:`, fetchedOptions);
          setOptions(fetchedOptions);
          setFilteredOptions(fetchedOptions);
        })
        .catch((error) => console.error(`Error fetching ${label}:`, error));
    } else {
      console.warn(`Skipping fetch for ${label}: Missing dependent values`);
      setOptions([]);
      setFilteredOptions([]);
    }
  }, [memoizedApiFetch, memoizedDependentValues, label]);

  // Sync input value with external changes
  useEffect(() => {
    setInputValue(value || "");
  }, [value]);

  const filterOptions = (value) => {
    const filtered = options.filter((option) =>
      (option.name || option).toLowerCase().includes(value.toLowerCase())
    );
    setFilteredOptions(filtered);
  };

  const handleInputChange = (value) => {
    setInputValue(value);
    filterOptions(value);
    setShowDropdown(true);
  };

  const handleOptionClick = (option) => {
    const selectedValue = option.name || option;
    onChange(option);
    setInputValue(selectedValue);
    setShowDropdown(false);
  };

  return (
    <Form.Group
      style={{ position: "relative" }}
      className="input-with-dropdown"
    >
      <Form.Label>{label}</Form.Label>
      <input
        type="text"
        className="form-control"
        value={inputValue}
        placeholder={placeholder}
        onChange={(e) => handleInputChange(e.target.value)}
        autoComplete="off"
        disabled={disabled}
        onFocus={() => setShowDropdown(true)}
        style={{ zIndex: 1000 }}
      />
      {showDropdown && filteredOptions.length > 0 && (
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
          {filteredOptions.map((option, index) => {
            const key =
              option.id ?? (option.name ? option.name + index : option + index);
            const label = option.name || option;
            return (
              <li
                key={key}
                className="dropdown-item"
                onClick={() => handleOptionClick(option)}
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

export default LocationSelector;
