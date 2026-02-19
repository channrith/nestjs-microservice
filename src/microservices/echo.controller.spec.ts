import { Test, TestingModule } from '@nestjs/testing';
import { EchoController } from './echo.controller';

describe('EchoController', () => {
    let controller: EchoController;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [EchoController],
        }).compile();

        controller = module.get<EchoController>(EchoController);
    });

    it('echo returns the payload unchanged', () => {
        const payload = { foo: 'bar', num: 42 };
        const result = controller.echo(payload);
        expect(result).toBe(payload);
        expect(result).toEqual({ foo: 'bar', num: 42 });
    });
});