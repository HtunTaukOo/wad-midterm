import "./item-manager-app.css"

import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([
  { id: 1, name: "Test", category: "Stationary", price: 100 }
]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  // ===== ADDED STATE & REF (ALLOWED) =====
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const nextId = useRef(1);

  // ===== ADD ITEM HANDLER =====
  const handleAddItem = () => {
    const name = itemName.current.value.trim();

    if (name === "") {
      setErrorMsg("Item name must not be empty");
      return;
    }

    const duplicated = items.some(
      item => item.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicated) {
      setErrorMsg("Item must not be duplicated");
      return;
    }

    if (category === "") {
      setErrorMsg("Please select a category");
      return;
    }

    if (price === "" || Number(price) < 0) {
      setErrorMsg("Price must not be less than 0");
      return;
    }

    const newItem = {
      id: nextId.current,
      name,
      category,
      price: Number(price)
    };

    setItems([...items, newItem]);
    nextId.current += 1;

    itemName.current.value = "";
    setCategory("");
    setPrice("");
    setErrorMsg("");
  };

  // ===== DELETE HANDLER =====
  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // ===== CATEGORY ICON =====
  const renderCategoryIcon = (category) => {
    if (category === "Stationary") return <img src={stationaryLogo} />;
    if (category === "Kitchenware") return <img src={kitchenwareLogo} />;
    if (category === "Appliance") return <img src={applianceLogo} />;
    return null;
  };

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>

            {/* ===== EXISTING ITEMS ===== */}
            {items.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{renderCategoryIcon(item.category)}</td>
                <td>{item.price}</td>
                <td>
                  <img
                    src={deleteLogo}
                    onClick={() => handleDelete(item.id)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
              </tr>
            ))}

            {/* ===== FORM ROW (LAST ROW) ===== */}
            <tr>
              <td></td>
              <td>
                <input type="text" ref={itemName} />
              </td>
              <td>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </td>
              <td>
                <button onClick={handleAddItem}>Add Item</button>
              </td>
            </tr>

          </tbody>
        </table>
      </div>
      <div id="error-message">
        {errorMsg}
      </div>
    </>
  );
}

export default ItemManager;
