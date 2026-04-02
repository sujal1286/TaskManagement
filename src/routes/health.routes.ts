import { Router } from "express";
import {
  healthCheck,
  detailedHealthCheck
} from "../controllers/health.controller";

const router = Router();

router.get(
  "/",
  /*
    #swagger.tags = ['Health']
    #swagger.summary = 'Basic health check'
  */
  healthCheck
);
router.get(
  "/detailed",
  /*
    #swagger.tags = ['Health']
    #swagger.summary = 'Detailed health check'
  */
  detailedHealthCheck
);

export default router;
