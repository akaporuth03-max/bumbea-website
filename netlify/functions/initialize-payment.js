exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method not allowed" })
    };
  }

  try {
    const { email, items, delivery } = JSON.parse(event.body || "{}");
    if (
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "A valid email is required." })
      };
    }

    if (!Array.isArray(items) || items.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Your shopping bag is empty." })
      };
    }

    // Official Bumbea prices, matched to product IDs.
    const prices = {
      1: 8000, 2: 8000, 3: 6000, 4: 4800, 5: 8000,
      6: 6500, 7: 7500, 8: 23500, 9: 22500, 10: 23500,
      11: 12000, 12: 25500, 13: 22500, 14: 8500, 15: 8500,
      16: 8000, 17: 6500, 18: 6500, 19: 32500, 20: 9000,
      21: 9000, 22: 8000, 23: 23500, 24: 30500, 25: 6000,
      26: 10000, 27: 10000, 28: 9500, 29: 8000, 30: 28500,
      31: 28500, 32: 35000, 33: 23500, 34: 24500, 35: 19500,
      36: 20500, 37: 24500, 38: 27500, 39: 12000, 40: 26500,
      41: 23500, 42: 23500, 43: 23500, 44: 23500, 45: 23500,
      46: 13500, 47: 21500, 48: 23500, 49: 23500, 50: 33500,
      51: 25500, 52: 23500, 53: 27500, 54: 22500, 55: 24500,
      56: 22500, 57: 22500, 58: 17500, 59: 25500, 60: 12500,
      61: 21500, 62: 23500, 63: 20500, 64: 23500, 65: 21500,
      66: 26500, 67: 9500, 68: 21500, 69: 28500, 70: 21500,
      71: 21500, 72: 23500, 73: 24500, 74: 28500, 75: 25500,
      76: 23500, 77: 23500, 78: 28500, 79: 26500, 80: 27500,
      81: 28500, 82: 8500, 83: 8500, 84: 10500, 85: 13500,
      86: 15000, 87: 12500, 88: 12500, 89: 11500, 90: 9500,
      91: 12500, 92: 10500, 93: 23500, 94: 23500, 95: 22500,
      96: 21500, 97: 26500, 98: 19500, 99: 10000, 100: 10000,
      101: 10000, 102: 10000, 103: 10000, 104: 23500,
      105: 22500, 106: 23500, 107: 22500, 108: 21500,
      109: 25500, 110: 28500, 111: 23500, 112: 22500,
      113: 30500, 114: 21500, 115: 18500, 116: 18500,
      117: 18500, 118: 18500, 119: 18500, 120: 18500,
      121: 18500, 122: 18500, 123: 18500, 124: 18500,
      125: 18500, 126: 18500, 127: 18500, 128: 18500,
      129: 18500, 130: 24500, 131: 23500, 132: 24500,
      133: 23500, 134: 21500, 135: 20500, 136: 12500,
      137: 10500, 138: 8500, 139: 10500, 140: 10500,
      141: 25500, 142: 23500, 143: 21500, 144: 26500,
      145: 23500, 146: 13500, 147: 21500, 148: 21500,
      149: 27500, 150: 24500, 151: 27500, 152: 23500, 
      153: 22500, 154: 20500, 155: 22500, 156: 22500, 
      157: 24500, 158: 22500, 159: 20500, 160: 31500, 
      161: 23500, 162: 23500, 163: 26500, 164: 7000, 
      165: 23500, 166: 24500, 167: 26500, 168: 24500,
      169: 26500, 170: 24500, 171: 26500, 172: 22500, 
      173: 20500, 174: 20500, 175: 13000,176: 13000,
      177: 6500, 178: 6500, 179: 8000, 180: 13000,
      181: 6500, 182: 8000, 183: 8000, 184: 8000, 
      185: 8000, 186: 8000, 187: 6000,188: 6000, 
      189: 6000, 190: 6000,191: 6000, 192: 6000, 
      193: 6500,194: 8000, 195: 8000, 196: 6500,
      197: 12000, 
    };

    let total = 0;

    for (const item of items) {
      const price = prices[item.id];
      const quantity = Number(item.quantity);

      if (
        !price ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
      ) {
        return {
          statusCode: 400,
          body: JSON.stringify({ message: "Invalid cart item." })
        };
      }

      total += price * quantity;
    }
let deliveryFee = 0;

if (delivery?.method === "delivery") {
  const whatsappPhone = String(delivery.whatsappPhone || "").trim();
  const phone = String(delivery.phone || "").trim();

  if (
    !delivery.name ||
    !whatsappPhone ||
    !phone ||
    !delivery.state ||
    !delivery.city ||
    !delivery.address
  ) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message: "Please provide complete delivery details."
      })
    };
  }

  const state = delivery.state.trim().toLowerCase();
  const city = delivery.city.trim().toLowerCase();

  const isPortHarcourt =
    state.includes("rivers") &&
    city.includes("port harcourt");

  deliveryFee = isPortHarcourt ? 4000 : 5000;
}
    total += deliveryFee;
    if (!process.env.PAYSTACK_SECRET_KEY) {
      throw new Error("Paystack secret key is not configured.");
    }
const reference = `BUMBEA-${Date.now()}`;
    const response = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
  email,
  amount: total * 100,
  reference,
  currency: "NGN",
  callback_url: "https://bumbea.name.ng/shop.html",
  metadata: {
    delivery_method: delivery?.method || "pickup",
    delivery_name: delivery?.name || "",
    delivery_whatsapp_phone: delivery?.whatsappPhone || "",
delivery_phone: delivery?.phone || "",
    delivery_state: delivery?.state || "",
    delivery_city: delivery?.city || "",
    delivery_address: delivery?.address || "",
    delivery_fee: deliveryFee,

    items: items.map(item => ({
      id: item.id,
      quantity: item.quantity,
      name: item.name || "",
      color: item.colour || item.color || "",
      size: item.size || ""
    })),

    custom_fields: [
      {
        display_name: "Order Items",
        variable_name: "order_items",
        value: items.map(item =>
          `${item.name || `Product ID ${item.id}`} x ${item.quantity}${(item.colour || item.color) ? `, Colour: ${item.colour || item.color}` : ""}${item.size ? `, Size: ${item.size}` : ""}`
        ).join("; ")
      },
      {
        display_name: "Delivery Method",
        variable_name: "delivery_method_display",
        value: delivery?.method || "pickup"
      },
      {
  display_name: "Delivery Address",
  variable_name: "delivery_address_display",
  value: delivery?.address || "Pickup"
},
{
  display_name: "Customer WhatsApp",
  variable_name: "customer_whatsapp",
  value: delivery?.whatsappPhone || ""
},
{
  display_name: "Delivery Call Number",
  variable_name: "delivery_call_number",
  value: delivery?.phone || ""
}
    ]
  }
})
      }
    );

    const result = await response.json();

    if (!response.ok || !result.status) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: result.message || "Could not start payment."
        })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        data: result.data
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: error.message || "Payment could not be started."
      })
    };
  }
};
