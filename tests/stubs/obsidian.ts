// A minimal stand-in for the Obsidian API, enough to drive main.ts headlessly in tests.
// It renders nothing: elements are plain objects that record text, children and click
// handlers, and settings record their controls so a test can press buttons by label.

type Fn = (...args: any[]) => any;

export class FakeEl {
  tag: string;
  text = "";
  children: FakeEl[] = [];
  onclick: Fn | null = null;
  onchange: Fn | null = null;
  value = "";
  disabled = false;
  selected = false;
  rows = 0;
  placeholder = "";
  label = "";
  classList = { contains: () => false, add: () => {}, remove: () => {}, toggle: () => {} };
  style: Record<string, string> = {};
  dataset: Record<string, string> = {};
  constructor(tag = "div", text = "") { this.tag = tag; this.text = text; }
  createEl(tag: string, opts?: { text?: string }) { const e = new FakeEl(tag, opts?.text ?? ""); this.children.push(e); return e; }
  /** Like the real one, which hands `cls` straight to classList.add. */
  createSvg(tag: string, opts?: { cls?: string | string[] }) {
    for (const c of [opts?.cls ?? []].flat()) if (/\s/.test(c)) throw new Error(`createSvg: "${c}" is not one class name`);
    return this.createEl(tag);
  }
  createDiv(opts?: { text?: string }) { return this.createEl("div", opts); }
  createSpan(opts?: { text?: string }) { return this.createEl("span", opts); }
  empty() { this.children = []; }
  remove() {}
  addClass() {} removeClass() {} toggleClass() {} hasClass() { return false; }
  setAttr() {} setAttribute() {} setText(t: string) { this.text = t; }
  addEventListener() {} focus() {} select() {}
  querySelectorAll(): FakeEl[] { return []; }
  querySelector(): FakeEl | null { return null; }
  /** Every descendant, depth-first. */
  all(): FakeEl[] { return this.children.flatMap(c => [c, ...c.all()]); }
  button(text: string): FakeEl | undefined { return this.all().find(e => e.tag === "button" && e.text === text); }
  options(): string[] { return this.all().filter(e => e.tag === "option").map(e => e.text); }
}

/** A control (text / dropdown / toggle / button): chainable, records what matters. */
export class FakeControl {
  kind: string;
  buttonText = "";
  optionList: { value: string; label: string }[] = [];
  changeHandler: Fn | null = null;
  clickHandler: Fn | null = null;
  selectEl = new FakeEl("select");
  inputEl = new FakeEl("input");
  buttonEl = new FakeEl("button");
  constructor(kind: string) { this.kind = kind; }
  setValue() { return this; } setPlaceholder() { return this; } setDisabled() { return this; }
  setCta() { return this; } setDestructive() { return this; } setTooltip() { return this; } setIcon() { return this; }
  setLimits() { return this; } setClass() { return this; }
  setButtonText(t: string) { this.buttonText = t; return this; }
  addOption(value: string, label: string) { this.optionList.push({ value, label }); return this; }
  onChange(fn: Fn) { this.changeHandler = fn; return this; }
  onClick(fn: Fn) { this.clickHandler = fn; return this; }
}

export const settings: Setting[] = [];
export class Setting {
  name = "";
  controls: FakeControl[] = [];
  settingEl = new FakeEl();
  controlEl = new FakeEl();
  constructor(_parent: unknown) { settings.push(this); }
  setName(n: string) { this.name = n; return this; }
  setDesc() { return this; } setHeading() { return this; } setClass() { return this; }
  private add(kind: string, cb: (c: any) => unknown) { const c = new FakeControl(kind); this.controls.push(c); cb(c); return this; }
  addText(cb: Fn) { return this.add("text", cb); }
  addTextArea(cb: Fn) { return this.add("textarea", cb); }
  addDropdown(cb: Fn) { return this.add("dropdown", cb); }
  addToggle(cb: Fn) { return this.add("toggle", cb); }
  addButton(cb: Fn) { return this.add("button", cb); }
  addExtraButton(cb: Fn) { return this.add("button", cb); }
  addSlider(cb: Fn) { return this.add("slider", cb); }
}
/** The most recently created button with this label. */
export function settingButton(text: string): FakeControl | undefined {
  for (let i = settings.length - 1; i >= 0; i--) {
    const hit = settings[i].controls.find(c => c.buttonText === text);
    if (hit) return hit;
  }
  return undefined;
}
export function settingNamed(name: string): Setting | undefined {
  for (let i = settings.length - 1; i >= 0; i--) if (settings[i].name === name) return settings[i];
  return undefined;
}

export const opened: Modal[] = [];
export const notices: string[] = [];
export class Notice { constructor(msg: string) { notices.push(msg); } }

export class Modal {
  app: unknown;
  contentEl = new FakeEl();
  modalEl = new FakeEl();
  containerEl = new FakeEl();
  titleEl = new FakeEl();
  isOpen = false;
  constructor(app: unknown) { this.app = app; }
  open() { this.isOpen = true; opened.push(this); this.onOpen(); }
  close() { this.isOpen = false; this.onClose(); }
  onOpen() {} onClose() {}
}

export class Plugin {
  app: unknown;
  commands: { id: string; name: string; callback?: Fn }[] = [];
  ribbons: { title: string; callback: Fn }[] = [];
  saved: unknown[] = [];
  stored: unknown = null;
  constructor(app: unknown) { this.app = app; }
  addCommand(c: { id: string; name: string; callback?: Fn }) { this.commands.push(c); }
  addRibbonIcon(_icon: string, title: string, callback: Fn) { this.ribbons.push({ title, callback }); return new FakeEl(); }
  addSettingTab() {}
  async loadData() { return this.stored; }
  async saveData(d: unknown) { this.saved.push(JSON.parse(JSON.stringify(d))); }
}

export class PluginSettingTab { app: unknown; containerEl = new FakeEl(); constructor(app: unknown, _p: unknown) { this.app = app; } }
export class TFile { path = ""; extension = "md"; }
export class TFolder { children: unknown[] = []; }
export class MarkdownView {}
export class App {
  vault = { getAbstractFileByPath: () => null, getFolderByPath: () => null, create: async () => new TFile(), createFolder: async () => {}, read: async () => "", modify: async () => {}, process: async () => "" };
  workspace = { getActiveViewOfType: () => null, getLeaf: () => ({ openFile: async () => {} }) };
  fileManager = { renameFile: async () => {} };
}
export type DropdownComponent = FakeControl;
export type SettingDefinitionItem = unknown;
export const normalizePath = (p: string) => p;
export const setIcon = () => {};
