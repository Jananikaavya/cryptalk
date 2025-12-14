import Gun from "gun";
import "gun/sea";
import "gun/lib/open";

export const gun = Gun({
  peers: [
    "https://gun-europe.herokuapp.com/gun", // stable alternative
    "https://gun-us.herokuapp.com/gun"      // optional
  ]
});
