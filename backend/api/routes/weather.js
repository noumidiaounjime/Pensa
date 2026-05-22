import { Router } from 'express';

const router = Router();

router.get("/:city", async (req, res) => {
  try {
    const response = await fetch(`https://wttr.in/${req.params.city}?format=j1`);
    const data = await response.json();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

export default router;
