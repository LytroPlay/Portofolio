"use client";

import { useEffect } from "react";
import { initMotion } from "./motion";

export default function MotionController() {
  useEffect(initMotion, []);
  return null;
}
