export interface AddDocumentRequest {
  id?: number,
  name: string,
  extension: string,
  description: string,
  docType: string,
  datas: File
}
