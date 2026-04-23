import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import cookieParser from "cookie-parser";

import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix("api");
  app.use(cookieParser());
  app.enableCors({
    origin: ["http://localhost:3000"],
    credentials: true
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true
    })
  );

  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle("PubShare API")
      .setDescription("Core REST API for the PubShare MVP")
      .setVersion("0.1.0")
      .addCookieAuth("pubshare_session")
      .build()
  );

  SwaggerModule.setup("api/docs", app, document);

  await app.listen(process.env.API_PORT ?? 4000);
}

void bootstrap();

