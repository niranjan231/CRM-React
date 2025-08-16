import React, { useEffect, useState } from 'react'
import { AiOutlineDelete } from 'react-icons/ai'

const PurchaseditemsTable = ({ index, items, onItemChange, handleDeleteItemRow }) => {
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState(0);
    const [amount, setAmount] = useState(0);
    const [price, setPrice] = useState(0);

    const handleChange = () => {
        onItemChange(index, {
            ...items,
            itemName: name,
            quantity: quantity,
            unitPrice: price,
            amount: price * quantity,
        });
    };

    useEffect(() => {
        handleChange()
    }, [name]);

    return (
        <tr style={{ borderBottom: "1px solid #c8c9ca" }}>

            <td>
                <input type="text" name="itemName"
                    className="invoiceInput my-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onInput={handleChange}
                    placeholder={'Item Name'}
                    autoComplete="off"
                    style={{ minWidth: "30rem", border: "none", borderBottom: "none" }}
                    required
                />
            </td>

            <td className="text-center">
                <input type="text" name="quantity"
                    className=" text-center my-2"
                    placeholder='0'
                    style={{ maxWidth: "5rem", minWidth: "5rem", border: "none" }} required
                />
            </td>
            <td className="text-start">
                <input type="number" name="unitPrice"
                    className=" text-start my-2"
                    placeholder='0'
                    style={{ maxWidth: "6rem", minWidth: "6rem", border: "none" }}
                />
            </td>

            <td className="text-start">
                <input type="number" name="amount"
                    placeholder='0'
                    value={0 * 0}
                    // disabled
                    className=" text-start ps-3 w-75 my-2"
                    style={{ maxWidth: "10rem", minWidth: "10rem", border: "none" }} />
            </td>

            <td className=" text-center">
                <AiOutlineDelete className="fs-3 text-danger" onClick={() => handleDeleteItemRow(index)} style={{ cursor: "pointer" }} />
            </td>
        </tr >

    )
}

export default PurchaseditemsTable
