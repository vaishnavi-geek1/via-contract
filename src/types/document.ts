export interface Document {
  name: string;
  guid: string;
  documentSize: number;
  documentSizetype: string;
  contract: Contract;
  partnerOrg: PartnerOrg;
  metaData: MetaData;
}

export interface Contract {
  guid: string;
  name: string;
  links: any[];
}

export interface PartnerOrg {
  guid: string;
  name: string;
  links: any[];
}

export interface MetaData {
  createDate: string;
  modifiedDate: string;
  createdBy: CreatedBy;
  modifiedBy: ModifiedBy;
}

export interface CreatedBy {
  id: number;
  guid: string;
  firstName: string;
  lastName: string;
  email: string;
  contactNumber: string;
}

export interface ModifiedBy {
  id: number;
  guid: string;
  firstName: string;
  lastName: string;
  email: string;
  contactNumber: string;
}
