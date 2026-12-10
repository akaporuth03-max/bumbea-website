exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method not allowed" })
    };
  }

  try {
    const { email, items } = JSON.parse(event.body || "{}");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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

    const prices = {
      1: 8000,
      2: 12000,
      3: 5500,
      4: 5000,
      5: 8000,
      6: 7000,
      7: 7500,
      8: 6500,
      9: 8000,
      10: 12000,
      11: 11000
    };

    let total = 0;

    for (const item of items) {
      const price = prices[item.id];
      const quantity = Number(item.quantity);

      if (!price || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        return {
          statusCode: 400,
          body: JSON.stringify({ message: "Invalid cart item." })
        };
      }

      total += price * quantity;
    }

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
          currency: "NGN",
          callback_url: "https://bumbea.name.ng/"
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
        authorization_url: result.data.authorization_url,
        reference: result.data.reference
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Payment could not be started." })
    };
  }
};
