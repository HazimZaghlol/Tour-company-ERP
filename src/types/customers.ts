export interface Phone {
  id: number;
  number: string;
  clientId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: number;
  address: string;
  clientId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: number;
  name: string;
  idNumber: string;
  city: string;
  governorate: string;
  createdAt: string;
  updatedAt: string;
  phones: Phone[];
  addresses: Address[];
}

export interface GetClientsResponse {
  success: boolean;
  message: string;
  clients: Client[];
}

export interface CreateClientBody {
  name: string;
  idNumber: string;
  city: string;
  governorate: string;
  phones: string[];
  addresses: string[];
}
