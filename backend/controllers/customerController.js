import { getAllCustomers } from "../models/customerModel.js";

export async function getCustomers(req, res) {
  try {
    const { status } = req.query;
    let customers = await getAllCustomers();

    if (status && status !== "All") {
      customers = customers.filter(
        (c) => c.status.toLowerCase() === status.toLowerCase(),
      );
    }

    res.json(customers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch customers" });
  }
}
