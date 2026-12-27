exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method not allowed" })
    };
  }

  try {
    const { reference } = JSON.parse(event.body || "{}");

    if (!reference) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Payment reference is required." })
      };
    }

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
        }
      }
    );

    const result = await response.json();

    if (!response.ok || !result.status || result.data?.status !== "success") {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          message: "Payment could not be verified."
        })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        reference: result.data.reference
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "Unable to verify payment."
      })
    };
  }
};
