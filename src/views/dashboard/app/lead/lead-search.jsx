import React from "react";
import "./lead.css";
import { MdOutlineCancel } from "react-icons/md";

const Leade = ({
  name,
  searchField,
  setSearchField,
  submitSearch,
  handleGet,
}) => {
  return (
    <>
      <div
        id="leadSearchBox"
        className="rounded"
        style={{ position: "absolute" }}
      >
        <div className="row text-end w-100">
          <span>
            <MdOutlineCancel
              id="cancel"
              className="text-secondary text-end"
              style={{ cursor: "pointer", fontSize: "1rem" }}
              onClick={() => setSearchField(!searchField)}
            />
          </span>
        </div>
        <form style={{ marginLeft: "1rem" }}>
          <div>
            <input
              type="text"
              name={name}
              id="leadSearchInput"
              placeholder="Client Name"
              className="bg-white"
              autoComplete="off"
              onChange={(e) => handleGet(e)}
            />
          </div>
          <div className="row" style={{ marginTop: "10%" }}>
            <div className="col">
              <button
                className="rounded"
                id="leadBtn"
                type="submit"
                onClick={(e) => {
                  submitSearch(e);
                  setSearchField(!searchField);
                }}
              >
                Search
              </button>
            </div>
            <div className="col">
              <button className="rounded" id="leadBtn">
                Clear
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default Leade;
