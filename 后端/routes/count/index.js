const express = require("express");
const router = express.Router();
const handle = require("./handle");
router.post("/count/listNum", handle.listNum);
router.post("/count/listActivity", handle.listActivity);
router.post("/count/topActivityParticipation", handle.topActivityParticipation);
router.post("/count/activityReviewStatus", handle.activityReviewStatus);
module.exports = router;