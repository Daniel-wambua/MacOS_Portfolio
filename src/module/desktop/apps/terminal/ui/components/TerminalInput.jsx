import { useEffect } from "react";
import { Terminal as XTerm } from "xterm";
import "xterm/css/xterm.css";
import { FitAddon } from "@xterm/addon-fit";
import { executeTerminalCommand } from "@module/shared/terminalCommands";
import useWindowsStore from "@store/window";

const TerminalInput = ({ terminalRef, xtermRef, fitAddonRef, commandRef }) => {
  const isOpen = useWindowsStore((state) => state.windows.terminal?.isOpen);

  useEffect(() => {
    if (!isOpen || !terminalRef.current) return;

    let term = null;
    let fitAddon = null;
    let isOpened = false;
    let bannerShown = false;
    let printBanner = null;

    const setupHandlers = (t) => {
      const prompt = () => {
        t.write("\r\n\x1b[1;32mhavoc@macbook ~ %\x1b[0m ");
      };

      const println = (msg) => {
        t.write("\r\n" + msg + "\x1b[0m");
      };

      const gradientChar = (char, tVal) => {
        const colors = [
          [239, 68, 68],
          [249, 115, 22],
          [234, 179, 8],
        ];
        let r, g, b;
        if (tVal <= 0.5) {
          const f = tVal / 0.5;
          r = Math.round(colors[0][0] + (colors[1][0] - colors[0][0]) * f);
          g = Math.round(colors[0][1] + (colors[1][1] - colors[0][1]) * f);
          b = Math.round(colors[0][2] + (colors[1][2] - colors[0][2]) * f);
        } else {
          const f = (tVal - 0.5) / 0.5;
          r = Math.round(colors[1][0] + (colors[2][0] - colors[1][0]) * f);
          g = Math.round(colors[1][1] + (colors[2][1] - colors[1][1]) * f);
          b = Math.round(colors[1][2] + (colors[2][2] - colors[1][2]) * f);
        }
        return `\x1b[38;2;${r};${g};${b}m${char}`;
      };
      const gradientLine = (str) =>
        [...str].map((c, i, a) => gradientChar(c, a.length > 1 ? i / (a.length - 1) : 0)).join("") +
        "\x1b[0m";

      const bulkLines = [
        "██╗  ██╗ █████╗ ██╗   ██╗ ██████╗  ██████╗",
        "██║  ██║██╔══██╗██║   ██║██╔═══██╗██╔════╝",
        "███████║███████║██║   ██║██║   ██║██║     ",
        "██╔══██║██╔══██║╚██╗ ██╔╝██║   ██║██║     ",
        "██║  ██║██║  ██║ ╚████╔╝ ╚██████╔╝╚██████╗",
        "╚═╝  ╚═╝╚═╝  ╚═╝  ╚═══╝   ╚═════╝  ╚═════╝",
      ];
      printBanner = (terminal) => {
        if (terminal.cols >= 62) {
          bulkLines.forEach((line) => terminal.writeln(gradientLine(line)));
          bannerShown = true;
        } else {
          bannerShown = false;
        }
        terminal.write("Last login: " + new Date().toLocaleString() + " / help?");
        prompt();
      };

      printBanner(t);

      t.onData((data) => {
        const code = data.charCodeAt(0);

        if (code === 13) {
          const cmd = commandRef.current.trim();
          if (cmd === "") {
            prompt();
            return;
          }

          const result = executeTerminalCommand(cmd);
          if (result.clear) t.clear();
          else result.lines.forEach(println);

          commandRef.current = "";
          prompt();
        } else if (code === 127 || code === 8) {
          if (commandRef.current.length > 0) {
            commandRef.current = commandRef.current.slice(0, -1);
            t.write("\b \b");
          }
        } else if (code >= 32 && code <= 126) {
          commandRef.current += data;
          t.write(data);
        }
      });
    };

    const tryInit = () => {
      if (isOpened || !terminalRef.current) return;
      const { width, height } = terminalRef.current.getBoundingClientRect();
      if (width > 0 && height > 0) {
        term = new XTerm({
          cursorBlink: true,
          fontFamily: "Menlo, Monaco, 'Courier New', monospace",
          fontSize: 14,
          lineHeight: 1.4,
          theme: {
            background: "#ffffff",
            foreground: "#333333",
            cursor: "#333333",
            selectionBackground: "#b5d5ff",
          },
        });

        fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef.current);
        isOpened = true;

        xtermRef.current = term;
        fitAddonRef.current = fitAddon;

        try {
          fitAddon.fit();
        } catch (e) {
          console.warn("Could not fit terminal on lazy open:", e);
        }

        setupHandlers(term);
      }
    };

    tryInit();

    let resizeTimer = null;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        if (width <= 0 || height <= 0) return;
      }
      if (!isOpened) {
        tryInit();
      } else if (fitAddonRef.current) {
        try {
          fitAddonRef.current.fit();
        } catch {
          /* empty */
        }

        // Debounced banner toggle on resize
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (!term || !printBanner) return;
          const shouldShow = term.cols >= 62;
          if (shouldShow !== bannerShown) {
            term.reset();
            commandRef.current = "";
            printBanner(term);
          }
        }, 200);
      }
    });

    resizeObserver.observe(terminalRef.current);

    const timer = setTimeout(() => {
      if (!isOpened) {
        tryInit();
      } else if (fitAddonRef.current && terminalRef.current) {
        const { width, height } = terminalRef.current.getBoundingClientRect();
        if (width > 0 && height > 0) {
          try {
            fitAddonRef.current.fit();
          } catch {
            /* empty */
          }
        }
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
      if (term) {
        term.dispose();
      }
      xtermRef.current = null;
      fitAddonRef.current = null;
    };
  }, [isOpen, commandRef, fitAddonRef, terminalRef, xtermRef]);

  return (
    <div
      ref={terminalRef}
      className="flex-1 w-full bg-white pt-4 px-4 pb-12 outline-none xterm-wrapper"
      style={{ overflow: "hidden" }}
    />
  );
};

export default TerminalInput;
