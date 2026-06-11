// src/app/api/chaos/block-loop/route.js
import { NextResponse } from "next/server";

export async function POST() {
  console.log("Hey, what's going on");
  console.log("Something doesn't seem right");
  console.log("I don't feel too good");

  // This completely freezes the single-threaded Node.js process
  while (true) {
    // Infinite loop with no async breaks
  }

  return NextResponse.json({ message: "This will never be reached" });
}
