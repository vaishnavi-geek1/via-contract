export interface Tag {
  name: string;
  description: string;
  guid: string;
  orgId: number;
  tagEmoji: string;
  tagColor: TagColor;
}

export interface TagColor {
  guid: string;
  displayName: string;
  bgHexCode: string;
  fontHexCode: string;
  identifier: string;
  orderId: number;
}
