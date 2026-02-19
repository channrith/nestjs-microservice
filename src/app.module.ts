import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { EchoModule } from './microservices/echo.module';
import { TCP_MICROSERVICE_PORT } from './microservices/constants';

@Module({
  imports: [
    EchoModule,
    ClientsModule.register([
      {
        name: 'ECHO_SERVICE',
        transport: Transport.TCP,
        options: { host: 'localhost', port: TCP_MICROSERVICE_PORT },
      },
    ]),
  ],
})
export class AppModule {}
