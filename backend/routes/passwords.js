const express = require("express")
const router = express.Router()
const { body, validationResult } = require("express-validator")
const Password = require("../models/Password")

// Validation middleware
const passwordValidation = [
  body("website").notEmpty().withMessage("Website name is required"),
  body("username").notEmpty().withMessage("Username is required"),
  body("password").notEmpty().withMessage("Password is required"),
]

// @route   GET /api/passwords
// @desc    Get all passwords
// @access  Public
router.get("/", async (req, res) => {
  try {
    const passwords = await Password.find().sort({ createdAt: -1 })
    res.json({
      success: true,
      count: passwords.length,
      data: passwords,
    })
  } catch (error) {
    console.error("Error fetching passwords:", error)
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    })
  }
})

// @route   GET /api/passwords/:id
// @desc    Get single password by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const password = await Password.findById(req.params.id)

    if (!password) {
      return res.status(404).json({
        success: false,
        message: "Password not found",
      })
    }

    res.json({
      success: true,
      data: password,
    })
  } catch (error) {
    console.error("Error fetching password:", error)
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    })
  }
})

// @route   POST /api/passwords
// @desc    Create new password
// @access  Public
router.post("/", passwordValidation, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: errors.array(),
      })
    }

    const { website, username, password, category, notes } = req.body

    const newPassword = new Password({
      website,
      username,
      password,
      category,
      notes,
    })

    const savedPassword = await newPassword.save()

    res.status(201).json({
      success: true,
      message: "Password created successfully",
      data: savedPassword,
    })
  } catch (error) {
    console.error("Error creating password:", error)
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    })
  }
})

// @route   PUT /api/passwords/:id
// @desc    Update password
// @access  Public
router.put("/:id", passwordValidation, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: errors.array(),
      })
    }

    const { website, username, password, category, notes } = req.body

    const updatedPassword = await Password.findByIdAndUpdate(
      req.params.id,
      {
        website,
        username,
        password,
        category,
        notes,
        updatedAt: Date.now(),
      },
      { new: true, runValidators: true },
    )

    if (!updatedPassword) {
      return res.status(404).json({
        success: false,
        message: "Password not found",
      })
    }

    res.json({
      success: true,
      message: "Password updated successfully",
      data: updatedPassword,
    })
  } catch (error) {
    console.error("Error updating password:", error)
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    })
  }
})

// @route   DELETE /api/passwords/:id
// @desc    Delete password
// @access  Public
router.delete("/:id", async (req, res) => {
  try {
    const deletedPassword = await Password.findByIdAndDelete(req.params.id)

    if (!deletedPassword) {
      return res.status(404).json({
        success: false,
        message: "Password not found",
      })
    }

    res.json({
      success: true,
      message: "Password deleted successfully",
      data: deletedPassword,
    })
  } catch (error) {
    console.error("Error deleting password:", error)
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    })
  }
})

module.exports = router
