import express from 'express';
import type { Diagnosis, NonSensitivePatient, NewPatientEntry } from './src/types.ts';
import diagnosesData from './data/diagnoses.ts';
import patientData from './data/patients.ts'
import cors from 'cors';
import patientService from './src/services/patientService.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3001;

app.get('/api/ping', (_req, res) => {
  console.log('someone pinged here');
  res.send('pong');
});

app.get('/api/diagnoses', (_req, res) => {
  const diagnoses: Diagnosis[] = diagnosesData;
  res.send(diagnoses);
});

app.get('/api/patients', (_req, res) => {
  const patients: NonSensitivePatient[] = patientData.map(
    ({ id, name, dateOfBirth, gender, occupation }) => ({
      id,
      name,
      dateOfBirth,
      gender,
      occupation,
    })
  );
  res.send(patients);
});

app.post('/api/patients', (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { name, dateOfBirth, ssn, gender, occupation } = req.body;

  const newEntry: NewPatientEntry = {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    name,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    dateOfBirth,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    ssn,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    gender,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    occupation,
  };

  const addedPatient = patientService.addPatient(newEntry);
  res.json(addedPatient);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
