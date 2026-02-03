import { useState } from "react";

function CartItem() {
  // 1. Khởi tạo state
  const [quantity, setQuantity] = useState(1);
  const price = 500000; // đơn giá cố định (VND)

  // 2. Hàm tăng số lượng
  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  // 3. Hàm giảm số lượng (không dưới 1)
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // 4. Tính tổng tiền
  const total = quantity * price;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "16px",
        width: "300px",
        borderRadius: "8px",
      }}
    >
      <h3>Áo thun React</h3>
      <p>Đơn giá: {price.toLocaleString()} VND</p>

      {/* Điều chỉnh số lượng */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button onClick={decreaseQuantity}>-</button>
        <span>{quantity}</span>
        <button onClick={increaseQuantity}>+</button>
      </div>

      {/* Thành tiền */}
      <p>
        <strong>Thành tiền: </strong>
        {total.toLocaleString()} VND
      </p>

      {/* Khuyến mãi */}
      {total > 2000000 && (
        <p style={{ color: "green" }}>
          Bạn được miễn phí vận chuyển!
        </p>
      )}
    </div>
  );
}

export default CartItem;
