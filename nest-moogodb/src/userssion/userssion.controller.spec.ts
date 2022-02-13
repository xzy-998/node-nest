import { Test, TestingModule } from '@nestjs/testing';
import { UserssionController } from './userssion.controller';

describe('UserssionController', () => {
  let controller: UserssionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserssionController],
    }).compile();

    controller = module.get<UserssionController>(UserssionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
