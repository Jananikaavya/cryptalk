import Gun from "gun";
import "gun/sea";
import "gun/lib/open";

// Only connect to your self-hosted peer
export const gun = Gun({
  peers: ["http://localhost:8765/gun"]
});
