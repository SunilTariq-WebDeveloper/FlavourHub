import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingCart,
  FaArrowLeft,
  FaArrowRight,
  FaTruck,
  FaTag,
  FaCreditCard,
  FaMoneyBillWave,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../messages/toastify.js";

const CartPage = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartCount,
    clearCart,
  } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const deliveryFee = 3.99;
  const taxRate = 0.13;
  const taxAmount = cartTotal * taxRate;
  const subtotal = cartTotal;
  const grandTotal = subtotal + deliveryFee + taxAmount - discount;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "welcome20") {
      setDiscount(subtotal * 0.2);
      setPromoApplied(true);
      successToast("20% discount applied successfully!");
    } else {
      errorToast("Invalid promo code. Please try again.");
    }
  };

  const handleCheckout = () => {
    setCheckoutLoading(true);
    setTimeout(() => {
      setCheckoutLoading(false);
      navigate("/checkout");
    }, 1500);
  };

  const handleClearCart = () => {
    if (cartItems.length > 0) {
      clearCart();
      successToast("Cart cleared successfully!");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-20 mt-16">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaShoppingCart className="text-5xl text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Your Cart is Empty
            </h1>
            <p className="text-gray-500 mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition"
            >
              <FaArrowLeft /> Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-amber-500 transition mb-4"
          >
            <FaArrowLeft size={14} /> Continue Shopping
          </Link>
          <h1 className="text-3xl md:text-4xl mt-12 font-bold text-gray-900">
            Shopping Cart
          </h1>
          <p className="text-gray-500 mt-1">{cartCount} items in your cart</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-semibold text-gray-600">
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-1 text-center">Total</div>
                <div className="col-span-1 text-center"></div>
              </div>

              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <div key={item.id || item._id} className="p-4 md:p-6">
                    <div className="md:hidden">
                      <div className="flex gap-4">
                        <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src =
                                "https://via.placeholder.com/100?text=Food";
                            }}
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-lg">
                            {item.name}
                          </h3>
                          <p className="text-gray-500 text-sm mt-1 capitalize">
                            {item.category}
                          </p>
                          <div className="flex justify-between items-center mt-3">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.id || item._id,
                                    item.quantity - 1,
                                  )
                                }
                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-amber-500 hover:text-white transition"
                              >
                                <FaMinus size={12} />
                              </button>
                              <span className="font-medium w-8 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.id || item._id,
                                    item.quantity + 1,
                                  )
                                }
                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-amber-500 hover:text-white transition"
                              >
                                <FaPlus size={12} />
                              </button>
                            </div>
                            <div className="text-right">
                              <p className="text-amber-500 font-bold">
                                Rs {(item.price * item.quantity).toFixed(2)}
                              </p>
                              <p className="text-gray-400 text-xs">
                                Rs {item.price} each
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="hidden md:grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-5">
                        <div className="flex gap-4 items-center">
                          <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.src =
                                  "https://via.placeholder.com/100?text=Food";
                              }}
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {item.name}
                            </h3>
                            <p className="text-gray-500 text-sm capitalize">
                              {item.category}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-span-2 text-center">
                        <span className="text-gray-900 font-medium">
                          Rs {item.price.toFixed(2)}
                        </span>
                      </div>
                      <div className="col-span-3">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id || item._id,
                                item.quantity - 1,
                              )
                            }
                            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-amber-500 hover:text-white transition"
                          >
                            <FaMinus size={12} />
                          </button>
                          <span className="font-medium w-8 text-center text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id || item._id,
                                item.quantity + 1,
                              )
                            }
                            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-amber-500 hover:text-white transition"
                          >
                            <FaPlus size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="col-span-1 text-center">
                        <span className="text-amber-500 font-bold">
                          Rs {(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <div className="col-span-1 text-center">
                        <button
                          onClick={() => {
                            removeFromCart(item.id || item._id);
                            infoToast(`${item.name} removed from cart`);
                          }}
                          className="text-red-500 hover:text-red-700 ml-6 transition"
                          title="Remove"
                        >
                          <FaTrash size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between">
                <button
                  onClick={() => navigate("/menu")}
                  className="text-amber-500 hover:text-amber-600 font-medium"
                >
                  ← Add More Items
                </button>
                <button
                  onClick={handleClearCart}
                  className="text-red-500 hover:text-red-600 font-medium"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Order Summary
              </h2>

              <div className="flex justify-between py-2 text-gray-600">
                <span>Subtotal ({cartCount} items)</span>
                <span>Rs {subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between py-2 text-gray-600">
                <span className="flex items-center gap-1">
                  <FaTruck size={14} /> Delivery Fee
                </span>
                <span>Rs {deliveryFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between py-2 text-gray-600">
                <span>Tax (13% GST)</span>
                <span>Rs {taxAmount.toFixed(2)}</span>
              </div>

              <div className="my-4 p-3 bg-gray-50 rounded-xl">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <FaTag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    disabled={promoApplied}
                    className="px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition disabled:opacity-50"
                  >
                    {promoApplied ? "Applied!" : "Apply"}
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-green-600 text-xs mt-2">
                    20% discount applied!
                  </p>
                )}
              </div>

              {discount > 0 && (
                <div className="flex justify-between py-2 text-green-600">
                  <span>Discount</span>
                  <span>-Rs {discount.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4 mt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-amber-500">
                    Rs {grandTotal.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Inclusive of all taxes
                </p>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkoutLoading}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3.5 rounded-xl font-semibold mt-6 flex items-center justify-center gap-2 hover:shadow-lg transition disabled:opacity-50"
              >
                {checkoutLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Proceed to Checkout
                    <FaArrowRight size={16} />
                  </>
                )}
              </button>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 text-center mb-3">
                  We accept
                </p>
                <div className="flex justify-center gap-4">
                  <FaCreditCard className="text-gray-400 text-2xl" />
                  <FaMoneyBillWave className="text-gray-400 text-2xl" />
                  <span className="text-gray-400 text-sm">
                    Cash on Delivery
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-400">
                <span>🔒 Secure Payment</span>
                <span>✓ 100% Safe</span>
                <span>✓ 24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;