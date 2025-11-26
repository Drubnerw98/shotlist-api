// src/index.ts
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

type ShotStatus = "planned" | "shot" | "cut";

interface Shot {
    id: number;
    scene: string;
    description: string;
    status: ShotStatus;
}

let nextId = 3;

const shots: Shot[] = [
    { id: 1, scene: "INT. LIVING ROOM", description: "Wide of talent entering", status: "planned" },
    { id: 2, scene: "EXT. STREET", description: "Tracking shot of car pull-up", status: "shot" },
];

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// Get all shots
app.get("/shots", (req, res) => {
    res.json(shots);
});

// Add a new shot
app.post("/shots", (req, res) => {
    const { scene, description, status } = req.body as Partial<Shot>;

    if (!scene || !description) {
        return res.status(400).json({ error: "scene and description are required" });
    }

    const newShot: Shot = {
        id: nextId++,
        scene,
        description,
        status: status ?? "planned",
    };

    shots.push(newShot);
    res.status(201).json(newShot);
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
