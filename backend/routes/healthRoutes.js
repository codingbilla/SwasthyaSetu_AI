const express = require("express");
const {
  symptomGuide,
  medicineCheck,
  knowledgeSimplifier,
} = require("../controllers/healthController");

const router = express.Router();

router.post("/symptom-guide", symptomGuide);
router.post("/medicine-check", medicineCheck);
router.post("/knowledge-simplifier", knowledgeSimplifier);

module.exports = router;