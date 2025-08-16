import React from 'react'
import { getAllFirms } from '../../Hook/firmHooks';
import { useState,useEffect } from 'react';
import { Form } from 'react-bootstrap';

const OurFirms = () => {
     const [allFirms, setAllFirms] = useState([]);
      const [formData, setFormData] = useState({});
      useEffect(() => {
         getAllFirms(setAllFirms).then((response) => {
           // console.log(response, "response in get all firms");
           // console.log(allFirms, "response in get all firms");
           console.log(response.status, "status in update lead for get all firms");
           if (response.status === 200) {
             // console.log(response.data.data, "inside get all firms in update lead");
             setAllFirms(response.data.firms);//changed data to firms as per response
           } else setAllFirms([]);
         });
       }, []);
        const handleChange = (e) => {
  const { name, value } = e.target;

  // Log raw field details
  console.log("Field Name:", name, "Raw Value:", value, "Type before processing:", typeof value);

//   // Process specific fields
//   const processedValue = name === "phone" ? Number(value.slice(0, 10)) || "" : value;

//   console.log(
//     "Processed Field:",
//     name,
//     "Value:",
//     processedValue,
//     "Type after processing:",
//     typeof processedValue
//   );

  // Update the formData state
  setFormData((prevState) => {
    const updatedData = { ...prevState, [name]: value };
    console.log("Updated formData:", updatedData);
    return updatedData;
  });
};

  return (
    <div>
      
           <Form.Group className="col-md-6 form-group">
                              <Form.Label htmlFor="firm">Our Firm</Form.Label>
                              <Form.Select
                                name="firmId"
                                onChange={handleChange}
                                className="w-100 p-2 bg-white border border-primary"
                                style={{ borderRadius: "5px" }}
                              >
                                <option>Select Firm</option>
                                {allFirms.map((firm) => (
                                  <option value={firm._id} key={firm._id}>
                                    {firm.FirmName}
                                  </option>
                                ))}
                              </Form.Select>
                            </Form.Group>
    </div>
  )
}

export default OurFirms
//our firms component to display organisation specific firm in a dropdown everywhere