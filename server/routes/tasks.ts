import { Router } from "express";
const router = Router();

type Task = { id: number; title: string; done: boolean };
const tasks: Task[] = [
  {id: 1, title: "Prepare sprint notes", done: false},
  {id: 2, title: "Review pull requests", done: true}
];

router.get("/", (_req, res) => res.json(tasks));
router.post("/", (req, res) => {
  const title = String(req.body.title || "").trim();
  if (!title) return res.status(400).json({error: "Title is required"});
  const task = {id: tasks.length + 1, title, done: false};
  tasks.push(task);
  res.status(201).json(task);
});
router.patch("/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({error: "Not found"});
  task.done = Boolean(req.body.done);
  res.json(task);
});
export default router;
