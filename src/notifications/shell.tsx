import type { NotificationData } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";

import i18next from "@/i18n/loaders/main.ts";
import { notificationIconStyle } from "@/common/styles.ts";

export const LoadingNotification: NotificationData = {
  color: "blue",
  loading: true,
  title: i18next.t("ssh.notificationLoadingTitle"),
  message: i18next.t("ssh.notificationLoadingMessage"),
  autoClose: false,
  withCloseButton: false,
};

export const SuccessNotification: NotificationData = {
  color: "teal",
  title: i18next.t("ssh.notificationSuccessTitle"),
  message: i18next.t("ssh.notificationSuccessMessage"),
  icon: <IconCheck style={notificationIconStyle} />,
  loading: false,
  autoClose: 4_000,
};

export const FailNotification: NotificationData = {
  color: "red",
  message: i18next.t("ssh.notificationFailMessage"),
};

export const CopySuccessNotification: NotificationData = {
  color: "green",
  title: i18next.t("ssh.notificationCopySuccessTitle"),
  message: i18next.t("ssh.notificationCopySuccessMessage"),
};

export const CopyFailNotification: NotificationData = {
  color: "red",
  title: i18next.t("ssh.notificationCopyFailTitle"),
  message: i18next.t("ssh.notificationCopyFailMessage"),
};
