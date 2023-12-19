export interface Note {
  guid: string
  createdBy: CreatedBy
  content: string
  notesType: string
  contractName: string
  metaDataResponseDTO: MetaDataResponseDto
}

export interface CreatedBy {
  id: number
  guid: string
  firstName: string
  lastName: string
  email: string
  contactNumber: string
}

export interface MetaDataResponseDto {
  createDate: string
  modifiedDate: string
  createdBy: CreatedBy2
  modifiedBy: ModifiedBy
}

export interface CreatedBy2 {
  id: number
  guid: string
  firstName: string
  lastName: string
  email: string
  contactNumber: string
}

export interface ModifiedBy {
  id: number
  guid: string
  firstName: string
  lastName: string
  email: string
  contactNumber: string
}
