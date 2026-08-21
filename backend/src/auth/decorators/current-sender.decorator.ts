import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Sender } from '../../senders/domain/entities/sender.entity';

export const CurrentSender = createParamDecorator(
  (data: keyof Sender | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const sender: Sender = request.user;

    if (!sender) {
      return null;
    }

    return data ? sender[data] : sender;
  },
);
