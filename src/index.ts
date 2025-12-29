import cors from "cors"
import express from "express"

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

app.listen(PORT, () => {
  console.log(`✅ Mock API running on http://localhost:${PORT}`)
})
