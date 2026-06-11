import express from 'express';
import {createPatient, deletePatient,getPatient, updatePatient} from '../controllers/patient.controller.js';

const router = express.Router();

router.post('/', createPatient);
router.get('/:id', getPatient);
router.put('/:id', updatePatient);
router.delete('/:id', deletePatient);

export default router;