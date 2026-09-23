"use client";
import { useEffect, useState } from "react";
export function useScroll() { const [scrollY, setScrollY] = useState(0); useEffect(() => { const update = () => setScrollY(window.scrollY); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []); return scrollY; }
