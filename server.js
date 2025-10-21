const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const API_BASE = "http://localhost:3456";
let latestOrderId = null;

app.put("/restaurant/accept-order", async (req, res) => {
  try {
    const { restaurantId, orderId } = req.body;

    await axios.put(
      `${API_BASE}/restaurants/${restaurantId}/orders/${orderId}?action=accept`,
    );
    latestOrderId = orderId;
    res.json({ success: true, message: "Order accepted and rider assigned" });
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    res
      .status(500)
      .json({ success: false, error: error.response?.data || error.message });
  }
});

app.get("/rider/lastOrder", async (req, res) => {
  try {
    if (!latestOrderId) {
      return res.json({ success: false, message: "No order assigned" });
    }
    const response = await axios.get(`${API_BASE}/orders/${latestOrderId}`);

    res.json({ success: true, orders: response.data });
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    res
      .status(500)
      .json({ success: false, error: error.response?.data || error.message });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});
