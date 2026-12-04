"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { walk } from "@/config/space";
import { addLook } from "../input";

export function PointerLook({ enabled }: { enabled: boolean }) {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    if (!enabled) return;
    let lockable = "requestPointerLock" in canvas;
    let drag: { x: number; y: number } | null = null;
    const onError = () => {
      lockable = false;
    };
    const locked = () => document.pointerLockElement === canvas;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && lockable && !locked()) {
        const request = canvas.requestPointerLock();
        if (request instanceof Promise) request.catch(onError);
      }
      drag = { x: event.clientX, y: event.clientY };
    };
    const onMove = (event: PointerEvent) => {
      if (locked()) addLook(event.movementX, event.movementY, walk.sensitivity);
      else if (drag && (!lockable || event.pointerType !== "mouse")) addLook(event.clientX - drag.x, event.clientY - drag.y, walk.dragSensitivity);
      if (drag) drag = { x: event.clientX, y: event.clientY };
    };
    const onUp = () => {
      drag = null;
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    document.addEventListener("pointerlockerror", onError);
    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("pointerlockerror", onError);
      if (locked()) document.exitPointerLock();
    };
  }, [enabled, canvas]);

  return null;
}
