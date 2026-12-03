import type { TextareaRenderable } from "@opentui/core";
import { useRenderer } from "@opentui/react";
import { useCallback, useEffect, useRef } from "react";

import { useDialog } from "../../providers/dialog";
import { useToast } from "../../providers/toast";
import type { Command } from "../commands-menu";
import useCommandMenu from "../commands-menu/use-command-menu";
import type { Props } from "./types";

function useInput({ onSubmit, disabled = false }: Props) {
  const textareaRef = useRef<TextareaRenderable>(null);
  const renderer = useRenderer();
  const toast = useToast();
  const dialog = useDialog();

  const {
    showCommandMenu,
    commandQuery,
    selectedIndex,
    scrollRef,
    handleContentChange,
    resolveCommand,
    setSelectedIndex,
  } = useCommandMenu();

  const handleTextareaContentChange = useCallback(() => {
    const textarea = textareaRef.current;

    // Early return if its empty
    if (textarea === null) {
      return;
    }

    handleContentChange(textarea.plainText);
  }, [handleContentChange]);

  const handleOnSubmit = useCallback(() => {
    if (disabled) {
      return;
    }

    const textarea = textareaRef.current;

    if (textarea === null) {
      return;
    }

    const text = textarea.plainText.trim();

    if (text.length === 0) {
      return;
    }

    onSubmit(text);
    textarea.setText("");
  }, [disabled, onSubmit]);

  const handleCommand = useCallback(
    (command: Command | undefined) => {
      const textarea = textareaRef.current;

      if (textarea === null || command === undefined) {
        return;
      }

      textarea.setText("");

      if (command.action === undefined) {
        textarea.insertText(`${command.value} `);
        return;
      }

      void command.action({
        exit: () => {
          renderer.destroy();
        },
        toast,
        dialog,
      });
    },
    [renderer, toast, dialog],
  );

  const handleCommandExecute = useCallback(
    (index: number) => {
      handleCommand(resolveCommand(index));
    },
    [resolveCommand, handleCommand],
  );

  useEffect(() => {
    const textarea = textareaRef.current;

    if (textarea === null) {
      return;
    }

    textarea.onSubmit = () => {
      if (disabled) {
        return;
      }

      if (showCommandMenu) {
        handleCommand(resolveCommand(selectedIndex));
        return;
      }

      handleOnSubmit();
    };
  }, [disabled, showCommandMenu, handleCommand, resolveCommand, selectedIndex, handleOnSubmit]);

  return {
    textareaRef,
    showCommandMenu,
    commandQuery,
    selectedIndex,
    scrollRef,
    handleTextareaContentChange,
    handleCommandExecute,
    setSelectedIndex,
    disabled,
  };
}

export default useInput;
