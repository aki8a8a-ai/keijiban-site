// プリセットアイコン30種（自作SVG）。クラス a=オレンジ線、f=オレンジ塗り
const ICONS = {
  // ---- 機械・ロボ ----
  robot:   ['ロボ', '<rect x="14" y="20" width="36" height="30" rx="4"/><path d="M32 20V11"/><circle class="a" cx="32" cy="8" r="2"/><circle class="a" cx="24" cy="33" r="4"/><circle class="a" cx="40" cy="33" r="4"/><path d="M24 43h16"/>'],
  visor:   ['バイザー', '<rect x="12" y="16" width="40" height="34" rx="12"/><rect x="18" y="26" width="28" height="10" rx="5"/><path class="a" d="M24 31h16"/><path d="M26 43h12"/>'],
  android: ['アンドロイド', '<path d="M18 34a14 14 0 0 1 28 0z"/><path d="M24 14l4 6M40 14l-4 6"/><circle class="a" cx="26" cy="28" r="2"/><circle class="a" cx="38" cy="28" r="2"/><rect x="18" y="38" width="28" height="12" rx="3"/>'],
  droid:   ['ドロイド', '<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="7"/><circle class="f" cx="32" cy="32" r="2"/><path d="M32 14V8M22 50l-4 8M42 50l4 8"/>'],
  gear:    ['歯車', '<circle cx="32" cy="32" r="18" stroke-width="7" stroke-dasharray="3.14 3.14"/><circle cx="32" cy="32" r="12"/><circle class="a" cx="32" cy="32" r="5"/>'],
  chip:    ['チップ', '<rect x="18" y="18" width="28" height="28"/><rect class="a" x="26" y="26" width="12" height="12"/><path d="M24 18v-8M32 18v-8M40 18v-8M24 46v8M32 46v8M40 46v8M18 24h-8M18 32h-8M18 40h-8M46 24h8M46 32h8M46 40h8"/>'],
  drone:   ['ドローン', '<rect x="26" y="28" width="12" height="8" rx="3"/><path d="M26 30L14 22M38 30L50 22M26 34L14 42M38 34L50 42"/><ellipse cx="12" cy="20" rx="8" ry="2"/><ellipse cx="52" cy="20" rx="8" ry="2"/><ellipse cx="12" cy="44" rx="8" ry="2"/><ellipse cx="52" cy="44" rx="8" ry="2"/><circle class="f" cx="32" cy="32" r="1.5"/>'],
  camera:  ['カメラ', '<rect x="10" y="20" width="44" height="28" rx="4"/><circle cx="32" cy="34" r="9"/><circle class="a" cx="32" cy="34" r="3"/><path d="M22 20l3-6h14l3 6"/>'],
  radar:   ['レーダー', '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="12"/><path d="M10 32h44M32 10v44"/><path class="a" d="M32 32L47 17"/><circle class="f" cx="42" cy="38" r="2"/>'],
  rocket:  ['ロケット', '<path d="M32 8c8 8 10 20 8 32H24c-2-12 0-24 8-32z"/><circle class="a" cx="32" cy="24" r="4"/><path d="M24 40l-8 8V36l8-6M40 40l8 8V36l-8-6"/><path class="a" d="M28 48l4 8 4-8"/>'],
  // ---- 動物 ----
  cat:     ['ネコ', '<path d="M14 14l8 10h20l8-10v28a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z"/><circle cx="25" cy="34" r="2"/><circle cx="39" cy="34" r="2"/><path class="a" d="M30 40h4l-2 3z"/><path d="M6 38h10M6 44h10M48 38h10M48 44h10"/>'],
  dog:     ['イヌ', '<path d="M20 16c-8 0-10 14-8 24M44 16c8 0 10 14 8 24"/><rect x="20" y="14" width="24" height="34" rx="10"/><circle cx="27" cy="28" r="2"/><circle cx="37" cy="28" r="2"/><ellipse class="a" cx="32" cy="37" rx="4" ry="3"/><path d="M32 40v4M27 45q5 4 10 0"/>'],
  rabbit:  ['ウサギ', '<ellipse cx="24" cy="14" rx="5" ry="11"/><ellipse cx="40" cy="14" rx="5" ry="11"/><circle cx="32" cy="40" r="15"/><circle cx="26" cy="38" r="2"/><circle cx="38" cy="38" r="2"/><path class="a" d="M30 44h4l-2 3z"/>'],
  fox:     ['キツネ', '<path d="M10 10l14 10h16l14-10-4 24-18 20-18-20z"/><path d="M22 30l6 2M42 30l-6 2"/><circle class="f" cx="32" cy="50" r="2.5"/>'],
  bear:    ['クマ', '<circle cx="18" cy="18" r="6"/><circle cx="46" cy="18" r="6"/><circle cx="32" cy="34" r="18"/><ellipse cx="32" cy="41" rx="7" ry="5"/><circle cx="25" cy="30" r="2"/><circle cx="39" cy="30" r="2"/><circle class="f" cx="32" cy="39" r="2"/>'],
  owl:     ['フクロウ', '<path d="M14 14l8 6h20l8-6v30a14 14 0 0 1-14 14H28a14 14 0 0 1-14-14z"/><circle cx="24" cy="30" r="7"/><circle cx="40" cy="30" r="7"/><circle class="f" cx="24" cy="30" r="2.5"/><circle class="f" cx="40" cy="30" r="2.5"/><path class="a" d="M29 38l3 6 3-6z"/>'],
  fish:    ['サカナ', '<path d="M8 32c10-14 28-14 36 0-8 14-26 14-36 0z"/><path d="M44 32l12-10v20z"/><circle class="f" cx="18" cy="30" r="2"/><path d="M27 24q4 8 0 16"/>'],
  frog:    ['カエル', '<circle cx="20" cy="20" r="8"/><circle cx="44" cy="20" r="8"/><circle class="f" cx="20" cy="20" r="2.5"/><circle class="f" cx="44" cy="20" r="2.5"/><path d="M10 28q22-6 44 0v10q-22 18-44 0z"/><path d="M18 40q14 10 28 0"/>'],
  penguin: ['ペンギン', '<ellipse cx="32" cy="34" rx="16" ry="22"/><ellipse cx="32" cy="40" rx="9" ry="14"/><circle cx="27" cy="24" r="2"/><circle cx="37" cy="24" r="2"/><path class="a" d="M29 29h6l-3 4z"/><path d="M24 58h6M34 58h6"/>'],
  mouse:   ['ネズミ', '<circle cx="18" cy="18" r="8"/><circle cx="46" cy="18" r="8"/><path d="M32 14c14 0 20 12 14 26-3 7-8 12-14 12s-11-5-14-12c-6-14 0-26 14-26z"/><circle cx="26" cy="32" r="2"/><circle cx="38" cy="32" r="2"/><circle class="f" cx="32" cy="46" r="2.5"/><path d="M6 40h12M46 40h12"/>'],
  // ---- 顔 ----
  smile:   ['スマイル', '<circle cx="32" cy="32" r="22"/><circle cx="24" cy="27" r="2.5"/><circle cx="40" cy="27" r="2.5"/><path class="a" d="M22 38q10 10 20 0"/>'],
  wink:    ['ウインク', '<circle cx="32" cy="32" r="22"/><path d="M20 27h8"/><circle cx="40" cy="27" r="2.5"/><path class="a" d="M22 38q10 10 20 0"/>'],
  cool:    ['サングラス', '<circle cx="32" cy="32" r="22"/><rect class="a" x="17" y="25" width="13" height="9" rx="3"/><rect class="a" x="34" y="25" width="13" height="9" rx="3"/><path d="M30 28h4"/><path d="M25 43q7 4 14 0"/>'],
  angry:   ['怒り', '<circle cx="32" cy="32" r="22"/><path class="a" d="M18 22l10 5M46 22l-10 5"/><circle cx="24" cy="32" r="2"/><circle cx="40" cy="32" r="2"/><path d="M24 45q8-6 16 0"/>'],
  sad:     ['悲しみ', '<circle cx="32" cy="32" r="22"/><path d="M18 27l9-4M46 27l-9-4"/><circle cx="24" cy="31" r="2"/><circle cx="40" cy="31" r="2"/><path d="M24 45q8-6 16 0"/><path class="a" d="M24 36v6"/>'],
  surprised:['驚き', '<circle cx="32" cy="32" r="22"/><circle cx="24" cy="26" r="3"/><circle cx="40" cy="26" r="3"/><ellipse class="a" cx="32" cy="42" rx="5" ry="7"/>'],
  sleepy:  ['ねむい', '<circle cx="32" cy="32" r="22"/><path d="M18 30q6 4 12 0M34 30q6 4 12 0"/><path d="M28 43h8"/><path class="a" d="M46 8h8l-8 8h8"/>'],
  skull:   ['ドクロ', '<path d="M14 30a18 18 0 0 1 36 0v8l-6 3v9H20v-9l-6-3z"/><circle class="a" cx="25" cy="32" r="4"/><circle class="a" cx="39" cy="32" r="4"/><path d="M32 38l-2 5h4z"/><path d="M26 50v-5M32 50v-5M38 50v-5"/>'],
  ghost:   ['ゴースト', '<path d="M14 56V28a18 18 0 0 1 36 0v28l-6-6-6 6-6-6-6 6-6-6z"/><circle cx="26" cy="30" r="3"/><circle cx="38" cy="30" r="3"/><ellipse class="a" cx="32" cy="42" rx="3" ry="4"/>'],
  alien:   ['宇宙人', '<path d="M32 8c16 0 24 14 18 26-4 8-10 18-18 18S18 42 14 34C8 22 16 8 32 8z"/><path class="a" d="M18 28q8 2 10 10q-10 0-10-10zM46 28q-8 2-10 10q10 0 10-10z"/>'],
};

// プリセット値は "preset:<id>"
function iconSVG(id) {
  const ic = ICONS[id];
  return ic ? `<svg class="ico" viewBox="0 0 64 64" role="img" aria-label="${ic[0]}">${ic[1]}</svg>` : '';
}
