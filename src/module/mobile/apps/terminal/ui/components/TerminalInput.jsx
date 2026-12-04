import React, { useEffect, useState } from "react";
import { Terminal as XTerm } from "xterm";
import "xterm/css/xterm.css";
import { FitAddon } from "@xterm/addon-fit";
import { executeTerminalCommand, TERMINAL_SHORTCUTS } from "@module/shared/terminalCommands";
import useWindowsStore from "@store/window";

const TerminalInput = ({ terminalRef, xtermRef, fitAddonRef, commandRef }) => {
  const [activeTerm, setActiveTerm] = useState(null);

  const shortcutKeys = TERMINAL_SHORTCUTS;

  const handleShortcutClick = (cmd) => {
    const term = activeTerm;
    if (!term) return;

    // Output command string to console
    term.write(cmd);

    // Command execution logic
    const println = (msg) => {
      term.write("\r\n" + msg + "\x1b[0m");
    };

    const prompt = () => {
      term.write("\r\n\x1b[1;32mhavoc@macbook ~ %\x1b[0m ");
    };

    const result = executeTerminalCommand(cmd);
    if (result.clear) term.clear();
    else result.lines.forEach(println);

    commandRef.current = "";
    prompt();
  };

  const isOpen = useWindowsStore((state) => state.windows.terminal?.isOpen);

  useEffect(() => {
    if (!isOpen || !terminalRef.current) return;

    const terminalEl = terminalRef.current;
    let term = null;
    let fitAddon = null;
    let isOpened = false;

    let touchStartY = 0;
    let lastTouchY = 0;
    let touchStartScrollTop = 0;
    let lastTouchTime = 0;
    let velocityY = 0;
    let animationFrameId = null;

    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
        lastTouchY = touchStartY;
        lastTouchTime = performance.now();
        velocityY = 0;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
        const viewport = terminalEl.querySelector(".xterm-viewport");
        if (viewport) {
          touchStartScrollTop = viewport.scrollTop;
        }
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches.length === 1) {
        const currentY = e.touches[0].clientY;
        const currentTime = performance.now();
        const deltaY = currentY - touchStartY;

        const viewport = terminalEl.querySelector(".xterm-viewport");
        if (viewport) {
          viewport.scrollTop = touchStartScrollTop - deltaY;

          const timeDiff = currentTime - lastTouchTime;
          if (timeDiff > 0) {
            velocityY = (currentY - lastTouchY) / timeDiff;
          }

          lastTouchY = currentY;
          lastTouchTime = currentTime;
          e.preventDefault();
        }
      }
    };

    const handleTouchEnd = () => {
      const viewport = terminalEl.querySelector(".xterm-viewport");
      if (!viewport || Math.abs(velocityY) < 0.1) return;

      let currentVelocity = velocityY;
      const friction = 0.95;

      const step = () => {
        if (Math.abs(currentVelocity) < 0.05) {
          animationFrameId = null;
          return;
        }

        viewport.scrollTop -= currentVelocity * 16;
        currentVelocity *= friction;
        animationFrameId = requestAnimationFrame(step);
      };

      animationFrameId = requestAnimationFrame(step);
    };

    terminalEl.addEventListener("touchstart", handleTouchStart, { passive: false });
    terminalEl.addEventListener("touchmove", handleTouchMove, { passive: false });
    terminalEl.addEventListener("touchend", handleTouchEnd, { passive: true });

    const setupHandlers = (t) => {
      const prompt = () => {
        t.write("\r\n\x1b[1;32mhavoc@macbook ~ %\x1b[0m ");
      };

      const println = (msg) => {
        t.write("\r\n" + msg + "\x1b[0m");
      };

      t.write("Last login: " + new Date().toLocaleString() + " / type help?");
      prompt();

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
          fontSize: 11,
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
        setActiveTerm(term);

        try {
          fitAddon.fit();
        } catch (e) {
          console.warn("Could not fit terminal on lazy open:", e);
        }

        setupHandlers(term);
      }
    };

    tryInit();

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        if (width <= 0 || height <= 0) return;
      }
      if (!isOpened) {
        tryInit();
      } else if (fitAddon) {
        try {
          fitAddon.fit();
        } catch {
          // ignore fit error
        }
      }
    });

    resizeObserver.observe(terminalRef.current);

    const timer = setTimeout(() => {
      if (!isOpened) {
        tryInit();
      } else if (fitAddon && terminalRef.current) {
        const { width, height } = terminalRef.current.getBoundingClientRect();
        if (width > 0 && height > 0) {
          try {
            fitAddon.fit();
          } catch {
            // ignore fit error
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
      terminalEl.removeEventListener("touchstart", handleTouchStart);
      terminalEl.removeEventListener("touchmove", handleTouchMove);
      terminalEl.removeEventListener("touchend", handleTouchEnd);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      xtermRef.current = null;
      fitAddonRef.current = null;
      setActiveTerm(null);
    };
  }, [isOpen, commandRef, fitAddonRef, terminalRef, xtermRef]);

  return (
    <div
      className="flex-1 w-full bg-white flex flex-col min-h-0 p-4 pb-5"
      style={{ overflow: "hidden" }}
    >
      <style>{`
        .xterm-viewport {
          scroll-behavior: auto !important;
          -webkit-overflow-scrolling: touch !important;
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }
        .xterm-viewport::-webkit-scrollbar {
          display: none !important;
        }
        .xterm,
        .xterm-viewport,
        .xterm-screen,
        .xterm-rows {
          touch-action: pan-y !important;
        }
      `}</style>
      <div className="flex-1 w-full min-h-0" style={{ overflow: "hidden" }}>
        <div ref={terminalRef} className="w-full h-full outline-none xterm-wrapper" />
      </div>

      {/* Predefined commands horizontal scrolling bar */}
      <div
        style={{
          display: "flex",
          gap: 6,
          overflowX: "auto",
          padding: "12px 0 8px",
          borderTop: "1px solid #e5e5ea",
          width: "100%",
          flexShrink: 0,
          background: "#ffffff",
        }}
        className="scrollbar-none"
      >
        {shortcutKeys.map(({ label, cmd }) => (
          <button
            key={label}
            onClick={() => handleShortcutClick(cmd)}
            style={{
              padding: "6px 12px",
              background: "rgba(0, 0, 0, 0.05)",
              color: "#333333",
              border: "1px solid rgba(0, 0, 0, 0.08)",
              borderRadius: 8,
              fontSize: 11,
              fontFamily: "Menlo, Monaco, monospace",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
            className="active:bg-black/10"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TerminalInput;
