
# Proxy Server

A simple Express-based proxy server that bridges restaurant order acceptance and rider order retrieval.

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install express axios
```

## Configuration

The server connects to a backend API running at:
```
http://localhost:3456
```

Make sure this API is running before starting the proxy server.

The proxy server runs on:
```
http://localhost:4000
```

## Usage

### Start the Server

```bash
node server.js
```

You should see:
```
Proxy server running on http://localhost:4000
```

### API Endpoints

#### 1. Accept Order (Restaurant)

**Endpoint:** `PUT /restaurant/accept-order`

**Request Body:**
```json
{
  "restaurantId": "123",
  "orderId": "456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order accepted and rider assigned"
}
```

**Example:**
```bash
curl -X PUT http://localhost:4000/restaurant/accept-order \
  -H "Content-Type: application/json" \
  -d '{"restaurantId":"123","orderId":"456"}'
```

#### 2. Get Last Order (Rider)

**Endpoint:** `GET /rider/lastOrder`

**Response:**
```json
{
  "success": true,
  "orders": {
    // Order details from the backend API
  }
}
```

**Example:**
```bash
curl http://localhost:4000/rider/lastOrder
```

## How It Works

1. When a restaurant accepts an order via `/restaurant/accept-order`, the proxy forwards the request to the backend API and stores the order ID
2. The rider can retrieve the latest accepted order via `/rider/lastOrder`
3. The proxy maintains the last accepted order ID in memory

## Error Handling

- If the backend API is unreachable, the server returns a 500 error with details
- If no order has been accepted yet, `/rider/lastOrder` returns a message indicating no order is assigned

## Notes

- The latest order ID is stored in memory and will be lost when the server restarts
- Only one order ID is tracked at a time (the most recent)
- Ensure the backend API at `http://localhost:3456` is running before making requests
