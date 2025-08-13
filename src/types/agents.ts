export interface AgentPhone {
  id: number;
  number: string;
  agentId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Agent {
  id: number;
  name: string;
  governorate: string;
  city: string;
  createdAt: string;
  updatedAt: string;
  phones: AgentPhone[];
}

export interface GetAgentsResponse {
  success: boolean;
  message: string;
  agents: Agent[];
}

export type CreateUmrahAgentBody = {
  name: string;
  city: string;
  governorate: string;
  phones: string[];
};

export type UmrahAgent = {
  id: number;
  name: string;
  city: string;
  governorate: string;
  phones: {
    id: number;
    number: string;
    agentId: number;
    createdAt: string;
    updatedAt: string;
  }[];
  createdAt: string;
  updatedAt: string;
};

export type UpdateUmrahAgentBody = {
  name?: string;
  city?: string;
  governorate?: string;
  phones?: string[];
};
