import express, { type Request, type Response } from 'express';
import type { Diagnosis, NewPatientEntry, Patient } from './src/types.ts';
import diagnosesData from './data/diagnoses.ts';
import cors from 'cors';
import patientService from './src/services/patientService.ts';
import { newPatientParser, errorMiddleware } from './src/middleware.ts';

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
  res.send(patientService.getNonSensitivePatients());
});

app.post('/api/patients', newPatientParser, (req: Request<unknown, unknown, NewPatientEntry>, res: Response<Patient>) => {  
  const addedEntry = patientService.addPatient(req.body);  
  res.json(addedEntry);
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
