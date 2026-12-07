import { notifications } from "@mantine/notifications";
import { writeText } from "@tauri-apps/plugin-clipboard-manager";

import type { Server } from "@/types/server.ts";
import {
  CopyFailNotification,
  CopySuccessNotification,
} from "@/notifications/shell.tsx";
import { buildSSHParams } from "@/utils/buildSSHParams.ts";

export const copySSHCommand = async (server: Server, jumpServer?: Server) => {
  const command = ["ssh"].concat(
    buildSSHParams(server.access.regular, jumpServer?.access.regular),
  );

  try {
    await writeText(command.join(" "));
    notifications.show(CopySuccessNotification);
  } catch (e) {
    notifications.show(CopyFailNotification);
  }
};
