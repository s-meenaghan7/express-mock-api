import cors from "cors"
import express from "express"
import { ContactFormBody } from "./types"

const app = express()
const PORT = process.env.PORT || 3000

// Enable CORS so your frontend (running on a different port) can call it
app.use(cors())
app.use(express.json())

// Simple in-memory counter
let visitorCount = 42

// Endpoint to simulate incrementing visitor count
app.post("/visitor", (req, res) => {
  visitorCount++
  console.log(`count: ${visitorCount}`)
  res.json({ count: visitorCount })
})

// Optional GET endpoint for debugging
app.get("/visitor", (req, res) => {
  res.json({ count: visitorCount })
})

// Contact form endpoint
app.post("/contact", async (req, res) => {
  const formData: ContactFormBody = req.body

  const now = new Date()
  const hhmmss = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`
  console.log(`Processing request from [${formData.name}] at [${hhmmss}] ...`)

  for (let i = 3; i > 0; i--) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  console.dir(formData)

  res.status(200).json()
})

app.listen(PORT, () => {
  console.log(`✅ Mock API running on http://localhost:${PORT}`)
})
