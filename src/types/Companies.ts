export type Phone = {
  id: number;
  number: string;
  companyId: number;
  createdAt: string;
  updatedAt: string;
};

export type Company = {
  id: number;
  name: string;
  city: string;
  governorate: string;
  address: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  phones: Phone[];
};

export type CreateCompanyBody = {
  name: string;
  governorate: string;
  city: string;
  address: string;
  email: string;
  phones: string[];
};

export type UpdateCompanyBody = {
  name?: string;
  governorate?: string;
  city?: string;
  address?: string;
  email?: string;
  phones?: string[];
};

export type UpdateCompanyResponse = {
  success: boolean;
  message: string;
  company: Company;
};

export type GetCompaniesResponse = {
  success: boolean;
  message: string;
  companies: Company[];
};

export type CreateCompanyResponse = {
  success: boolean;
  message: string;
  company: Company;
};
