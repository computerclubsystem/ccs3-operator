import { Message, ReplyMessage, MessageType } from '../index-declarations';

export type GetConstrainedPrepaidTariffSettingsRequestMessageBody = object;

export type GetConstrainedPrepaidTariffSettingsRequestMessage = Message<GetConstrainedPrepaidTariffSettingsRequestMessageBody>;

export function createGetConstrainedPrepaidTariffSettingsRequestMessage(): GetConstrainedPrepaidTariffSettingsRequestMessage {
  const msg: GetConstrainedPrepaidTariffSettingsRequestMessage = {
    header: { type: MessageType.getConstrainedPrepaidTariffSettingsRequest },
    body: {} as GetConstrainedPrepaidTariffSettingsRequestMessageBody,
  };
  return msg;
}

export interface ConstrainedPrepaidTariffSettings {
    duration: number;
    price: number;
    groupIds: number[];
    password: string;
}

export interface GetConstrainedPrepaidTariffSettingsReplyMessageBody {
  constrainedPrepaidTariffSettings: ConstrainedPrepaidTariffSettings | null;
}

export type GetConstrainedPrepaidTariffSettingsReplyMessage = ReplyMessage<GetConstrainedPrepaidTariffSettingsReplyMessageBody>;
