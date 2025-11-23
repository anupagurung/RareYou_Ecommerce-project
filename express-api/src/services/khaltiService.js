import axios from "axios";

export const initializeKhaltiPayment = async (details) => {
  const headers = {
    Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
    "Content-Type": "application/json",
  };

  const payload = {
    return_url: details.return_url,
    website_url: details.website_url,
    amount: details.amount, // in Paisa
    purchase_order_id: details.purchase_order_id,
    purchase_order_name: details.purchase_order_name,
    customer_info: details.customer_info,
  };

  const response = await axios.post(
    "https://a.khalti.com/api/v2/epayment/initiate/",
    payload,
    { headers }
  );

  return response.data;
};

export const verifyKhaltiPayment = async (pidx) => {
  const headers = {
    Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
    "Content-Type": "application/json",
  };

  const response = await axios.post(
    "https://a.khalti.com/api/v2/epayment/lookup/",
    { pidx },
    { headers }
  );

  return response.data;
};