import { DefaultSSHPort } from "@/common/constants.ts";

export type BaseInfo = {
  id: string;
  name: string;
  comment: string; // Applications etc.
  tags: string[];
  color: string;
};

export type Provider = {
  name: string;
  type: "VPS" | "DS";
  product: string;
  price: number; // $/mo
  paid_annually: boolean; // Paid by year rather than month.
  start_since: string; // JSON cannot handle Date directly, so use string instead.
};

export type Traffic = {
  limit: number; // TB
  double_rate: boolean;
  bandwidth: number; // Mbps
};

export type Location = {
  region: string;
  datacenter: string;
  host_system: string;
  latitude?: number;
  longitude?: number;
  // altitude: number;
};

export type CPU = {
  count: number;
  manufacturer: string;
  model: string;
  core_count: number;
  thread_count: number;
  base_frequency: number; // GHz
};

export type Memory = {
  generation: number;
  ecc: boolean;
  size: number; // GB
  frequency: number; // MHz
};

export type Disk = {
  count: number;
  type: "HDD" | "SSD";
  interface: "SATA" | "SAS" | "NVMe";
  size: number;
  size_unit: "GB" | "TB";
  model: string;
};

export type Hardware = {
  cpu: CPU;
  memory: Memory;
  disk: Disk[];
};

export type IP = {
  address: string;
  cidr_prefix: number;
  family: "IPv4" | "IPv6";
  comment: string;
  alias: string; // rDNS etc.
};

export type Network = {
  public: IP[];
  private: IP[];
};

export type AccessRegular = {
  // SSH
  address: string;
  port: number;
  user: string;
  is_jump_server: boolean; // Is this server a SSH jump board?
};

export type AccessEmergency = {
  root_password: string;
  method: "VNC" | "IPMI" | "Other";
  address: string;
  username: string;
  password: string; // Method password
  comment: string;
};

export type Access = {
  regular: AccessRegular;
  emergency: AccessEmergency;
};

export type DetailsInfo = {
  provider: Provider;
  traffic: Traffic;
  location: Location;
  hardware: Hardware;
  network: Network;
  access: Access;
};

export type Server = BaseInfo & DetailsInfo;

export const defaultDisk: Disk = {
  count: 1,
  type: "SSD",
  interface: "NVMe",
  size: 256,
  size_unit: "GB",
  model: "",
};

export const defaultIP: IP = {
  address: "127.0.0.1",
  cidr_prefix: 32,
  family: "IPv4",
  comment: "",
  alias: "",
};

export const defaultServer: Server = {
  id: "",
  name: "",
  comment: "",
  tags: [],
  // icon: "",
  color: "#62b6e7",

  provider: {
    name: "",
    type: "VPS",
    product: "",
    price: 0,
    paid_annually: false,
    start_since: "",
  },

  traffic: {
    limit: 1,
    double_rate: true,
    bandwidth: 1000,
  },

  location: {
    region: "",
    datacenter: "",
    host_system: "",
  },

  hardware: {
    cpu: {
      count: 1,
      manufacturer: "",
      model: "",
      core_count: 1,
      thread_count: 1,
      base_frequency: 1,
    },
    memory: {
      generation: 4,
      ecc: false,
      size: 1,
      frequency: 2400,
    },
    disk: [],
  },

  network: {
    public: [],
    private: [],
  },

  access: {
    regular: {
      address: "",
      port: DefaultSSHPort,
      user: "",
      is_jump_server: false,
    },
    emergency: {
      root_password: "",
      method: "Other",
      address: "",
      username: "",
      password: "",
      comment: "",
    },
  },
};
