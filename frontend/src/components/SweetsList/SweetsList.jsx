import React, { useContext, useState } from 'react';
import './SweetsList.css';
import { StoreContext } from '../../context/StoreContext';
import { assets } from '../../assets/assets';

const SweetsList = () => {
    const { sweets_list, url, addToCart, removeFromCart, cartItems } = useContext(StoreContext);
    const [search, setSearch] = useState("");
    const [filterCategory, setFilterCategory] = useState("All");

    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const filteredSweets = sweets_list.filter(sweet => {
        const matchesSearch = sweet.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = filterCategory === "All" || sweet.category === filterCategory;
        const matchesMinPrice = minPrice === "" || sweet.price >= Number(minPrice);
        const matchesMaxPrice = maxPrice === "" || sweet.price <= Number(maxPrice);
        return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
    });

    return (
        <div className='sweets-list' id='sweets-list'>
            <h2>Our Sweet Delicacies</h2>
            <div className="sweets-filter">
                <input
                    type="text"
                    placeholder="Search sweets..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select onChange={(e) => setFilterCategory(e.target.value)} value={filterCategory}>
                    <option value="All">All Categories</option>
                    {[...new Set(sweets_list.map(item => item.category))].map((cat, index) => (
                        <option key={index} value={cat}>{cat}</option>
                    ))}
                </select>
                <input
                    type="number"
                    placeholder="Min Price"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="price-filter"
                />
                <input
                    type="number"
                    placeholder="Max Price"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="price-filter"
                />
            </div>

            <div className="sweets-display-list">
                {filteredSweets.map((item, index) => {
                    // Check stock
                    const isOutOfStock = item.quantity <= 0;
                    return (
                        <div key={index} className='sweet-item'>
                            <div className="sweet-item-img-container">
                                {/* Assuming images are served from backend/uploads */}
                                <img className='sweet-item-image' src={url + "/images/" + item.image} alt="" />
                                {isOutOfStock && <div className="out-of-stock-overlay">Out of Stock</div>}
                            </div>
                            <div className="sweet-item-info">
                                <div className="sweet-item-name-rating">
                                    <p>{item.name}</p>
                                    <img src={assets.rating_starts} alt="" />
                                </div>
                                <p className="sweet-item-desc">{item.description}</p>
                                <p className="sweet-item-price">${item.price}</p>
                                <p className="sweet-item-quantity">In Stock: {item.quantity}</p>
                                {!cartItems || !cartItems[item._id] ? (
                                    <button
                                        onClick={() => addToCart(item._id)}
                                        disabled={isOutOfStock}
                                        className={isOutOfStock ? "purchase-btn disabled" : "purchase-btn"}
                                    >
                                        {isOutOfStock ? "Out of Stock" : "Add to Cart"}
                                    </button>
                                ) : (
                                    <div className='sweet-item-counter'>
                                        <img onClick={() => removeFromCart(item._id)} src={assets.remove_icon_red} alt="" />
                                        <p>{cartItems[item._id]}</p>
                                        <img onClick={() => addToCart(item._id)} src={assets.add_icon_green} alt="" />
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default SweetsList;
