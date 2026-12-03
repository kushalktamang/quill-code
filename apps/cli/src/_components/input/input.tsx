import CommandMenu from "../commands-menu/command-menu";
import StatusBar from "../ui/status-bar";
import { BORDER_SIDES, INPUT_BORDER_CHARS, TEXTAREA_KEY_BINDINGS } from "./constants";
import type { Props } from "./types";
import useInput from "./use-input";

function InputBar(props: Props) {
  const {
    disabled,
    textareaRef,
    showCommandMenu,
    commandQuery,
    selectedIndex,
    scrollRef,
    setSelectedIndex,
    handleCommandExecute,
    handleTextareaContentChange,
  } = useInput(props);

  return (
    <box width="100%" alignItems="center">
      <box
        border={BORDER_SIDES}
        // borderColor={colors.primary}
        customBorderChars={INPUT_BORDER_CHARS}
        width="100%"
      >
        <box
          position="relative"
          justifyContent="center"
          paddingX={2}
          paddingY={1}
          backgroundColor="#1A1A24"
          width="100%"
          gap={1}
        >
          {showCommandMenu && (
            <box
              position="absolute"
              bottom="100%"
              left={0}
              width="100%"
              backgroundColor="#1A1A24"
              zIndex={10}
            >
              <CommandMenu
                query={commandQuery}
                selectedIndex={selectedIndex}
                scrollRef={scrollRef}
                onSelect={setSelectedIndex}
                onExecute={handleCommandExecute}
              />
            </box>
          )}
          <textarea
            ref={textareaRef}
            focused={!disabled}
            keyBindings={TEXTAREA_KEY_BINDINGS}
            onContentChange={handleTextareaContentChange}
            placeholder="Fix a bug in the database"
          />
          <StatusBar />
        </box>
      </box>
    </box>
  );
}

export default InputBar;
