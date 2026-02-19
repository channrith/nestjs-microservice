import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class EchoController {
  @MessagePattern('echo')
  echo(@Payload() data: object) {
    console.log('echo', data);
    return data;
  }
}
