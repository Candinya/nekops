import { DefaultSSHPort } from "@/common/constants.ts";

export const buildAddressWithPort = (address: string, port: number): string =>
  `${address.includes(":") ? `[${address}]` : address}${
    port !== DefaultSSHPort ? `:${port}` : ""
  }`;
