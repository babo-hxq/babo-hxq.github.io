import { preview } from "astro";
import { setTimeout as delay } from "node:timers/promises";

const server = await preview({ server: { host: "127.0.0.1" } });
console.log("预览已就绪，3 分钟后自动关闭。");
await delay(3 * 60 * 1000);
await server.stop();
console.log("预览已关闭。");
