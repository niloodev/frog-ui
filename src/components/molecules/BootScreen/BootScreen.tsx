"use client";

import { Button, Kbd } from "@/components/atoms";
import { BootLog } from "@/components/molecules/BootLog";
import { cx, mergeProps } from "@/tools";

import { useBootScreen } from "./BootScreen.hook";
import type { BootScreenProps } from "./BootScreen.types";

/**
 * Opening screen: the name, start up messages and a button to come in.
 * Escape or the skip button shows every line at once. With `fullscreen`, the start button takes the focus.
 */
export function BootScreen({
  title,
  lines,
  onEnter,
  fullscreen = false,
  prompt = ">",
  interval,
  delay,
  label = "Starting up",
  enterLabel = "Start",
  skipLabel = "Skip",
  className,
  ref,
  ...props
}: BootScreenProps) {
  const {
    screenRef,
    enterRef,
    isReady,
    isSkipped,
    isLeaving,
    onDone,
    skip,
    enter,
    onAnimationEnd,
    onKeyDown,
  } = useBootScreen({
    ref,
    isEmpty: lines.length === 0,
    fullscreen,
    onEnter,
  });

  return (
    <section
      ref={screenRef}
      aria-label={label}
      aria-busy={!isReady || undefined}
      data-ready={isReady || undefined}
      data-fullscreen={fullscreen || undefined}
      data-skipped={isSkipped || undefined}
      data-leaving={isLeaving || undefined}
      className={cx(
        "frog-boot-screen",
        fullscreen && "frog-boot-screen--fullscreen",
        className,
      )}
      {...mergeProps(props, { onKeyDown, onAnimationEnd })}
    >
      <div className="frog-boot-screen__panel">
        <div className="frog-boot-screen__title">{title}</div>
        {lines.length > 0 && (
          <BootLog
            lines={lines}
            prompt={prompt}
            interval={isSkipped ? 0 : interval}
            delay={isSkipped ? 0 : delay}
            onDone={onDone}
          />
        )}
        <div className="frog-boot-screen__enter">
          {isReady ? (
            <Button
              key="enter"
              ref={enterRef}
              size="lg"
              lettering="pixel"
              onClick={enter}
            >
              {enterLabel}
            </Button>
          ) : (
            <Button key="skip" size="lg" variant="ghost" onClick={skip}>
              {skipLabel}
            </Button>
          )}
          <span className="frog-boot-screen__hint" aria-hidden="true">
            <Kbd>{isReady ? "Enter" : "Esc"}</Kbd>
          </span>
        </div>
      </div>
    </section>
  );
}
