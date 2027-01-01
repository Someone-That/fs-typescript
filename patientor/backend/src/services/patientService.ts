import { v1 as uuid } from 'uuid';
import patients from '../../data/patients.ts';
import { Gender, type Gender as GenderType, type NewPatientEntry, type NonSensitivePatient, type Patient } from '../types.ts';

const isGender = (gender: string): gender is GenderType =>
  Object.values(Gender).some((validGender) => validGender === gender);

const getNonSensitivePatients = (): NonSensitivePatient[] =>
  patients.map(({ id, name, dateOfBirth, gender, occupation }) => {
    if (!isGender(gender)) {
      throw new Error(`Unexpected patient gender: ${gender}`);
    }

    return { id, name, dateOfBirth, gender, occupation };
  });

const addPatient = (entry: NewPatientEntry): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...entry,
  };

  patients.push(newPatient);
  return newPatient;
};

export default { addPatient, getNonSensitivePatients };
