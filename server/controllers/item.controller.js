import { Item } from "../models/item.model.js";

// CREATE ITEM
export const createItem = async (req, res) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export const getItems = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 5,
      sort = "createdAt:desc",
      search = ""
    } = req.query;

    const [sortField, sortOrder] = sort.split(":");

    // SEARCH QUERY
    const query = search
      ? { title: { $regex: search, $options: "i" } }
      : {};

    // PAGINATION + SORT + FILTER
    const items = await Item.find(query)
      .sort({ [sortField]: sortOrder === "asc" ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // TOTAL COUNT FOR PAGINATION
    const totalCount = await Item.countDocuments(query);

    res.json({
      data: items,
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
      currentPage: Number(page)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET SINGLE ITEM
export const getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    res.json(item);
  } catch {
    res.status(404).json({ error: "Item not found" });
  }
};

// UPDATE
export const updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch {
    res.status(400).json({ error: "Update failed" });
  }
};

// DELETE
export const deleteItem = async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch {
    res.status(400).json({ error: "Delete failed" });
  }
};
