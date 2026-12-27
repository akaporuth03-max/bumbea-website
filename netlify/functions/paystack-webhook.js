const crypto = require("crypto");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    const signature = event.headers["x-paystack-signature"];

    const hash = crypto
      .createHmac("sha512", process.env.PAYSTACK_SECRET_KEY)
      .update(event.body)
      .digest("hex");

    if (!signature || hash !== signature) {
      return { statusCode: 401, body: "Invalid signature" };
    }

    const payload = JSON.parse(event.body);

    if (payload.event !== "charge.success") {
      return { statusCode: 200, body: "Event ignored" };
    }

    const reference = payload.data.reference;

    const verifyResponse = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
        }
      }
    );

    const verification = await verifyResponse.json();

    if (
      !verifyResponse.ok ||
      !verification.status ||
      verification.data.status !== "success"
    ) {
      return { statusCode: 400, body: "Payment not verified" };
    }

    const metadata = verification.data.metadata || {};
    const items = metadata.items || [];

    const orderItems = items.map(item =>
      `${item.name || "Product"} x${item.quantity || 1}`
    ).join(", ");

    const message = [
      "NEW PAID BUMBEA ORDER",
      `Reference: ${reference}`,
      `Customer: ${verification.data.customer.email}`,
      `Amount: ₦${(verification.data.amount / 100).toLocaleString("en-NG")}`,
      `Items: ${orderItems || "Check order details"}`,
      `Delivery: ${metadata.delivery_method || "pickup"}`,
      `Name: ${metadata.delivery_name || "N/A"}`,
      `Phone: ${metadata.delivery_phone || "N/A"}`,
      `Address: ${metadata.delivery_address || "N/A"}`,
      `City: ${metadata.delivery_city || "N/A"}`,
      `State: ${metadata.delivery_state || "N/A"}`
    ].join("\n");

    const whatsappResponse = await fetch(
      `https://graph.facebook.com/v22.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: process.env.WHATSAPP_NOTIFY_NUMBER,
          type: "template",
          template: {
            name: "bumbea_new_paid_order",
            language: { code: "en" },
            components: [{
              type: "body",
              parameters: [{
                type: "text",
                text: message
              }]
            }]
          }
        })
      }
    );

    const whatsappResult = await whatsappResponse.json();

    if (!whatsappResponse.ok) {
      console.error("WhatsApp error:", whatsappResult);
      return { statusCode: 502, body: "WhatsApp notification failed" };
    }

    return { statusCode: 200, body: "Order notification sent" };

  } catch (error) {
    console.error("Webhook error:", error);
    return { statusCode: 500, body: "Webhook processing failed" };
  }
};
