import React, { useState, useEffect } from "react";
// import "./autocomplete.css";

const Autocomplete = ({
  options,
  onSearch,
  onSelect,
  optionKey = "label",
  noOptionText = "No Items",
  showDrop,
  setShowDrop,
  assignedTo,
  setAssignedTo
}) => {
  const [searchText, setSearchText] = useState("");
  const [selected, setSelected] = useState("");
  const [allOptions, setAllOptions] = useState([]);

  useEffect(() => {
    setAllOptions(options);
  }, [options]);

  const handleSelect = (val) => {
    setSearchText("");
    setSelected(val[optionKey]);
    if (onSelect) {
      onSelect(val);
      return;
    }
    console.log("selected val", val);
  };

  const handleChange = ({ target }) => {
    setShowDrop(true);
    setSearchText(target.value);
    if (onSearch) {
      onSearch(target.value, (data) => setAllOptions(data));
    }

    let tempOptions = [...options];
    tempOptions = tempOptions.filter((obj) =>
      obj[optionKey]?.toLowerCase().includes(target.value?.toLowerCase())
    );
    setAllOptions(tempOptions);
  };

  // setAssignedTo(selected);

  return (
    <div>
      <input
        className="w-100 border border-primary py-2 px-2 rounded"
        placeholder="Assignee"
        onFocus={() => {
          setSelected("");
        }}
        value={selected || searchText}
        onChange={handleChange}
        style={{
          borderBottomLeftRadius: searchText ? 0 : "",
          borderBottomRightRadius: searchText ? 0 : "", 
        }}
        required
      />
      {showDrop && (
        <div
          className="bg-white mt-1 flex-column rounded p-2"
          style={{
            width: "95%",
            maxWidth: "100%",
            display: searchText ? "flex" : "none",
            boxShadow: "0px 0px 10px 3px #7f80814a",
            maxHeight: "200px",
            position: "absolute",
            overflowY: "scroll",
          }}
        >
          {!allOptions.length ? (
            <div className="">{noOptionText}</div>
          ) : (
            allOptions.map((option, index) => (
              <div
                className="py-2"
                style={{ cursor: "pointer", borderBottom: "1px solid #c8c9ca" }}
                key={index}
                onClick={() => handleSelect(option)}
              >
                {option[optionKey]}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Autocomplete;
