import { v1 as uuid } from 'uuid';
import patients from '../../data/patients.ts';
import type { NewPatientEntry, Patient } from '../types.ts';

const addPatient = (entry: NewPatientEntry): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...entry,
  };

  patients.push(newPatient);
  return newPatient;
};

export default { addPatient };
