import type { AccessRegular } from "@/types/server.ts";
import { DefaultSSHPort, DefaultSSHUser } from "@/common/constants.ts";
import { buildAddressWithPort } from "@/utils/buildAddressWithPort.ts";

export const buildSSHParams = (
  server: AccessRegular,
  jumpServer?: AccessRegular,
): string[] => {
  const sshArgs: string[] = [];
  if (jumpServer) {
    sshArgs.push(
      "-J",
      `${jumpServer.user || DefaultSSHUser}@${buildAddressWithPort(jumpServer.address, jumpServer.port)}`,
    );
  }
  if (server.port !== DefaultSSHPort) {
    // Is not default SSH port
    sshArgs.push("-p", server.port.toString());
  }
  sshArgs.push(`${server.user || DefaultSSHUser}@${server.address}`);

  return sshArgs;
};
