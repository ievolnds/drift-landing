import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";
const output = new URL("../out/", import.meta.url);
for (const [dir,lang,other,region] of [["","en","zh-tw/","us"],["zh-tw/","zh-Hant-TW","","tw"]]) {
  test(lang, async () => {
    const page = await readFile(new URL(dir+"index.html",output),"utf8");
    assert(page.includes('<html lang="'+lang+'"'));
    assert(page.includes("<title>drift</title>"));
    assert(page.includes('href="/drift-landing/'+other+'"'));
    assert(page.includes("https://apps.apple.com/"+region+"/app/drift/id6788133398"));
    assert(page.includes("com.howard.drift") && page.includes("gl="+region.toUpperCase()));
    assert(page.includes("/privacy.html") && page.includes("/support.html") && page.includes("mailto:"));
    assert(page.includes("sea.webp") && page.includes("1807919130381082"));
    assert.doesNotMatch(page,/\/ads\/|\/scenes\/|app-screens|交友|[Dd]ating|[Mm]eet people|\/og.png/);
    const badges = [...page.matchAll(/src="\/drift-landing\/(store-badges\/[^"]+)"/g)];
    assert.equal(badges.length,2);
    for(const [,file] of badges) await access(new URL(file,output));
  });
}
test("僅保留目前使用的素材", async()=>{
  for (const name of ["ads","scenes","app-screens","og.png"]) await assert.rejects(access(new URL(name,output)),{code:"ENOENT"});
  await access(new URL("sea.webp",output));
});
