import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { GoogleCloudPubSubServer } from './microservices/google-cloud-pubsub.server';
import { TCP_MICROSERVICE_PORT } from './microservices/constants';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Custom transport – message pattern access only
  app.connectMicroservice<MicroserviceOptions>({
    strategy: new GoogleCloudPubSubServer(),
  });

  // TCP microservice – message pattern access only
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { port: TCP_MICROSERVICE_PORT },
  });

  await app.startAllMicroservices();
}

bootstrap();
