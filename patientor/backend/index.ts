import express from 'express';
import type { Diagnosis, NonSensitivePatient, NewPatientEntry } from './src/types.ts';
import diagnosesData from './data/diagnoses.ts';
import patientData from './data/patients.ts'
import cors from 'cors';
import patientService from './src/services/patientService.ts';
import parseNewPatientEntry from './src/utils.ts';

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
  try {
    const newEntry = parseNewPatientEntry(req.body);
    const addedPatient = patientService.addPatient(newEntry);
    res.json(addedPatient);
  } catch (error: unknown) {
    let errorMessage = 'Something went wrong.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    res.status(400).send(errorMessage);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
