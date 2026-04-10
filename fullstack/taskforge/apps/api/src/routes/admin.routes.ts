import { Router } from "express"
import { deleteEmployee, me, readEmployee, registerEmployee, restoreEmployee, updateEmployee, updateProfile } from "../controllers/admin.controllers"
const router = Router()

router
    .put("/update-profile/:id", updateProfile)
    .get("/me", me)
    .post("/employee-register", registerEmployee)
    .get("/employee", readEmployee)

    .delete("/employee-delete/:eid", deleteEmployee)
    .post("/employee-restore/:eid", restoreEmployee)
    .put("/employee-update/:eid", updateEmployee)

export default router