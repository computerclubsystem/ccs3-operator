import { Message, MessageType, ReplyMessage } from '../index-declarations';
import { Tariff } from '../index-entities';

export interface RequestedConstrainedPrepaidTariff {
    name: string;
    description?: string | null;
    canBeStartedByCustomer?: boolean | null;
}

export interface CreateConstrainedPrepaidTariffRequestMessageBody {
  tariff: RequestedConstrainedPrepaidTariff;
}

export type CreateConstrainedPrepaidTariffRequestMessage = Message<CreateConstrainedPrepaidTariffRequestMessageBody>;

export function createCreateConstrainedPrepaidTariffRequestMessage(): CreateConstrainedPrepaidTariffRequestMessage {
  const msg: CreateConstrainedPrepaidTariffRequestMessage = {
    header: { type: MessageType.createConstrainedPrepaidTariffRequest },
    body: {} as CreateConstrainedPrepaidTariffRequestMessageBody,
  };
  return msg;
}

export interface CreateConstrainedPrepaidTariffReplyMessageBody {
  tariff?: Tariff;
}

export type CreateConstrainedPrepaidTariffReplyMessage = ReplyMessage<CreateConstrainedPrepaidTariffReplyMessageBody>;
