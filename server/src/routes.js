import { Router } from "express";
import { getStats, listPlayers, getPlayer, postDeposit } from "./controllers.js";

const router = Router();

router.get("/stats", getStats);
router.get("/players", listPlayers);
router.get("/players/:id", getPlayer);
router.post("/deposits", postDeposit);

export default router;
