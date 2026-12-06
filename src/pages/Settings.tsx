import { useForm } from "@mantine/form";
import { Box, Button, ButtonGroup, Flex, ScrollArea } from "@mantine/core";
import { useDispatch, useSelector } from "react-redux";
import { useDisclosure } from "@mantine/hooks";
import { useTranslation } from "react-i18next";
import { useEffect, useMemo } from "react";

import type { SettingsState } from "@/types/settings.ts";
import { defaultWorkspace } from "@/types/settings.ts";
import { saveSettings } from "@/slices/settingsSlice.ts";
import type { AppDispatch, RootState } from "@/store.ts";
import {
  decryptServer,
  encryptServer,
  readEncryption,
  updatePassword,
} from "@/slices/encryptionSlice.ts";
import UnlockModal from "@/components/UnlockModal.tsx";
import {
  readServers,
  saveServers,
  updateServerByIndex,
} from "@/slices/serversSlice.ts";
import { readSnippets } from "@/slices/snippetsSlice.ts";

import type { SettingsExtended } from "@/components/settings/types.ts";
import WorkspaceGroup from "@/components/settings/Workspace";
import GeneralGroup from "@/components/settings/General";
import CurrentWorkspaceGroup from "@/components/settings/CurrentWorkspace";
import CustomizeGroup from "@/components/settings/Customize";
import SaveButton from "@/components/settings/SaveButton";

const passwordUnchanged = "(keep-unchanged)";

const SettingsPage = () => {
  const { t } = useTranslation("main", { keyPrefix: "settings" });

  // Redux related
  const settings = useSelector((state: RootState) => state.settings);
  const encryption = useSelector((state: RootState) => state.encryption);
  const servers = useSelector((state: RootState) => state.servers);
  const dispatch = useDispatch<AppDispatch>();

  const form = useForm<SettingsExtended>({
    initialValues: {
      ...structuredClone(settings),
      password: encryption.isEncryptionEnabled ? passwordUnchanged : "",
    },
  });

  // Listen for encryption state change events
  useEffect(() => {
    const newPasswordState = encryption.isEncryptionEnabled
      ? passwordUnchanged
      : "";
    form.setInitialValues({
      ...form.getInitialValues(),
      password: newPasswordState,
    });
    // Also update the password field value
    form.setFieldValue("password", newPasswordState);
  }, [encryption.isEncryptionEnabled]);

  const save = async (newSettings: SettingsExtended) => {
    if (
      (encryption.isEncryptionEnabled || // Already encrypted
        newSettings.password !== "") && // Newly encrypt
      newSettings.password !== passwordUnchanged // Hope nobody will use this as a password
    ) {
      // Set new password
      const newEncryptionState = await dispatch(
        updatePassword(newSettings.password ?? ""),
      ).unwrap();
      servers.map((server, index) => {
        dispatch(
          updateServerByIndex({
            index,
            server: encryptServer(
              newEncryptionState,
              decryptServer(encryption, server),
            ),
          }),
        );
      });
      dispatch(saveServers(servers.map((server) => server.id)));
    }
    // Select workspace
    if (newSettings.workspaces.length === 0) {
      newSettings.workspaces.push(defaultWorkspace);
    }
    let currentWorkspaceIndex = newSettings.workspaces.findIndex(
      (w) => w.id === settings.current_workspace.id,
    );
    if (currentWorkspaceIndex === -1) {
      // Not found in new workspace list, try to inherit from old
      currentWorkspaceIndex = settings.workspaces.findIndex(
        (w) => w.id === settings.current_workspace.id,
      );

      if (
        currentWorkspaceIndex === -1 || // Not found
        currentWorkspaceIndex >= newSettings.workspaces.length // Already deleted
      ) {
        // Invalid index, fallback to first
        currentWorkspaceIndex = 0;
      }
    }
    const targetWorkspace = newSettings.workspaces[currentWorkspaceIndex];
    // Update settings
    const newSettingsState: SettingsState = {
      workspaces: newSettings.workspaces,
      current_workspace: targetWorkspace,
      default_ssh_action: newSettings.default_ssh_action,
      default_ssh_client: newSettings.default_ssh_client,
      check_update_at_startup: newSettings.check_update_at_startup,
      customize: newSettings.customize,
    };
    await dispatch(saveSettings(newSettingsState)).unwrap();
    if (form.isDirty("workspaces")) {
      // Initialize workspace
      dispatch(readServers());
      dispatch(readSnippets());
      dispatch(readEncryption());
    }
    form.setInitialValues({
      ...structuredClone(newSettings),
      password: Boolean(newSettings.password) ? passwordUnchanged : "",
    });
    form.reset();
  };

  const [
    isUnlockModalOpen,
    { open: openUnlockModal, close: closeUnlockModal },
  ] = useDisclosure(false);

  const currentWorkspaceIndex = useMemo(
    () =>
      settings.workspaces.findIndex(
        (w) => w.id === settings.current_workspace.id,
      ),
    [settings.workspaces, settings.current_workspace],
  );

  return (
    <>
      <ScrollArea p="md" h="100%">
        <form onSubmit={form.onSubmit(save)}>
          <Flex direction="column" gap="md">
            <GeneralGroup form={form} />

            <CustomizeGroup form={form} />

            <WorkspaceGroup form={form} />

            <CurrentWorkspaceGroup
              form={form}
              isUnlocked={encryption.isUnlocked}
              openUnlockModal={openUnlockModal}
              currentWorkspaceIndex={currentWorkspaceIndex}
            />
          </Flex>

          <SaveButton isEnabled={form.isDirty()} />
        </form>
      </ScrollArea>

      <UnlockModal
        isOpen={isUnlockModalOpen}
        close={closeUnlockModal}
        successMessage={t("unlockSuccessMessage")}
      />
    </>
  );
};

export default SettingsPage;
