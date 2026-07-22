import { Router } from "express";

import exampleRouter from "./example.routes";
import tipoPerfilRouter from "./tipoPerfil.routes";
import tipoCategoriaRouter from "./tipoCategoria.routes";
import categoriaRouter from "./categoria.routes";
import perfilRouter from "./perfil.routes";
import ocorrenciaRouter from "./ocorrencia.routes";
import interacaoRouter from "./interacao.routes";
import feedRouter from "./feed.routes";
import sessionRouter from "./session.routes";

const routes = Router();

routes.use("/example", exampleRouter);

routes.use("/tipoperfil", tipoPerfilRouter);

routes.use("/session", sessionRouter);

routes.use("/tipocategoria", tipoCategoriaRouter);

routes.use("/categoria", categoriaRouter);

routes.use("/perfil", perfilRouter);

routes.use("/ocorrencia", ocorrenciaRouter);

routes.use("/interacao", interacaoRouter);

routes.use("/feed", feedRouter);

export default routes;
