import express from 'express';
import { taskStore } from './store';
import taskRoutes from './routes/tasks';

const app = express();
app.use(express.json());
app.locals.tasks = taskStore;
app.use('/api/tasks', taskRoutes);

const port = Number(process.env.PORT ?? 3001);
app.listen(port);
