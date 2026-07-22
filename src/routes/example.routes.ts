import { Router } from "express";

import ExampleController from "@controllers/ExampleController";

// import UserAutenticated from '../middlewares/UserAuthenticated';

const exampleRouter = Router();
const exampleController = new ExampleController();

exampleRouter.post("/", exampleController.create);

export default exampleRouter;
