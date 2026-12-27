import { rem } from "@mantine/core";

export const actionIconStyle = { width: "70%", height: "70%" };

export const menuIconStyle = { width: ".8rem", height: ".8rem" };

export const actionRowStyle = (actionButtonsCount: number = 3) => ({
  width: `calc(${actionButtonsCount * 4}rem * var(--mantine-scale))`,
});

export const notificationIconStyle = { width: rem(18), height: rem(18) };
