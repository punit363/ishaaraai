"use client";

import { useEffect, useRef } from "react";
import { createAvatarPlayer, DEFAULT_AVATAR } from "@/lib/avatar/player";

/** The same native Sara renderer used by the studio, bounded by the board's tile mask. */
export function SaraHeroAvatar() {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!container.current) return;
    const player = createAvatarPlayer(container.current, {
      avatar: DEFAULT_AVATAR,
    });
    player.load([]);
    player.tick(0);
    player.pause();
    return () => player.destroy();
  }, []);
  return (
    <div
      className="board-native-avatar"
      ref={container}
      role="img"
      aria-label="Sara, the studio ISL avatar"
    />
  );
}
