import { join } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { lstat, mkdir, readFile, readdir, rename, rm, unlink, writeFile } from "node:fs/promises";
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
function getEnumValues$1(entries) {
	const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues$1(array, separator = "|") {
	return array.map((val) => stringifyPrimitive$1(val)).join(separator);
}
function jsonStringifyReplacer$1(_, value) {
	if (typeof value === "bigint") return value.toString();
	return value;
}
var Cached = class {
	constructor(getter) {
		this._getter = getter;
		this._value = void 0;
	}
	get value() {
		const getter = this._getter;
		if (getter !== void 0) {
			this._value = getter();
			this._getter = void 0;
		}
		return this._value;
	}
};
function cached$1(getter) {
	return new Cached(getter);
}
function nullish$1(input) {
	return input === null || input === void 0;
}
function cleanRegex$1(source) {
	const start = source.startsWith("^") ? 1 : 0;
	const end = source.endsWith("$") ? source.length - 1 : source.length;
	return source.slice(start, end);
}
function floatSafeRemainder$1(val, step) {
	const ratio = val / step;
	const roundedRatio = Math.round(ratio);
	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
	return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__*/ Symbol("evaluating");
function defineLazy(object, key, getter) {
	let value = void 0;
	Object.defineProperty(object, key, {
		get() {
			if (value === EVALUATING) return;
			if (value === void 0) {
				value = EVALUATING;
				value = getter();
			}
			return value;
		},
		set(v) {
			Object.defineProperty(object, key, { value: v });
		},
		configurable: true
	});
}
function assignProp$1(target, prop, value) {
	Object.defineProperty(target, prop, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
/**
* Whichever object a def's `shape` currently answers from: the one the caller passed until the first read, the frozen copy after it.
*
* Its keys and descriptors read without invoking anything, which is what lets a discriminated union check its discriminator, and the cycle walk read a shape, without resolving a getter that references the schema being constructed. A def that answers `shape` from an accessor of its own has none.
*/
function rawShape(def) {
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
	return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
	Object.defineProperty(target, key, {
		get() {
			const value = getter();
			assignProp$1(this, key, value);
			return value;
		},
		enumerable: true,
		configurable: true
	});
}
function putProp(target, key, value) {
	if (key in target) assignProp$1(target, key, value);
	else target[key] = value;
}
/**
* Copies `keys` of `source`'s shape onto `target`, each value passed through `wrap`.
*
* A key the source has resolved is copied through now, so the derived shape states it outright and nothing has to resolve it to learn what it holds. A key the source still defers stays deferred, and reads back through the source's own `shape`, so it resolves once and both shapes get that one schema.
*/
function mirrorShape(target, source, keys, wrap) {
	const raw = sourceShape(source);
	for (const key of keys) {
		const desc = Object.getOwnPropertyDescriptor(raw, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => {
			const value = source._zod.def.shape[key];
			return wrap ? wrap(value, key) : value;
		});
		else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
	}
}
function mirrorProps(target, source) {
	for (const key of Reflect.ownKeys(source)) {
		const desc = Object.getOwnPropertyDescriptor(source, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => source[key]);
		else putProp(target, key, desc.value);
	}
}
function mergeDefs$1(...defs) {
	const mergedDescriptors = {};
	for (const def of defs) {
		const descriptors = Object.getOwnPropertyDescriptors(def);
		Object.assign(mergedDescriptors, descriptors);
	}
	return Object.defineProperties({}, mergedDescriptors);
}
function esc$1(str) {
	return JSON.stringify(str);
}
function slugify$1(input) {
	return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace$1 = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject$1(data) {
	return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval$1 = /* @__PURE__*/ cached$1(() => {
	if (globalConfig$1.jitless) return false;
	if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
	try {
		new Function("");
		return true;
	} catch (_) {
		return false;
	}
});
function isPlainObject$1(o) {
	if (isObject$1(o) === false) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return true;
	const prot = ctor.prototype;
	if (isObject$1(prot) === false) return false;
	if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
	return true;
}
function shallowClone$1(o) {
	if (isPlainObject$1(o)) return { ...o };
	if (Array.isArray(o)) return [...o];
	if (o instanceof Map) return new Map(o);
	if (o instanceof Set) return new Set(o);
	return o;
}
var propertyKeyTypes$1 = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function escapeRegex$1(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone$1(inst, def, params) {
	const cl = new inst._zod.constr(def ?? inst._zod.def);
	if (!def || params?.parent) cl._zod.parent = inst;
	return cl;
}
function normalizeParams$1(_params) {
	const params = _params;
	if (!params) return {};
	if (typeof params === "string") return { error: () => params };
	if (params?.message !== void 0) {
		if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		params.error = params.message;
	}
	delete params.message;
	if (typeof params.error === "string") return {
		...params,
		error: () => params.error
	};
	return params;
}
function stringifyPrimitive$1(value) {
	if (typeof value === "bigint") return value.toString() + "n";
	if (typeof value === "string") return `"${value}"`;
	return `${value}`;
}
function optionalKeys$1(shape) {
	return Object.keys(shape).filter((k) => {
		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
	});
}
var NUMBER_FORMAT_RANGES$1 = /*@__PURE__*/ (() => ({
	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function pick$1(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	const newShape = {};
	mirrorShape(newShape, schema, maskedKeys(schema, mask));
	return clone$1(schema, mergeDefs$1(currDef, {
		shape: newShape,
		checks: []
	}));
}
function maskedKeys(schema, mask) {
	const raw = sourceShape(schema);
	const keys = [];
	for (const key of Reflect.ownKeys(mask)) {
		if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) throw new Error(`Unrecognized key: "${String(key)}"`);
		if (mask[key]) keys.push(key);
	}
	return keys;
}
function omit$1(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	const omitted = new Set(maskedKeys(schema, mask));
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
	return clone$1(schema, mergeDefs$1(currDef, {
		shape: newShape,
		checks: []
	}));
}
function extend$1(schema, shape) {
	if (!isPlainObject$1(shape)) throw new Error("Invalid input to extend: expected a plain object");
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) {
		const existingShape = sourceShape(schema);
		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return clone$1(schema, mergeDefs$1(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
	mirrorProps(newShape, shape);
	return newShape;
}
function safeExtend$1(schema, shape) {
	if (!isPlainObject$1(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return clone$1(schema, mergeDefs$1(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge$1(a, b) {
	if (!b?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	const newShape = {};
	mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
	mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
	return clone$1(a, mergeDefs$1(a._zod.def, {
		shape: newShape,
		get catchall() {
			return b._zod.def.catchall;
		},
		checks: b._zod.def.checks ?? []
	}));
}
function partial$1(Class, schema, mask, name = "partial") {
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({
		type: "optional",
		innerType: value
	})));
	return clone$1(schema, mergeDefs$1(schema._zod.def, {
		shape: newShape,
		checks: []
	}));
}
function required$1(Class, schema, mask) {
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({
		type: "nonoptional",
		innerType: value
	}));
	return clone$1(schema, mergeDefs$1(schema._zod.def, { shape: newShape }));
}
function aborted$1(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
	return false;
}
function explicitlyAborted$1(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
	return false;
}
function prefixIssues$1(path, issues) {
	return issues.map((iss) => {
		var _a;
		(_a = iss).path ?? (_a.path = []);
		iss.path.unshift(path);
		return iss;
	});
}
function unwrapMessage$1(message) {
	return typeof message === "string" ? message : message?.message;
}
/** The leading size checks of `defChecks` that set an upper bound, each paired with it. */
function sizeCaps(defChecks) {
	const caps = [];
	for (const ch of defChecks ?? []) {
		const d = ch._zod.def;
		if (!/_(length|size)$|_equals$/.test(d.check)) break;
		const max = d.maximum ?? d.length ?? d.size;
		if (max >= 0) caps.push([max, ch]);
	}
	return caps;
}
function attachSchema$1(issues, start, inst) {
	var _a;
	for (let i = start; i < issues.length; i++) (_a = issues[i]).schema ?? (_a.schema = inst);
}
function finalizeIssue$1(iss, ctx, config) {
	var _a;
	const traits = iss.inst?._zod?.traits;
	if (traits?.has("$ZodType")) {
		if (traits.has("$ZodCheck")) (_a = iss).schema ?? (_a.schema = iss.inst);
		else iss.schema = iss.inst;
	}
	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
	const message = iss.message ? iss.message : unwrapMessage$1(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage$1(schemaError?.(iss)) ?? unwrapMessage$1(ctx?.error?.(iss)) ?? unwrapMessage$1(config.customError?.(iss)) ?? unwrapMessage$1(config.localeError?.(iss)) ?? "Invalid input";
	const full = {};
	for (const k of Object.keys(iss)) {
		if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__") continue;
		full[k] = iss[k];
	}
	full.path ?? (full.path = []);
	full.message = message;
	if (ctx?.reportInput) full.input = iss.input;
	return full;
}
var highSurrogate$1 = /[\uD800-\uDBFF]/;
function codePointLength$1(str) {
	const units = str.length;
	if (!highSurrogate$1.test(str)) return units;
	let count = units;
	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
		count--;
		i++;
	}
	return count;
}
function getLengthableOrigin$1(input) {
	if (Array.isArray(input)) return "array";
	if (typeof input === "string") return "string";
	return "unknown";
}
function parsedType$1(data) {
	const t = typeof data;
	switch (t) {
		case "number": return Number.isNaN(data) ? "nan" : "number";
		case "object": {
			if (data === null) return "null";
			if (Array.isArray(data)) return "array";
			const obj = data;
			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) return obj.constructor.name;
		}
	}
	return t;
}
function issue$1(...args) {
	const [iss, input, inst] = args;
	if (typeof iss === "string") return {
		message: iss,
		code: "custom",
		input,
		inst
	};
	return { ...iss };
}
/**
* Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
*
* Call this from a `proto` initializer, which runs once per prototype — never per instance.
*/
function members$1(proto, table) {
	for (const key in table) {
		const desc = Object.getOwnPropertyDescriptor(table, key);
		if (desc.get) Object.defineProperty(proto, key, {
			...desc,
			enumerable: false
		});
		else defineBound$1(proto, key, desc.value);
	}
}
/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own$1(inst, key, value, enumerable = true) {
	Object.defineProperty(inst, key, {
		configurable: true,
		writable: true,
		enumerable,
		value
	});
	return value;
}
/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide$1(inst, key, value) {
	return own$1(inst, key, value, false);
}
/** Adds members a table derives from the instance: each builds on first read and shadows as own data, and assignment shadows the same way, as when these were own properties. */
function derived(computes, table) {
	for (const key in computes) {
		const compute = computes[key];
		Object.defineProperty(table, key, {
			configurable: true,
			enumerable: true,
			get() {
				return own$1(this, key, compute(this));
			},
			set(value) {
				own$1(this, key, value);
			}
		});
	}
	return table;
}
function defineBound$1(proto, key, fn) {
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			return this == null ? fn : own$1(this, key, fn.bind(this));
		},
		set(value) {
			own$1(this, key, value);
		}
	});
}
/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim$1(inst, sentinel) {
	const proto = Object.getPrototypeOf(inst);
	return sentinel in proto ? void 0 : proto;
}
var installing$1;
var broke$1 = false;
var breaker$1 = {
	configurable: true,
	get() {
		broke$1 = true;
	}
};
/**
* Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
* constructor, computed from the internals object itself and cached there on
* first read. One accessor per constructor rather than one per instance.
*/
function defineLazyInternal$1(inst, key, compute) {
	const proto = Object.getPrototypeOf(inst._zod);
	if (key in proto && installing$1 !== inst._zod) {
		installing$1 = void 0;
		return;
	}
	installing$1 = inst._zod;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			Object.defineProperty(this, key, breaker$1);
			const outer = broke$1;
			broke$1 = false;
			try {
				const value = compute(this);
				if (broke$1) delete this[key];
				else Object.defineProperty(this, key, {
					configurable: true,
					writable: true,
					value
				});
				broke$1 = broke$1 || outer;
				return value;
			} catch (err) {
				delete this[key];
				broke$1 = broke$1 || outer;
				throw err;
			}
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				value
			});
		}
	});
}
/**
* Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
* data property. One accessor per constructor rather than one per instance, because an own accessor
* puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
*/
function installLazyProp$1(inst, key, make, enumerable) {
	const proto = claim$1(inst, key);
	if (!proto) return;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			const desc = {
				configurable: true,
				writable: true,
				enumerable,
				value: void 0
			};
			Object.defineProperty(this, key, desc);
			desc.value = make(this);
			Object.defineProperty(this, key, desc);
			return desc.value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				enumerable,
				value
			});
		}
	});
}
/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
var CONSTANT_CATCH$1 = "~constantCatch";
/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch$1(value) {
	const fn = () => value;
	fn[CONSTANT_CATCH$1] = true;
	return fn;
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a$3;
var _zodDesc$2 = {
	value: void 0,
	enumerable: false
};
var _E$1 = "captureStackTrace" in Error ? Error : null;
function newError$1(Definition) {
	const E = _E$1;
	if (E) {
		const saved = E.stackTraceLimit;
		if (typeof saved === "number") {
			try {
				E.stackTraceLimit = 0;
			} catch {
				_E$1 = null;
				return new Definition();
			}
			try {
				return new Definition();
			} finally {
				E.stackTraceLimit = saved;
			}
		}
	}
	return new Definition();
}
function $constructor$1(name, initializer, proto, params) {
	const zodProto = {};
	function Internals(def) {
		this.def = def;
		this.constr = _;
		this.traits = /* @__PURE__ */ new Set();
	}
	Internals.prototype = zodProto;
	const protoMembers = proto;
	const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
	function init(inst, def) {
		if (!inst._zod) {
			_zodDesc$2.value = new Internals(def);
			try {
				Object.defineProperty(inst, "_zod", _zodDesc$2);
			} finally {
				_zodDesc$2.value = void 0;
			}
		} else if (inst._zod.traits.has(name)) return;
		inst._zod.traits.add(name);
		initializer(inst, def);
		if (initialized) {
			const own = Object.getPrototypeOf(inst);
			const ctorProto = inst._zod.constr.prototype;
			let up = own;
			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
			const target = up ?? own;
			if (!initialized.has(target)) {
				initialized.add(target);
				members$1(target, protoMembers);
			}
		}
		const proto = _.prototype;
		for (const k in proto) {
			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
			if (!(k in inst)) inst[k] = proto[k].bind(inst);
		}
	}
	const Parent = params?.Parent ?? Object;
	class Definition extends Parent {}
	Object.defineProperty(Definition, "name", { value: name });
	function _(def) {
		const inst = params?.Parent ? newError$1(Definition) : this;
		init(inst, def);
		const deferred = inst._zod.deferred;
		if (deferred) {
			for (const fn of deferred) fn();
			inst._zod.deferred = void 0;
		}
		const pp = globalThis.__zod_globalConfig?.postProcessor;
		if (pp) pp(inst);
		return inst;
	}
	Object.defineProperty(_, "init", { value: init });
	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
		if (params?.Parent && inst instanceof params.Parent) return true;
		return inst?._zod?.traits?.has(name);
	} });
	Object.defineProperty(_, "name", { value: name });
	return _;
}
var $ZodAsyncError$1 = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
var $ZodEncodeError$1 = class extends Error {
	constructor(name) {
		super(`Encountered unidirectional transform during encode: ${name}`);
		this.name = "ZodEncodeError";
	}
};
(_a$3 = globalThis).__zod_globalConfig ?? (_a$3.__zod_globalConfig = {});
var globalConfig$1 = globalThis.__zod_globalConfig;
function config$1(newConfig) {
	if (newConfig) Object.assign(globalConfig$1, newConfig);
	return globalConfig$1;
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage$1() {
	const internals = this._zod;
	internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer$1, 2));
	return internals.message;
}
function _setMessage$1(value) {
	this._zod.message = value;
}
var _messageDesc$1 = {
	get: _getMessage$1,
	set: _setMessage$1,
	enumerable: true,
	configurable: true
};
var _issuesDesc$1 = {
	value: void 0,
	enumerable: false
};
var _installedToString$1 = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer$3 = (inst, def) => {
	inst.name = "$ZodError";
	_issuesDesc$1.value = def;
	Object.defineProperty(inst, "issues", _issuesDesc$1);
	_issuesDesc$1.value = void 0;
	Object.defineProperty(inst, "message", _messageDesc$1);
	const proto = Object.getPrototypeOf(inst);
	if (!_installedToString$1.has(proto)) {
		_installedToString$1.add(proto);
		Object.defineProperty(proto, "toString", {
			configurable: true,
			enumerable: false,
			get() {
				const value = () => this.message;
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
				return value;
			},
			set(value) {
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
			}
		});
	}
};
var $ZodError$1 = $constructor$1("$ZodError", initializer$3);
$constructor$1("$ZodError", initializer$3, void 0, { Parent: Error });
/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
* ("toString", "constructor") would otherwise read through to the prototype, and assigning
* "__proto__" would hit the setter instead of creating a key. */
function node$1(obj, key, make) {
	if (!Object.prototype.hasOwnProperty.call(obj, key)) {
		if (key === "__proto__") Object.defineProperty(obj, key, {
			value: make(),
			writable: true,
			enumerable: true,
			configurable: true
		});
		else obj[key] = make();
	}
	return obj[key];
}
function flattenError$1(error, mapper = (issue) => issue.message) {
	const fieldErrors = {};
	const formErrors = [];
	for (const sub of error.issues) if (sub.path.length > 0) node$1(fieldErrors, sub.path[0], () => []).push(mapper(sub));
	else formErrors.push(mapper(sub));
	return {
		formErrors,
		fieldErrors
	};
}
function formatError$1(error, mapper = (issue) => issue.message) {
	const fieldErrors = { _errors: [] };
	const processError = (error, path = []) => {
		for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
		else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else {
			const fullpath = [...path, ...issue.path];
			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
			else {
				let curr = fieldErrors;
				let i = 0;
				while (i < fullpath.length) {
					const el = fullpath[i];
					const terminal = i === fullpath.length - 1;
					if (el === "_errors") {
						if (terminal) curr._errors.push(mapper(issue));
						i++;
						continue;
					}
					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {
						value: { _errors: [] },
						enumerable: true,
						writable: true,
						configurable: true
					});
					const node = curr[el];
					if (terminal) node._errors.push(mapper(issue));
					curr = node;
					i++;
				}
			}
		}
	};
	processError(error);
	return fieldErrors;
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams$1(callee, params) {
	return {
		callee: params?.callee ?? callee,
		Err: params?.Err
	};
}
var _parse$1 = (_Err) => {
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError$1();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())));
			captureStackTrace$1(e, _params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
var _parseAsync$1 = (_Err) => {
	const fn = async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())));
			captureStackTrace$1(e, params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
var _safeParse$1 = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: false
	} : { async: false };
	const result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError$1();
	return result.issues.length ? failure$1(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
function failure$1(Err, issues, ctx) {
	let error;
	return {
		success: false,
		get error() {
			if (!error) {
				error = new Err(issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())));
				issues = void 0;
				ctx = void 0;
			}
			return error;
		},
		set error(e) {
			error = e;
			issues = void 0;
			ctx = void 0;
		}
	};
}
var _safeParseAsync$1 = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true
	} : { async: true };
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length ? failure$1(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = ((schema, value, _ctx) => {
	const validator = schema._zod.bag.validator;
	if (validator !== void 0) {
		if (validator(value) !== COMPILE_INVALID) return true;
		if (validator.definite === true && _ctx === void 0) return false;
	}
	return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
	const ctx = _ctx ? {
		..._ctx,
		async: false,
		abortEarly: true
	} : {
		async: false,
		abortEarly: true
	};
	const fallbackRun = schema._zod.bag.fallbackRun;
	let result;
	if (fallbackRun) {
		ctx[COMPILE_FALLBACK] = true;
		result = fallbackRun({
			value,
			issues: []
		}, ctx);
	} else result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError$1();
	return result.issues.length === 0;
}
var validateAsync$1 = async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true,
		abortEarly: true
	} : {
		async: true,
		abortEarly: true
	};
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length === 0;
};
var _encode$1 = (_Err) => {
	const parse = _parse$1(_Err);
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return parse(schema, value, ctx, finalizeParams$1(fn, _params));
	};
	return fn;
};
var _decode$1 = (_Err) => {
	const parse = _parse$1(_Err);
	const fn = (schema, value, _ctx, _params) => {
		return parse(schema, value, _ctx, finalizeParams$1(fn, _params));
	};
	return fn;
};
var _encodeAsync$1 = (_Err) => {
	const parseAsync = _parseAsync$1(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return await parseAsync(schema, value, ctx, finalizeParams$1(fn, _params));
	};
	return fn;
};
var _decodeAsync$1 = (_Err) => {
	const parseAsync = _parseAsync$1(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		return await parseAsync(schema, value, _ctx, finalizeParams$1(fn, _params));
	};
	return fn;
};
var _safeEncode$1 = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParse$1(_Err)(schema, value, ctx);
};
var _safeDecode$1 = (_Err) => (schema, value, _ctx) => {
	return _safeParse$1(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync$1 = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParseAsync$1(_Err)(schema, value, ctx);
};
var _safeDecodeAsync$1 = (_Err) => async (schema, value, _ctx) => {
	return _safeParseAsync$1(_Err)(schema, value, _ctx);
};
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/regexes.js
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var cuid$1 = /^[cC][0-9a-z]{6,}$/;
var cuid2$1 = /^[0-9a-z]+$/;
var ulid$1 = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid$1 = /^[0-9a-vA-V]{20}$/;
var ksuid$1 = /^[A-Za-z0-9]{27}$/;
var nanoid$1 = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength$1(length) {
	return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
var duration$1 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
var guid$1 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
/** Returns a regex for validating an RFC 9562/4122 UUID.
*
* @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
var uuid$1 = (version) => {
	if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
	return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
/** Practical email validation */
var email$1 = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji$3 = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji$1() {
	return new RegExp(_emoji$3, "u");
}
var ipv4$1 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6$1 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4$1 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6$1 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64$1 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url$1 = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol$1 = /^https?$/;
var e164$1 = /^\+[1-9]\d{6,14}$/;
var dateSource$1 = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
/** Anchors a pattern source. The interpolation lives here rather than at the call site because
* esbuild will not drop a `@__PURE__` call whose own argument interpolates a variable, but it
* will drop `anchor(dateSource)`. Keeping it inline pinned `date` into every bundle. */
function anchor$1(source) {
	return new RegExp(`^${source}$`);
}
var date$1 = /*@__PURE__*/ anchor$1(dateSource$1);
function timeSource$1(args) {
	const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
	return typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time$1(args) {
	return new RegExp(`^${timeSource$1(args)}$`);
}
function datetime$1(args) {
	const opts = ["Z"];
	if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
	const qualified = `${timeSource$1({
		precision: args.precision,
		seconds: true
	})}(?:${opts.join("|")})`;
	const timeRegex = args.local ? `${qualified}|${timeSource$1({ precision: args.precision })}` : qualified;
	return new RegExp(`^${dateSource$1}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var integer$1 = /^-?\d+$/;
var number$4 = /^-?\d+(?:\.\d+)?$/;
var boolean$3 = /^(?:true|false)$/i;
var _null$2 = /^null$/i;
var _undefined$2 = /^undefined$/i;
var lowercase$1 = /^[^A-Z]*$/;
var uppercase$1 = /^[^a-z]*$/;
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/checks.js
var $ZodCheck$1 = /*@__PURE__*/ $constructor$1("$ZodCheck", (inst, def) => {
	var _a;
	inst._zod ?? (inst._zod = {});
	inst._zod.def = def;
	(_a = inst._zod).onattach ?? (_a.onattach = []);
});
/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
var _whenHasLength$1 = (payload) => {
	const val = payload.value;
	return !nullish$1(val) && val.length !== void 0;
};
var numericOriginMap$1 = {
	number: "number",
	bigint: "bigint",
	object: "date"
};
var $ZodCheckLessThan$1 = /*@__PURE__*/ $constructor$1("$ZodCheckLessThan", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	const origin = numericOriginMap$1[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
		payload.issues.push({
			origin: numericOriginMap$1[typeof payload.value] ?? origin,
			code: "too_big",
			maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckGreaterThan$1 = /*@__PURE__*/ $constructor$1("$ZodCheckGreaterThan", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	const origin = numericOriginMap$1[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
		payload.issues.push({
			origin: numericOriginMap$1[typeof payload.value] ?? origin,
			code: "too_small",
			minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMultipleOf$1 = /*@__PURE__*/ $constructor$1("$ZodCheckMultipleOf", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	inst._zod.check = (payload) => {
		if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
		if (typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder$1(payload.value, def.value) === 0) return;
		payload.issues.push({
			origin: typeof payload.value,
			code: "not_multiple_of",
			divisor: def.value,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckNumberFormat$1 = /*@__PURE__*/ $constructor$1("$ZodCheckNumberFormat", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	def.format = def.format || "float64";
	const isInt = def.format?.includes("int");
	const origin = isInt ? "int" : "number";
	const [minimum, maximum] = NUMBER_FORMAT_RANGES$1[def.format];
	inst._zod.check = (payload) => {
		const input = payload.value;
		if (isInt) {
			if (!Number.isInteger(input)) {
				payload.issues.push({
					expected: origin,
					format: def.format,
					code: "invalid_type",
					continue: false,
					input,
					inst
				});
				return;
			}
			if (!Number.isSafeInteger(input)) {
				if (input > 0) payload.issues.push({
					input,
					code: "too_big",
					maximum: Number.MAX_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				else payload.issues.push({
					input,
					code: "too_small",
					minimum: Number.MIN_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				return;
			}
		}
		if (input < minimum) payload.issues.push({
			origin: "number",
			input,
			code: "too_small",
			minimum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
		if (input > maximum) payload.issues.push({
			origin: "number",
			input,
			code: "too_big",
			maximum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMaxLength$1 = /*@__PURE__*/ $constructor$1("$ZodCheckMaxLength", (inst, def) => {
	var _a;
	$ZodCheck$1.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength$1);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units > def.maximum ? codePointLength$1(input) : units) <= def.maximum) return;
		const origin = getLengthableOrigin$1(input);
		payload.issues.push({
			origin,
			code: "too_big",
			maximum: def.maximum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMinLength$1 = /*@__PURE__*/ $constructor$1("$ZodCheckMinLength", (inst, def) => {
	var _a;
	$ZodCheck$1.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength$1);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength$1(input) : units) >= def.minimum) return;
		const origin = getLengthableOrigin$1(input);
		payload.issues.push({
			origin,
			code: "too_small",
			minimum: def.minimum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckLengthEquals$1 = /*@__PURE__*/ $constructor$1("$ZodCheckLengthEquals", (inst, def) => {
	var _a;
	$ZodCheck$1.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength$1);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength$1(input) : units;
		if (length === def.length) return;
		const origin = getLengthableOrigin$1(input);
		const tooBig = length > def.length;
		payload.issues.push({
			origin,
			...tooBig ? {
				code: "too_big",
				maximum: def.length
			} : {
				code: "too_small",
				minimum: def.length
			},
			inclusive: true,
			exact: true,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckStringFormat$1 = /*@__PURE__*/ $constructor$1("$ZodCheckStringFormat", (inst, def) => {
	var _a, _b;
	$ZodCheck$1.init(inst, def);
	if (def.pattern) (_a = inst._zod).check ?? (_a.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: def.format,
			input: payload.value,
			...def.pattern ? { pattern: def.pattern.toString() } : {},
			inst,
			continue: !def.abort
		});
	});
	else (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex$1 = /*@__PURE__*/ $constructor$1("$ZodCheckRegex", (inst, def) => {
	$ZodCheckStringFormat$1.init(inst, def);
	inst._zod.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: payload.value,
			pattern: def.pattern.toString(),
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckLowerCase$1 = /*@__PURE__*/ $constructor$1("$ZodCheckLowerCase", (inst, def) => {
	def.pattern ?? (def.pattern = lowercase$1);
	$ZodCheckStringFormat$1.init(inst, def);
});
var $ZodCheckUpperCase$1 = /*@__PURE__*/ $constructor$1("$ZodCheckUpperCase", (inst, def) => {
	def.pattern ?? (def.pattern = uppercase$1);
	$ZodCheckStringFormat$1.init(inst, def);
});
var $ZodCheckIncludes$1 = /*@__PURE__*/ $constructor$1("$ZodCheckIncludes", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	const escapedRegex = escapeRegex$1(def.includes);
	def.pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
	inst._zod.check = (payload) => {
		if (payload.value.includes(def.includes, def.position)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: def.includes,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckStartsWith$1 = /*@__PURE__*/ $constructor$1("$ZodCheckStartsWith", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	const pattern = new RegExp(`^${escapeRegex$1(def.prefix)}.*`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.startsWith(def.prefix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: def.prefix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckEndsWith$1 = /*@__PURE__*/ $constructor$1("$ZodCheckEndsWith", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	const pattern = new RegExp(`.*${escapeRegex$1(def.suffix)}$`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.endsWith(def.suffix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: def.suffix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckOverwrite$1 = /*@__PURE__*/ $constructor$1("$ZodCheckOverwrite", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	inst._zod.check = (payload) => {
		payload.value = def.tx(payload.value);
	};
});
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/doc.js
var Doc$1 = class {
	constructor(args = [], closed = {}) {
		this.content = [];
		this.indent = 0;
		this.args = args;
		this.closed = closed;
	}
	indented(fn) {
		this.indent += 1;
		try {
			fn(this);
		} finally {
			this.indent -= 1;
		}
	}
	write(arg) {
		if (typeof arg === "function") {
			arg(this, { execution: "sync" });
			arg(this, { execution: "async" });
			return;
		}
		const lines = arg.split("\n").filter((x) => x);
		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
		for (const line of dedented) this.content.push(line);
	}
	compile() {
		const F = Function;
		const content = this?.content ?? [``];
		return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`)(...Object.values(this.closed));
	}
};
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/versions.js
var version$1 = {
	major: 4,
	minor: 6,
	patch: 7
};
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/schemas.js
var $ZodType$1 = /*@__PURE__*/ $constructor$1("$ZodType", (inst, def) => {
	var _a;
	inst ?? (inst = {});
	inst._zod.def = def;
	inst._zod.bag = inst._zod.bag || {};
	inst._zod.version = version$1;
	const defChecks = inst._zod.def.checks;
	const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
	if (checks.length === 0) {
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred?.push(() => {
			inst._zod.run = inst._zod.parse;
		});
	} else {
		const runChecks = (payload, checks, ctx) => {
			if (payload.memo) return payload;
			let isAborted = aborted$1(payload);
			let asyncResult;
			for (const ch of checks) {
				if (ch._zod.def.when) {
					if (explicitlyAborted$1(payload)) continue;
					if (!ch._zod.def.when(payload)) continue;
				} else if (isAborted) continue;
				const currLen = payload.issues.length;
				const _ = ch._zod.check(payload);
				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError$1();
				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
					await _;
					if (payload.issues.length === currLen) return;
					attachSchema$1(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted$1(payload, currLen);
				});
				else {
					if (payload.issues.length === currLen) continue;
					attachSchema$1(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted$1(payload, currLen);
				}
			}
			if (asyncResult) return asyncResult.then(() => {
				return payload;
			});
			return payload;
		};
		const handleCanaryResult = (canary, payload, ctx) => {
			if (aborted$1(canary)) {
				canary.aborted = true;
				return canary;
			}
			const checkResult = runChecks(payload, checks, ctx);
			if (checkResult instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError$1();
				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
			}
			return inst._zod.parse(checkResult, ctx);
		};
		inst._zod.run = (payload, ctx) => {
			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
			if (ctx.direction === "backward") {
				const canary = inst._zod.parse({
					value: payload.value,
					issues: []
				}, {
					...ctx,
					skipChecks: true
				});
				if (canary instanceof Promise) return canary.then((canary) => {
					return handleCanaryResult(canary, payload, ctx);
				});
				return handleCanaryResult(canary, payload, ctx);
			}
			const result = inst._zod.parse(payload, ctx);
			if (result instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError$1();
				return result.then((result) => runChecks(result, checks, ctx));
			}
			return runChecks(result, checks, ctx);
		};
	}
}, {
	get "~standard"() {
		return hide$1(this, "~standard", standardProps$1(this));
	},
	set "~standard"(value) {
		own$1(this, "~standard", value);
	}
});
/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
var toStandardResult$1 = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())) } : { value: r.value };
async function validateAsync(inst, value) {
	const ctx = { async: true };
	return toStandardResult$1(await inst._zod.run({
		value,
		issues: []
	}, ctx), ctx);
}
function standardProps$1(inst) {
	return {
		validate: (value) => {
			const ctx = { async: false };
			try {
				const r = inst._zod.run({
					value,
					issues: []
				}, ctx);
				if (!(r instanceof Promise)) return toStandardResult$1(r, ctx);
			} catch (_) {}
			return validateAsync(inst, value);
		},
		vendor: "zod",
		version: 1
	};
}
var $ZodString$1 = /*@__PURE__*/ $constructor$1("$ZodString", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.pattern = def.pattern ?? anyString;
	inst._zod.parse = (payload, _) => {
		if (def.coerce) try {
			payload.value = String(payload.value);
		} catch (_) {}
		if (typeof payload.value === "string") return payload;
		payload.issues.push({
			expected: "string",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
var $ZodStringFormat$1 = /*@__PURE__*/ $constructor$1("$ZodStringFormat", (inst, def) => {
	$ZodCheckStringFormat$1.init(inst, def);
	$ZodString$1.init(inst, def);
});
var $ZodGUID$1 = /*@__PURE__*/ $constructor$1("$ZodGUID", (inst, def) => {
	def.pattern ?? (def.pattern = guid$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodUUID$1 = /*@__PURE__*/ $constructor$1("$ZodUUID", (inst, def) => {
	if (def.version) {
		const v = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[def.version];
		if (v === void 0) throw new Error(`Invalid UUID version: "${def.version}"`);
		def.pattern ?? (def.pattern = uuid$1(v));
	} else def.pattern ?? (def.pattern = uuid$1());
	$ZodStringFormat$1.init(inst, def);
});
var $ZodEmail$1 = /*@__PURE__*/ $constructor$1("$ZodEmail", (inst, def) => {
	def.pattern ?? (def.pattern = email$1);
	$ZodStringFormat$1.init(inst, def);
});
function canParseURL(input) {
	try {
		if (typeof URL !== "undefined" && typeof URL.canParse === "function") return URL.canParse(input);
		new URL(input);
		return true;
	} catch {
		return false;
	}
}
function validateURL(trimmed, def) {
	if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) return canParseURL(trimmed) || 2;
	return parseURLObject$1(trimmed, def);
}
/** Parses a URL while preserving the non-normalizing HTTP guard. */
function parseURLObject$1(trimmed, def) {
	if (!def.normalize && def.protocol?.source === httpProtocol$1.source && !/^https?:\/\//i.test(trimmed)) return 1;
	try {
		if (typeof URL !== "undefined") {
			const URLStatic = URL;
			if (typeof URLStatic.parse === "function") return URLStatic.parse(trimmed) ?? 2;
		}
		return new URL(trimmed);
	} catch {
		return 2;
	}
}
var asciiTabOrNewline$1 = /[\t\n\r]/g;
/** The URL parser deletes every ASCII tab, LF and CR from its input before it parses, so `new URL("https://exa\nmple.com")` reports on `example.com`. Applying the same deletion to the returned value closes the half of that divergence which can move the host; the parser's other rewrite, stripping C0 controls at the edges, cannot. */
function stripTabAndNewline$1(value) {
	return value.replace(asciiTabOrNewline$1, "");
}
function urlHostnameOk$1(url, hostname) {
	hostname.lastIndex = 0;
	return hostname.test(url.hostname);
}
function urlProtocolOk$1(url, protocol) {
	protocol.lastIndex = 0;
	return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL$1 = /*@__PURE__*/ $constructor$1("$ZodURL", (inst, def) => {
	$ZodStringFormat$1.init(inst, def);
	inst._zod.check = (payload) => {
		try {
			const trimmed = payload.value.trim();
			const url = validateURL(trimmed, def);
			if (url === 1) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === 2) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === true) {
				payload.value = stripTabAndNewline$1(trimmed);
				return;
			}
			if (def.hostname && !urlHostnameOk$1(url, def.hostname)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: def.hostname.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			if (def.protocol && !urlProtocolOk$1(url, def.protocol)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: def.protocol.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			payload.value = def.normalize ? url.href : stripTabAndNewline$1(trimmed);
			return;
		} catch (_) {
			payload.issues.push({
				code: "invalid_format",
				format: "url",
				input: payload.value,
				inst,
				continue: !def.abort
			});
		}
	};
});
var $ZodEmoji$1 = /*@__PURE__*/ $constructor$1("$ZodEmoji", (inst, def) => {
	def.pattern ?? (def.pattern = emoji$1());
	$ZodStringFormat$1.init(inst, def);
});
var $ZodNanoID$1 = /*@__PURE__*/ $constructor$1("$ZodNanoID", (inst, def) => {
	if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);
	def.pattern ?? (def.pattern = def.length === void 0 ? nanoid$1 : nanoidOfLength$1(def.length));
	$ZodStringFormat$1.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var $ZodCUID$1 = /*@__PURE__*/ $constructor$1("$ZodCUID", (inst, def) => {
	def.pattern ?? (def.pattern = cuid$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodCUID2$1 = /*@__PURE__*/ $constructor$1("$ZodCUID2", (inst, def) => {
	def.pattern ?? (def.pattern = cuid2$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodULID$1 = /*@__PURE__*/ $constructor$1("$ZodULID", (inst, def) => {
	def.pattern ?? (def.pattern = ulid$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodXID$1 = /*@__PURE__*/ $constructor$1("$ZodXID", (inst, def) => {
	def.pattern ?? (def.pattern = xid$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodKSUID$1 = /*@__PURE__*/ $constructor$1("$ZodKSUID", (inst, def) => {
	def.pattern ?? (def.pattern = ksuid$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodISODateTime$1 = /*@__PURE__*/ $constructor$1("$ZodISODateTime", (inst, def) => {
	def.pattern ?? (def.pattern = datetime$1(def));
	$ZodStringFormat$1.init(inst, def);
});
var $ZodISODate$1 = /*@__PURE__*/ $constructor$1("$ZodISODate", (inst, def) => {
	def.pattern ?? (def.pattern = date$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodISOTime$1 = /*@__PURE__*/ $constructor$1("$ZodISOTime", (inst, def) => {
	def.pattern ?? (def.pattern = time$1(def));
	$ZodStringFormat$1.init(inst, def);
});
var $ZodISODuration$1 = /*@__PURE__*/ $constructor$1("$ZodISODuration", (inst, def) => {
	def.pattern ?? (def.pattern = duration$1);
	$ZodStringFormat$1.init(inst, def);
});
var $ZodIPv4$1 = /*@__PURE__*/ $constructor$1("$ZodIPv4", (inst, def) => {
	def.pattern ?? (def.pattern = ipv4$1);
	$ZodStringFormat$1.init(inst, def);
});
/** An IPv6 address is written with hex digits, colons and dots, and nothing else. The guard is what makes the check below an IPv6 check: `new URL("http://[...]")` parses an authority, not an address, so `@` and `\` re-delimit it and `"::@1\\"` validates against the host `0.0.0.1`. The URL parser also deletes ASCII tab, LF and CR rather than failing, which is how `"::1\n"` validated as `::1`. */
var ipv6Alphabet$1 = /^[0-9a-fA-F:.]+$/;
function isValidIPv6$1(value) {
	if (!ipv6Alphabet$1.test(value)) return false;
	return canParseURL(`http://[${value}]`);
}
var $ZodIPv6$1 = /*@__PURE__*/ $constructor$1("$ZodIPv6", (inst, def) => {
	def.pattern ?? (def.pattern = ipv6$1);
	$ZodStringFormat$1.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidIPv6$1(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCIDRv4$1 = /*@__PURE__*/ $constructor$1("$ZodCIDRv4", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv4$1);
	$ZodStringFormat$1.init(inst, def);
});
function isValidCIDRv6$1(value) {
	const parts = value.split("/");
	if (parts.length !== 2) return false;
	const [address, prefix] = parts;
	if (!prefix) return false;
	const prefixNum = Number(prefix);
	if (`${prefixNum}` !== prefix) return false;
	if (prefixNum < 0 || prefixNum > 128) return false;
	return isValidIPv6$1(address);
}
var $ZodCIDRv6$1 = /*@__PURE__*/ $constructor$1("$ZodCIDRv6", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv6$1);
	$ZodStringFormat$1.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidCIDRv6$1(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
function isValidBase64$1(data) {
	if (data === "") return true;
	if (/\s/.test(data)) return false;
	if (data.length % 4 !== 0) return false;
	try {
		atob(data);
		return true;
	} catch {
		return false;
	}
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64$1 = /*@__PURE__*/ $constructor$1("$ZodBase64", (inst, def) => {
	def.pattern ?? (def.pattern = base64Charset);
	$ZodStringFormat$1.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64$1(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL$1(data) {
	if (!base64urlCharset.test(data)) return false;
	const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
	return isValidBase64$1(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
}
var $ZodBase64URL$1 = /*@__PURE__*/ $constructor$1("$ZodBase64URL", (inst, def) => {
	def.pattern ?? (def.pattern = base64urlCharset);
	$ZodStringFormat$1.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64URL$1(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodE164$1 = /*@__PURE__*/ $constructor$1("$ZodE164", (inst, def) => {
	def.pattern ?? (def.pattern = e164$1);
	$ZodStringFormat$1.init(inst, def);
});
function isValidJWT$1(token, algorithm = null) {
	try {
		const tokensParts = token.split(".");
		if (tokensParts.length !== 3) return false;
		const [header] = tokensParts;
		if (!header) return false;
		const parsedHeader = JSON.parse(atob(header));
		if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT") return false;
		if (!parsedHeader.alg) return false;
		if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
		return true;
	} catch {
		return false;
	}
}
var $ZodJWT$1 = /*@__PURE__*/ $constructor$1("$ZodJWT", (inst, def) => {
	$ZodStringFormat$1.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidJWT$1(payload.value, def.alg)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodNumber$1 = /*@__PURE__*/ $constructor$1("$ZodNumber", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.pattern = number$4;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Number(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
		const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
		payload.issues.push({
			expected: "number",
			code: "invalid_type",
			input,
			inst,
			...received ? { received } : {}
		});
		return payload;
	};
});
var $ZodNumberFormat$1 = /*@__PURE__*/ $constructor$1("$ZodNumberFormat", (inst, def) => {
	$ZodCheckNumberFormat$1.init(inst, def);
	$ZodNumber$1.init(inst, def);
});
var $ZodBoolean$1 = /*@__PURE__*/ $constructor$1("$ZodBoolean", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.pattern = boolean$3;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Boolean(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "boolean") return payload;
		payload.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
var $ZodUndefined = /*@__PURE__*/ $constructor$1("$ZodUndefined", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.pattern = _undefined$2;
	inst._zod.values = /* @__PURE__ */ new Set([void 0]);
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (typeof input === "undefined") return payload;
		payload.issues.push({
			expected: "undefined",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
var $ZodNull = /*@__PURE__*/ $constructor$1("$ZodNull", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.pattern = _null$2;
	inst._zod.values = /* @__PURE__ */ new Set([null]);
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (input === null) return payload;
		payload.issues.push({
			expected: "null",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
var $ZodUnknown$1 = /*@__PURE__*/ $constructor$1("$ZodUnknown", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.parse = (payload) => payload;
});
var $ZodNever$1 = /*@__PURE__*/ $constructor$1("$ZodNever", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		payload.issues.push({
			expected: "never",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
function capSize(inst, size) {
	const caps = sizeCaps(inst._zod.def.checks);
	if (!caps.length) return;
	const cap = Math.min(...caps.map((c) => c[0]));
	const parse = inst._zod.parse;
	inst._zod.parse = (payload, ctx) => {
		const n = size(payload.value);
		if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
			for (const [max, ch] of sizeCaps(inst._zod.def.checks)) if (n > max && ch._zod.def.when(payload)) {
				const start = payload.issues.length;
				ch._zod.check(payload);
				payload.issues[start].continue = false;
				attachSchema$1(payload.issues, start, inst);
				return payload;
			}
		}
		return parse(payload, ctx);
	};
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult$1(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues$1(index, result.issues));
	final.value[index] = result.value;
}
var $ZodArray$1 = /*@__PURE__*/ $constructor$1("$ZodArray", (inst, def) => {
	$ZodType$1.init(inst, def);
	const memo = globalConfig$1.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				expected: "array",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
		const proms = [];
		const abortEarly = ctx?.abortEarly;
		for (let i = 0; i < input.length; i++) {
			const item = input[i];
			const result = def.element._zod.run({
				value: item,
				issues: []
			}, ctx);
			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult$1(result, payload, i)));
			else {
				handleArrayResult$1(result, payload, i);
				if (abortEarly && result.issues.length !== 0 && aborted$1(result)) break;
			}
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
	capSize(inst, arraySize);
});
function handlePropertyResult$1(result, final, key, input, optin, optout) {
	const isPresent = key in input;
	const isOptionalOut = optout === "optional";
	if (!isPresent && isOptionalOut && optin === "optional") return;
	if (result.issues.length) {
		if (optin !== void 0 && isOptionalOut && !isPresent) return;
		final.issues.push(...prefixIssues$1(key, result.issues));
	}
	if (!isPresent && optin === void 0) {
		if (!result.issues.length) final.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [key]
		});
		return;
	}
	if (result.value === void 0) {
		if (isPresent || optin === "defaulted" && !isOptionalOut) final.value[key] = void 0;
	} else final.value[key] = result.value;
}
var NO_SYMBOL_KEYS$1 = [];
function normalizeDef$1(def) {
	const keys = Object.keys(def.shape);
	const ownSymbols = Object.getOwnPropertySymbols(def.shape);
	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS$1;
	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
	const okeys = optionalKeys$1(def.shape);
	return {
		...def,
		allKeys,
		symbolKeys,
		keySet: new Set(keys),
		numKeys: keys.length,
		optionalKeys: new Set(okeys)
	};
}
function handleCatchall$1(proms, input, payload, ctx, def, inst, abortEarly) {
	const unrecognized = [];
	const keySet = def.keySet;
	const _catchall = def.catchall._zod;
	const t = _catchall.def.type;
	const optin = _catchall.optin;
	const optout = _catchall.optout;
	let seen = 0;
	for (const key in input) {
		if (abortEarly && payload.issues.length !== seen) {
			if (aborted$1(payload, seen)) break;
			seen = payload.issues.length;
		}
		if (keySet.has(key)) continue;
		if (key === "__proto__") {
			if (t === "never") unrecognized.push(key);
			continue;
		}
		if (t === "never") {
			unrecognized.push(key);
			continue;
		}
		const r = _catchall.run({
			value: input[key],
			issues: []
		}, ctx);
		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult$1(r, payload, key, input, optin, optout)));
		else handlePropertyResult$1(r, payload, key, input, optin, optout);
	}
	if (unrecognized.length) payload.issues.push({
		code: "unrecognized_keys",
		keys: unrecognized,
		input,
		inst,
		continue: true
	});
	if (!proms.length) return payload;
	return Promise.all(proms).then(() => {
		return payload;
	});
}
var $ZodObject$1 = /*@__PURE__*/ $constructor$1("$ZodObject", (inst, def) => {
	$ZodType$1.init(inst, def);
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	const sh = desc?.get ? desc.get.raw : def.shape ?? {};
	if (sh) {
		const get = () => {
			const newSh = { ...sh };
			Object.defineProperty(def, "shape", { value: newSh });
			get.raw = newSh;
			return newSh;
		};
		get.raw = sh;
		Object.defineProperty(def, "shape", { get });
	}
	const _normalized = cached$1(() => normalizeDef$1(def));
	defineLazyInternal$1(inst, "propValues", (zod) => {
		const shape = zod.def.shape;
		const propValues = {};
		for (const key in shape) {
			const field = shape[key]._zod;
			if (field.values) {
				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp$1(propValues, key, /* @__PURE__ */ new Set());
				for (const v of field.values) propValues[key].add(v);
				if (field.optin !== void 0) propValues[key].add(void 0);
			}
		}
		return propValues;
	});
	const isObject = isObject$1;
	const catchall = def.catchall;
	let value;
	const memo = globalConfig$1.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
		const proms = [];
		const shape = value.shape;
		const abortEarly = ctx?.abortEarly;
		let seen = payload.issues.length;
		for (const key of value.allKeys) {
			if (abortEarly && payload.issues.length !== seen) {
				if (aborted$1(payload, seen)) break;
				seen = payload.issues.length;
			}
			if (key === "__proto__") continue;
			const el = shape[key];
			const optin = el._zod.optin;
			const optout = el._zod.optout;
			const r = el._zod.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult$1(r, payload, key, input, optin, optout)));
			else handlePropertyResult$1(r, payload, key, input, optin, optout);
		}
		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
		return handleCatchall$1(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
	};
});
var $ZodObjectJIT$1 = /*@__PURE__*/ $constructor$1("$ZodObjectJIT", (inst, def) => {
	$ZodObject$1.init(inst, def);
	const superParse = inst._zod.parse;
	const _normalized = cached$1(() => normalizeDef$1(def));
	const memo = globalConfig$1.memoizer;
	const generateFastpass = (shape) => {
		const normalized = _normalized.value;
		const syms = normalized.symbolKeys;
		const doc = new Doc$1(["payload", "ctx"], {
			shape,
			inst,
			memo,
			syms
		});
		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
		const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		doc.write(`const input = payload.value;`);
		const ids = Object.create(null);
		let counter = 0;
		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;
		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
		for (const key of normalized.allKeys) {
			if (key === "__proto__") continue;
			const id = ids[key];
			const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc$1(key);
			const isPresent = `${k} in input`;
			const schema = shape[key];
			const optin = schema?._zod?.optin;
			const isOptionalIn = optin !== void 0;
			const isOptionalOut = schema?._zod?.optout === "optional";
			doc.write(`const ${id} = ${parseStr(k)};`);
			if (isOptionalIn && isOptionalOut) {
				const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
				doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
			} else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
			else {
				doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
				if (optin === "defaulted") doc.write(`newResult[${k}] = ${id}.value;`);
				else doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
			}
		}
		doc.write(`payload.value = newResult;`);
		doc.write(`return payload;`);
		return doc.compile();
	};
	let fastpass;
	const isObject = isObject$1;
	const jit = !globalConfig$1.jitless;
	const fastEnabled = jit && allowsEval$1.value;
	const catchall = def.catchall;
	let value;
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
			if (!fastpass) fastpass = generateFastpass(def.shape);
			payload = fastpass(payload, ctx);
			if (!catchall) return payload;
			return handleCatchall$1([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
		}
		return superParse(payload, ctx);
	};
});
function handleUnionResults$1(results, final, inst, ctx) {
	for (const result of results) if (result.issues.length === 0) {
		final.value = result.value;
		return final;
	}
	const nonaborted = results.filter((r) => !aborted$1(r));
	if (nonaborted.length === 1) {
		final.value = nonaborted[0].value;
		return nonaborted[0];
	}
	final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: results.map((result) => result.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())))
	});
	return final;
}
var $ZodUnion$1 = /*@__PURE__*/ $constructor$1("$ZodUnion", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
	defineLazyInternal$1(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
	defineLazyInternal$1(inst, "values", (zod) => {
		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
	});
	defineLazyInternal$1(inst, "pattern", (zod) => {
		if (zod.def.options.every((o) => o._zod.pattern)) {
			const patterns = zod.def.options.map((o) => o._zod.pattern);
			return new RegExp(`^(${patterns.map((p) => cleanRegex$1(p.source)).join("|")})$`);
		}
	});
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else {
				if (result.issues.length === 0) return result;
				results.push(result);
			}
		}
		if (!async) return handleUnionResults$1(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleUnionResults$1(results, payload, inst, ctx);
		});
	};
});
function handleExclusiveUnionResults(results, final, inst, ctx) {
	const matches = [];
	for (let i = 0; i < results.length; i++) if (results[i].issues.length === 0) matches.push(i);
	if (matches.length === 1) {
		final.value = results[matches[0]].value;
		return final;
	}
	if (matches.length === 0) final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: results.map((result) => result.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())))
	});
	else final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: [],
		inclusive: false,
		matches
	});
	return final;
}
var $ZodXor = /*@__PURE__*/ $constructor$1("$ZodXor", (inst, def) => {
	$ZodUnion$1.init(inst, def);
	def.inclusive = false;
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else results.push(result);
		}
		if (!async) return handleExclusiveUnionResults(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleExclusiveUnionResults(results, payload, inst, ctx);
		});
	};
});
function discriminatorMap(def) {
	const map = /* @__PURE__ */ new Map();
	for (const option of def.options) {
		const values = option._zod.propValues?.[def.discriminator];
		if (!values || values.size === 0) throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
		for (const value of values) if (map.has(value)) {
			if (value !== void 0) throw new Error(`Duplicate discriminator value "${String(value)}"`);
			map.set(value, null);
		} else map.set(value, option);
	}
	return map;
}
var $ZodDiscriminatedUnion = /*@__PURE__*/ $constructor$1("$ZodDiscriminatedUnion", (inst, def) => {
	def.inclusive = false;
	$ZodUnion$1.init(inst, def);
	const _super = inst._zod.parse;
	defineLazyInternal$1(inst, "propValues", (zod) => {
		const propValues = {};
		let undefinedCount = 0;
		for (const option of zod.def.options) {
			const pv = option._zod.propValues;
			if (!pv || Object.keys(pv).length === 0) throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
			if (pv[zod.def.discriminator]?.has(void 0)) undefinedCount++;
			for (const [k, v] of Object.entries(pv)) {
				if (!Object.prototype.hasOwnProperty.call(propValues, k)) assignProp$1(propValues, k, /* @__PURE__ */ new Set());
				for (const val of v) propValues[k].add(val);
			}
		}
		if (!zod.def.unionFallback && undefinedCount > 1) propValues[zod.def.discriminator]?.delete(void 0);
		return propValues;
	});
	def.options.forEach((option, i) => {
		const propShape = rawShape(option._zod.def);
		if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) throw new Error(`Invalid discriminated union option at index "${i}"`);
	});
	const disc = cached$1(() => discriminatorMap(def));
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isObject$1(input)) {
			payload.issues.push({
				code: "invalid_type",
				expected: "object",
				input,
				inst
			});
			return payload;
		}
		const value = input?.[def.discriminator];
		const opt = disc.value.get(value);
		if (opt && (value !== void 0 || ctx.direction !== "backward")) return opt._zod.run(payload, ctx);
		if (def.unionFallback || ctx.direction === "backward") return _super(payload, ctx);
		payload.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			discriminator: def.discriminator,
			options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
			input,
			path: [def.discriminator],
			inst
		});
		return payload;
	};
});
var $ZodIntersection$1 = /*@__PURE__*/ $constructor$1("$ZodIntersection", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		const left = def.left._zod.run({
			value: input,
			issues: []
		}, ctx);
		const right = def.right._zod.run({
			value: input,
			issues: []
		}, ctx);
		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
			return handleIntersectionResults$1(payload, left, right);
		});
		return handleIntersectionResults$1(payload, left, right);
	};
});
function mergeValues$1(a, b) {
	if (a === b) return {
		valid: true,
		data: a
	};
	if (a instanceof Date && b instanceof Date && +a === +b) return {
		valid: true,
		data: a
	};
	if (isPlainObject$1(a) && isPlainObject$1(b)) {
		const bKeys = Object.keys(b);
		const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
		const newObj = {
			...a,
			...b
		};
		if (Object.prototype.hasOwnProperty.call(newObj, "__proto__")) delete newObj.__proto__;
		for (const key of sharedKeys) {
			if (key === "__proto__") continue;
			const sharedValue = mergeValues$1(a[key], b[key]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
			};
			newObj[key] = sharedValue.data;
		}
		return {
			valid: true,
			data: newObj
		};
	}
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return {
			valid: false,
			mergeErrorPath: []
		};
		const newArray = [];
		for (let index = 0; index < a.length; index++) {
			const itemA = a[index];
			const itemB = b[index];
			const sharedValue = mergeValues$1(itemA, itemB);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
			};
			newArray.push(sharedValue.data);
		}
		return {
			valid: true,
			data: newArray
		};
	}
	return {
		valid: false,
		mergeErrorPath: []
	};
}
function handleIntersectionResults$1(result, left, right) {
	const unrecKeys = /* @__PURE__ */ new Map();
	let unrecIssue;
	const keyIssues = /* @__PURE__ */ new Map();
	const collect = (iss, side) => {
		let keys;
		if (iss.code === "unrecognized_keys" && !iss.path?.length) {
			unrecIssue ?? (unrecIssue = iss);
			keys = iss.keys;
		} else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
			const k = String(iss.path[0]);
			if (!keyIssues.has(k)) keyIssues.set(k, iss);
			keys = [k];
		} else return false;
		for (const k of keys) {
			if (!unrecKeys.has(k)) unrecKeys.set(k, {});
			unrecKeys.get(k)[side] = true;
		}
		return true;
	};
	for (const iss of left.issues) if (!collect(iss, "l")) result.issues.push(iss);
	for (const iss of right.issues) if (!collect(iss, "r")) result.issues.push(iss);
	const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
	if (bothKeys.length) {
		const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
		if (aggregated.length) result.issues.push({
			...unrecIssue,
			keys: aggregated
		});
		for (const k of bothKeys) if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));
	}
	const merged = mergeValues$1(left.value, right.value);
	if (!merged.valid) {
		if (aborted$1(result)) return result;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
	}
	result.value = merged.data;
	return result;
}
var $ZodTuple = /*@__PURE__*/ $constructor$1("$ZodTuple", (inst, def) => {
	$ZodType$1.init(inst, def);
	const items = def.items;
	const memo = globalConfig$1.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				input,
				inst,
				expected: "tuple",
				code: "invalid_type"
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
		const proms = [];
		const optinStart = getTupleOptStart(items, "optin");
		const optoutStart = getTupleOptStart(items, "optout");
		if (!def.rest) {
			if (input.length < optinStart) {
				payload.issues.push({
					code: "too_small",
					minimum: optinStart,
					inclusive: true,
					input,
					inst,
					origin: "array"
				});
				return payload;
			}
			if (input.length > items.length) payload.issues.push({
				code: "too_big",
				maximum: items.length,
				inclusive: true,
				input,
				inst,
				origin: "array"
			});
		}
		const itemResults = new Array(items.length);
		const abortEarly = def.rest ? ctx?.abortEarly : void 0;
		let itemAborted = false;
		for (let i = 0; i < items.length; i++) {
			const r = items[i]._zod.run({
				value: input[i],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((rr) => {
				itemResults[i] = rr;
			}));
			else {
				itemResults[i] = r;
				if (abortEarly && !itemAborted && r.issues.length) itemAborted = aborted$1(r);
			}
		}
		if (def.rest && !itemAborted) {
			let i = items.length - 1;
			const rest = input.slice(items.length);
			let seen = payload.issues.length;
			for (const el of rest) {
				if (abortEarly && payload.issues.length !== seen) {
					if (aborted$1(payload, seen)) break;
					seen = payload.issues.length;
				}
				i++;
				const result = def.rest._zod.run({
					value: el,
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((r) => handleTupleResult(r, payload, i)));
				else handleTupleResult(result, payload, i);
			}
		}
		if (proms.length) return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
		return handleTupleResults(itemResults, payload, items, input, optoutStart);
	};
});
function getTupleOptStart(items, key) {
	for (let i = items.length - 1; i >= 0; i--) if (!(key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional")) return i + 1;
	return 0;
}
function handleTupleResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues$1(index, result.issues));
	final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
	for (let i = 0; i < items.length; i++) {
		const r = itemResults[i];
		const isPresent = i < input.length;
		if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
			final.value.length = i;
			break;
		}
		if (r.issues.length) {
			if (!isPresent && i >= optoutStart) {
				final.value.length = i;
				break;
			}
			final.issues.push(...prefixIssues$1(i, r.issues));
		}
		final.value[i] = r.value;
	}
	for (let i = final.value.length - 1; i >= input.length; i--) if (items[i]._zod.optout === "optional" && final.value[i] === void 0) final.value.length = i;
	else break;
	return final;
}
var $ZodRecord$1 = /*@__PURE__*/ $constructor$1("$ZodRecord", (inst, def) => {
	$ZodType$1.init(inst, def);
	const memo = globalConfig$1.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isPlainObject$1(input)) {
			payload.issues.push({
				expected: "record",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		const proms = [];
		const values = def.keyType._zod.values;
		if (values && !def.partial) {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			const recordKeys = /* @__PURE__ */ new Set();
			for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
				recordKeys.add(typeof key === "number" ? key.toString() : key);
				if (key === "__proto__") continue;
				const keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (keyResult.issues.length) {
					payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues$1(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues$1(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			let unrecognized;
			for (const key in input) if (!recordKeys.has(key)) {
				if (def.mode === "loose") {
					if (key === "__proto__") continue;
					payload.value[key] = input[key];
				} else {
					unrecognized = unrecognized ?? [];
					unrecognized.push(key);
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		} else {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			let unrecognized;
			for (const key of Reflect.ownKeys(input)) {
				if (key === "__proto__") continue;
				if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
				let keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (typeof key === "string" && number$4.test(key) && keyResult.issues.length) {
					const retryResult = def.keyType._zod.run({
						value: Number(key),
						issues: []
					}, ctx);
					if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (retryResult.issues.length === 0) keyResult = retryResult;
				}
				if (keyResult.issues.length) {
					if (def.mode === "loose") payload.value[key] = input[key];
					else if (values) {
						unrecognized = unrecognized ?? [];
						unrecognized.push(key);
					} else payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues$1(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues$1(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
});
var $ZodEnum$1 = /*@__PURE__*/ $constructor$1("$ZodEnum", (inst, def) => {
	$ZodType$1.init(inst, def);
	const values = getEnumValues$1(def.entries);
	const valuesSet = new Set(values);
	inst._zod.values = valuesSet;
	defineLazyInternal$1(inst, "pattern", (zod) => {
		const patternValues = getEnumValues$1(zod.def.entries).filter((k) => propertyKeyTypes$1.has(typeof k));
		return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex$1(o.toString())).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (valuesSet.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values,
			input,
			inst
		});
		return payload;
	};
});
var $ZodLiteral = /*@__PURE__*/ $constructor$1("$ZodLiteral", (inst, def) => {
	$ZodType$1.init(inst, def);
	const values = new Set(def.values);
	inst._zod.values = values;
	defineLazyInternal$1(inst, "pattern", (zod) => {
		const vals = zod.def.values;
		return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex$1(o) : o ? escapeRegex$1(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (values.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values: def.values,
			input,
			inst
		});
		return payload;
	};
});
var $ZodTransform$1 = /*@__PURE__*/ $constructor$1("$ZodTransform", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.optin = "optional";
	globalConfig$1.memoizer?.guard(inst);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") throw new $ZodEncodeError$1(inst.constructor.name);
		const _out = def.transform(payload.value, payload);
		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
			payload.value = output;
			return payload;
		});
		if (_out instanceof Promise) throw new $ZodAsyncError$1();
		payload.value = _out;
		return payload;
	};
});
function handleOptionalResult$1(payload, result) {
	payload.value = result.issues.length ? void 0 : result.value;
	return payload;
}
var $ZodOptional$1 = /*@__PURE__*/ $constructor$1("$ZodOptional", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	inst._zod.optout = "optional";
	defineLazyInternal$1(inst, "values", (zod) => {
		const values = zod.def.innerType._zod.values;
		return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
	});
	defineLazyInternal$1(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex$1(pattern.source)})?$`) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === void 0) {
			if (def.innerType._zod.optin !== "defaulted") return payload;
			const result = def.innerType._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) return result.then((result) => handleOptionalResult$1(payload, result));
			return handleOptionalResult$1(payload, result);
		}
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodExactOptional$1 = /*@__PURE__*/ $constructor$1("$ZodExactOptional", (inst, def) => {
	$ZodOptional$1.init(inst, def);
	defineLazyInternal$1(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal$1(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
	inst._zod.parse = (payload, ctx) => {
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodNullable$1 = /*@__PURE__*/ $constructor$1("$ZodNullable", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "optin", (zod) => zod.def.innerType._zod.optin);
	defineLazyInternal$1(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal$1(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex$1(pattern.source)}|null)$`) : void 0;
	});
	defineLazyInternal$1(inst, "values", (zod) => {
		return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === null) return payload;
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodDefault$1 = /*@__PURE__*/ $constructor$1("$ZodDefault", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal$1(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) {
			payload.value = def.defaultValue;
			/**
			* $ZodDefault returns the default value immediately in forward direction.
			* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
			return payload;
		}
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleDefaultResult$1(result, def));
		return handleDefaultResult$1(result, def);
	};
});
function handleDefaultResult$1(payload, def) {
	if (payload.value === void 0) payload.value = def.defaultValue;
	return payload;
}
var $ZodPrefault$1 = /*@__PURE__*/ $constructor$1("$ZodPrefault", (inst, def) => {
	$ZodType$1.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal$1(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) payload.value = def.defaultValue;
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodNonOptional$1 = /*@__PURE__*/ $constructor$1("$ZodNonOptional", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "values", (zod) => {
		const v = zod.def.innerType._zod.values;
		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult$1(result, inst));
		return handleNonOptionalResult$1(result, inst);
	};
});
function handleNonOptionalResult$1(payload, inst) {
	if (!payload.issues.length && payload.value === void 0) payload.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: payload.value,
		inst
	});
	return payload;
}
function handleCatchResult$1(payload, result, def, ctx) {
	if (!result.issues.length) {
		payload.value = result.value;
		if (result.memo) payload.memo = true;
		return payload;
	}
	payload.value = def.catchValue({
		...result,
		value: payload.value,
		error: { issues: result.issues.map((iss) => finalizeIssue$1(iss, ctx, config$1())) },
		input: payload.value
	});
	return payload;
}
var $ZodCatch$1 = /*@__PURE__*/ $constructor$1("$ZodCatch", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	defineLazyInternal$1(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal$1(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run({
			value: payload.value,
			issues: []
		}, ctx);
		if (result instanceof Promise) return result.then((result) => handleCatchResult$1(payload, result, def, ctx));
		return handleCatchResult$1(payload, result, def, ctx);
	};
});
var $ZodPipe$1 = /*@__PURE__*/ $constructor$1("$ZodPipe", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal$1(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal$1(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal$1(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handlePipeResult$1(right, def.in, ctx));
			return handlePipeResult$1(right, def.in, ctx);
		}
		const left = def.in._zod.run(payload, ctx);
		if (left instanceof Promise) return left.then((left) => handlePipeResult$1(left, def.out, ctx));
		return handlePipeResult$1(left, def.out, ctx);
	};
});
function handlePipeResult$1(left, next, ctx) {
	if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
		left.aborted = true;
		return left;
	}
	return next._zod.run({
		value: left.value,
		issues: left.issues
	}, ctx);
}
var $ZodCodec = /*@__PURE__*/ $constructor$1("$ZodCodec", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal$1(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal$1(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal$1(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if ((ctx.direction || "forward") === "forward") {
			const left = def.in._zod.run(payload, ctx);
			if (left instanceof Promise) return left.then((left) => handleCodecAResult(left, def, ctx));
			return handleCodecAResult(left, def, ctx);
		} else {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handleCodecAResult(right, def, ctx));
			return handleCodecAResult(right, def, ctx);
		}
	};
});
function handleCodecAResult(result, def, ctx) {
	if (result.issues.length) {
		result.aborted = true;
		return result;
	}
	if ((ctx.direction || "forward") === "forward") {
		const transformed = def.transform(result.value, result);
		if (transformed instanceof Promise) return transformed.then((value) => handleCodecTxResult(result, value, def.out, ctx));
		return handleCodecTxResult(result, transformed, def.out, ctx);
	} else {
		const transformed = def.reverseTransform(result.value, result);
		if (transformed instanceof Promise) return transformed.then((value) => handleCodecTxResult(result, value, def.in, ctx));
		return handleCodecTxResult(result, transformed, def.in, ctx);
	}
}
function handleCodecTxResult(left, value, nextSchema, ctx) {
	if (left.issues.length) {
		left.aborted = true;
		return left;
	}
	return nextSchema._zod.run({
		value,
		issues: left.issues
	}, ctx);
}
var $ZodReadonly$1 = /*@__PURE__*/ $constructor$1("$ZodReadonly", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazyInternal$1(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
	defineLazyInternal$1(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal$1(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
	defineLazyInternal$1(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then(handleReadonlyResult$1);
		return handleReadonlyResult$1(result);
	};
});
function handleReadonlyResult$1(payload) {
	if (!payload.memo) payload.value = Object.freeze(payload.value);
	return payload;
}
var $ZodLazy = /*@__PURE__*/ $constructor$1("$ZodLazy", (inst, def) => {
	$ZodType$1.init(inst, def);
	defineLazy(inst._zod, "innerType", () => {
		const d = def;
		if (!d._cachedInner) d._cachedInner = def.getter();
		return d._cachedInner;
	});
	defineLazyInternal$1(inst, "pattern", (zod) => zod.innerType?._zod?.pattern);
	defineLazyInternal$1(inst, "propValues", (zod) => zod.innerType?._zod?.propValues);
	defineLazyInternal$1(inst, "optin", (zod) => zod.innerType?._zod?.optin ?? void 0);
	defineLazyInternal$1(inst, "optout", (zod) => zod.innerType?._zod?.optout ?? void 0);
	inst._zod.parse = (payload, ctx) => {
		return inst._zod.innerType._zod.run(payload, ctx);
	};
});
var $ZodCustom$1 = /*@__PURE__*/ $constructor$1("$ZodCustom", (inst, def) => {
	$ZodCheck$1.init(inst, def);
	$ZodType$1.init(inst, def);
	inst._zod.parse = (payload, _) => {
		return payload;
	};
	inst._zod.check = (payload) => {
		const input = payload.value;
		const r = def.fn(input);
		if (r instanceof Promise) return r.then((r) => handleRefineResult$1(r, payload, input, inst));
		handleRefineResult$1(r, payload, input, inst);
	};
});
function handleRefineResult$1(result, payload, input, inst) {
	if (!result) {
		const _iss = {
			code: "custom",
			input,
			inst,
			path: [...inst._zod.def.path ?? []],
			continue: !inst._zod.def.abort
		};
		if (inst._zod.def.params) _iss.params = inst._zod.def.params;
		payload.issues.push(issue$1(_iss));
	}
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError$1 = class extends Error {
	constructor() {
		super(`Cannot parse a reference cycle that closes through a transform`);
		this.name = "ZodCyclicError";
	}
};
/** Keyed off the context object every schema in one parse call already shares. */
var STATE$1 = "~memo";
var NO_ISSUES$1 = [];
function isRef(value) {
	return value !== null && typeof value === "object";
}
function cloneIssues$1(issues) {
	return issues.map((iss) => iss.path ? {
		...iss,
		path: iss.path.slice()
	} : { ...iss });
}
var recursive$1 = /*@__PURE__*/ new WeakMap();
/** What the walk established, in order of certainty: ordered so the strongest answer among children wins. */
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive$1(inst, stack, resolve) {
	const cached = recursive$1.get(inst);
	if (cached !== void 0) return cached ? PROVEN : NONE;
	if (stack.has(inst)) return PROVEN;
	stack.add(inst);
	let result = NONE;
	const check = (child) => {
		if (result !== PROVEN && child?._zod) {
			const answer = isRecursive$1(child, stack, resolve);
			if (answer > result) result = answer;
		}
	};
	const shape = (sh, spread) => {
		let answer = NONE;
		for (const key of Reflect.ownKeys(sh)) {
			const desc = Object.getOwnPropertyDescriptor(sh, key);
			if (spread && !desc.enumerable) continue;
			const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive$1(desc.value, stack, resolve) : NONE;
			if (child > answer) answer = child;
		}
		return answer;
	};
	const merge = (answer) => {
		if (answer > result) result = answer;
	};
	const def = inst._zod.def;
	switch (def.type) {
		case "object": {
			const raw = rawShape(def);
			merge(raw ? shape(raw, true) : ASSUMED);
			check(def.catchall);
			break;
		}
		case "array":
			check(def.element);
			break;
		case "tuple":
			for (const el of def.items) check(el);
			check(def.rest);
			break;
		case "record":
		case "map":
			check(def.keyType);
			check(def.valueType);
			break;
		case "set":
			check(def.valueType);
			break;
		case "union":
			for (const el of def.options) check(el);
			break;
		case "intersection":
			check(def.left);
			check(def.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			check(def.innerType);
			break;
		case "pipe":
			check(def.in);
			check(def.out);
			break;
		case "function":
			check(def.input);
			check(def.output);
			break;
		case "lazy": {
			const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
			merge(inner ? isRecursive$1(inner, stack, false) : ASSUMED);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (const key in def) {
			const desc = Object.getOwnPropertyDescriptor(def, key);
			if (!desc || desc.get) continue;
			const value = desc.value;
			if (!value || typeof value !== "object") continue;
			if (value._zod) check(value);
			else if (Array.isArray(value)) for (const el of value) check(el);
		}
	}
	stack.delete(inst);
	return settle(inst, result);
}
/** An assumed answer must not outlive the resolution that settles it, so only a certain one is cached. */
function settle(inst, answer) {
	if (answer !== ASSUMED) recursive$1.set(inst, answer === PROVEN);
	return answer;
}
function bucketFor$1(state, inst) {
	let bucket = state.buckets.get(inst);
	if (!bucket) {
		bucket = /* @__PURE__ */ new WeakMap();
		state.buckets.set(inst, bucket);
	}
	return bucket;
}
var handoff$1;
var open$1 = [];
var memo$1 = {
	alloc(_inst, payload, empty) {
		const bucket = handoff$1;
		if (!bucket) return empty;
		handoff$1 = void 0;
		const entry = {
			value: empty,
			issues: null
		};
		bucket.set(payload.value, entry);
		open$1.push(entry);
		return empty;
	},
	guard(inst) {
		var _a;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (ctx.direction !== "backward" && isBackEdge$1(ctx, payload.value)) throw new $ZodCyclicError$1();
				return base(payload, ctx);
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	},
	attach(inst) {
		var _a;
		let isRecursiveInst;
		let rechecked = false;
		let lastCtx;
		let lastBucket;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (isRecursiveInst === void 0) {
					const walked = isRecursive$1(inst, /* @__PURE__ */ new Set(), false);
					if (walked === NONE) {
						inst._zod.parse = base;
						if (inst._zod.run === wrapped) inst._zod.run = base;
						return base(payload, ctx);
					}
					if (walked === PROVEN || rechecked) isRecursiveInst = true;
					else rechecked = true;
				}
				const input = payload.value;
				if (!isRef(input)) return base(payload, ctx);
				let state = ctx[STATE$1];
				if (!state) {
					state = {
						buckets: /* @__PURE__ */ new WeakMap(),
						backEdges: void 0
					};
					ctx[STATE$1] = state;
				}
				let bucket;
				if (lastCtx === ctx) bucket = lastBucket;
				else {
					bucket = bucketFor$1(state, inst);
					lastCtx = ctx;
					lastBucket = bucket;
				}
				const hit = bucket.get(input);
				if (hit) {
					payload.value = hit.value;
					if (hit.issues) {
						if (hit.issues.length) payload.issues.push(...cloneIssues$1(hit.issues));
					} else {
						payload.memo = true;
						state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
						state.backEdges.add(hit.value);
					}
					return payload;
				}
				handoff$1 = bucket;
				const depth = open$1.length;
				const result = base(payload, ctx);
				handoff$1 = void 0;
				const entry = open$1.length > depth ? open$1.pop() : void 0;
				if (result instanceof Promise) return result.then((r) => {
					if (entry) entry.issues = r.issues.length ? cloneIssues$1(r.issues) : NO_ISSUES$1;
					return r;
				});
				if (entry) entry.issues = result.issues.length ? cloneIssues$1(result.issues) : NO_ISSUES$1;
				return result;
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	}
};
/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer$1() {
	return memo$1;
}
/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge$1(ctx, value) {
	const backEdges = ctx[STATE$1]?.backEdges;
	return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
var error$1 = () => {
	const Sizable = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function getSizing(origin) {
		return Sizable[origin] ?? null;
	}
	const FormatDictionary = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	};
	const TypeDictionary = { nan: "NaN" };
	function getTypeName(type, input) {
		if (type === "number" && typeof input === "number" && !Number.isFinite(input)) return String(input);
		return TypeDictionary[type] ?? type;
	}
	return (issue) => {
		switch (issue.code) {
			case "invalid_type": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType$1(issue.input), issue.input)}`;
			case "invalid_value":
				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive$1(issue.values[0])}`;
				return `Invalid option: expected one of ${joinValues$1(issue.values, "|")}`;
			case "too_big": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
				return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
			}
			case "too_small": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
			}
			case "invalid_format": {
				const _issue = issue;
				if (_issue.format === "starts_with") return `Invalid string: must start with "${_issue.prefix}"`;
				if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
				if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
				if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${issue.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues$1(issue.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${issue.origin}`;
			case "invalid_union":
				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(" | ")}`;
				if (issue.inclusive === false) return "Invalid input: more than one option matched";
				return "Invalid input";
			case "invalid_element": return `Invalid value in ${issue.origin}`;
			default: return `Invalid input`;
		}
	};
};
function en_default$1() {
	return { localeError: error$1() };
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a$2;
var $ZodRegistry$1 = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
	}
	add(schema, ..._meta) {
		const meta = _meta[0];
		this._map.set(schema, meta);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
		return this;
	}
	clear() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
		return this;
	}
	remove(schema) {
		const meta = this._map.get(schema);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
		this._map.delete(schema);
		return this;
	}
	get(schema) {
		const p = schema._zod.parent;
		if (p) {
			const pm = { ...this.get(p) ?? {} };
			delete pm.id;
			const f = {
				...pm,
				...this._map.get(schema)
			};
			return Object.keys(f).length ? f : void 0;
		}
		return this._map.get(schema);
	}
	has(schema) {
		return this._map.has(schema);
	}
};
function registry$1() {
	return new $ZodRegistry$1();
}
(_a$2 = globalThis).__zod_globalRegistry ?? (_a$2.__zod_globalRegistry = registry$1());
var globalRegistry$1 = globalThis.__zod_globalRegistry;
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
	if (def.checks) def.checks = [...def.checks];
	return def;
}
// @__NO_SIDE_EFFECTS__
function _string$1(Class, params) {
	return new Class(snapshotChecks({
		type: "string",
		...normalizeParams$1(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _email$1(Class, params) {
	return new Class({
		type: "string",
		format: "email",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _guid$1(Class, params) {
	return new Class({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuid$1(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv4$1(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v4",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv6$1(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v6",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv7$1(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v7",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _url$1(Class, params) {
	return new Class({
		type: "string",
		format: "url",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _emoji$2(Class, params) {
	return new Class({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _nanoid$1(Class, params) {
	return new Class({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link _cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
// @__NO_SIDE_EFFECTS__
function _cuid$1(Class, params) {
	return new Class({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cuid2$1(Class, params) {
	return new Class({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ulid$1(Class, params) {
	return new Class({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _xid$1(Class, params) {
	return new Class({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ksuid$1(Class, params) {
	return new Class({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv4$1(Class, params) {
	return new Class({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv6$1(Class, params) {
	return new Class({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv4$1(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv6$1(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64$1(Class, params) {
	return new Class({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64url$1(Class, params) {
	return new Class({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _e164$1(Class, params) {
	return new Class({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _jwt$1(Class, params) {
	return new Class({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: false,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime$1(Class, params) {
	return new Class({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: false,
		local: false,
		precision: null,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDate$1(Class, params) {
	return new Class({
		type: "string",
		format: "date",
		check: "string_format",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoTime$1(Class, params) {
	return new Class({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDuration$1(Class, params) {
	return new Class({
		type: "string",
		format: "duration",
		check: "string_format",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _number$1(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		checks: [],
		...normalizeParams$1(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _coercedNumber(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		coerce: true,
		checks: [],
		...normalizeParams$1(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _int$1(Class, params) {
	return new Class({
		type: "number",
		check: "number_format",
		abort: false,
		format: "safeint",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _boolean$1(Class, params) {
	return new Class({
		type: "boolean",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _undefined$1(Class, params) {
	return new Class({
		type: "undefined",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _null$1(Class, params) {
	return new Class({
		type: "null",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _unknown$1(Class) {
	return new Class({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function _never$1(Class, params) {
	return new Class({
		type: "never",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _lt$1(value, params) {
	return new $ZodCheckLessThan$1({
		check: "less_than",
		...normalizeParams$1(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _lte$1(value, params) {
	return new $ZodCheckLessThan$1({
		check: "less_than",
		...normalizeParams$1(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _gt$1(value, params) {
	return new $ZodCheckGreaterThan$1({
		check: "greater_than",
		...normalizeParams$1(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _gte$1(value, params) {
	return new $ZodCheckGreaterThan$1({
		check: "greater_than",
		...normalizeParams$1(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _multipleOf$1(value, params) {
	return new $ZodCheckMultipleOf$1({
		check: "multiple_of",
		...normalizeParams$1(params),
		value
	});
}
// @__NO_SIDE_EFFECTS__
function _maxLength$1(maximum, params) {
	return new $ZodCheckMaxLength$1({
		check: "max_length",
		...normalizeParams$1(params),
		maximum
	});
}
// @__NO_SIDE_EFFECTS__
function _minLength$1(minimum, params) {
	return new $ZodCheckMinLength$1({
		check: "min_length",
		...normalizeParams$1(params),
		minimum
	});
}
// @__NO_SIDE_EFFECTS__
function _length$1(length, params) {
	return new $ZodCheckLengthEquals$1({
		check: "length_equals",
		...normalizeParams$1(params),
		length
	});
}
// @__NO_SIDE_EFFECTS__
function _regex$1(pattern, params) {
	return new $ZodCheckRegex$1({
		check: "string_format",
		format: "regex",
		...normalizeParams$1(params),
		pattern
	});
}
// @__NO_SIDE_EFFECTS__
function _lowercase$1(params) {
	return new $ZodCheckLowerCase$1({
		check: "string_format",
		format: "lowercase",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uppercase$1(params) {
	return new $ZodCheckUpperCase$1({
		check: "string_format",
		format: "uppercase",
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _includes$1(includes, params) {
	return new $ZodCheckIncludes$1({
		check: "string_format",
		format: "includes",
		...normalizeParams$1(params),
		includes
	});
}
// @__NO_SIDE_EFFECTS__
function _startsWith$1(prefix, params) {
	return new $ZodCheckStartsWith$1({
		check: "string_format",
		format: "starts_with",
		...normalizeParams$1(params),
		prefix
	});
}
// @__NO_SIDE_EFFECTS__
function _endsWith$1(suffix, params) {
	return new $ZodCheckEndsWith$1({
		check: "string_format",
		format: "ends_with",
		...normalizeParams$1(params),
		suffix
	});
}
// @__NO_SIDE_EFFECTS__
function _overwrite$1(tx) {
	return new $ZodCheckOverwrite$1({
		check: "overwrite",
		tx
	});
}
// @__NO_SIDE_EFFECTS__
function _normalize$1(form) {
	return /* @__PURE__ */ _overwrite$1((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim$1() {
	return /* @__PURE__ */ _overwrite$1((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase$1() {
	return /* @__PURE__ */ _overwrite$1((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase$1() {
	return /* @__PURE__ */ _overwrite$1((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify$1() {
	return /* @__PURE__ */ _overwrite$1((input) => slugify$1(input));
}
// @__NO_SIDE_EFFECTS__
function _array$1(Class, element, params) {
	return new Class({
		type: "array",
		element,
		...normalizeParams$1(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _refine$1(Class, fn, _params) {
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...normalizeParams$1(_params)
	});
}
// @__NO_SIDE_EFFECTS__
function _superRefine$1(fn, params) {
	const ch = /* @__PURE__ */ _check$1((payload) => {
		payload.addIssue = (issue) => {
			if (typeof issue === "string") payload.issues.push(issue$1(issue, payload.value, ch._zod.def));
			else {
				const _issue = issue;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = ch);
				_issue.continue ?? (_issue.continue = !ch._zod.def.abort);
				payload.issues.push(issue$1(_issue));
			}
		};
		return fn(payload.value, payload);
	}, params);
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _check$1(fn, params) {
	const ch = new $ZodCheck$1({
		check: "custom",
		...normalizeParams$1(params)
	});
	ch._zod.check = fn;
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _stringbool(Classes, _params) {
	const params = normalizeParams$1(_params);
	let truthyArray = params.truthy ?? [
		"true",
		"1",
		"yes",
		"on",
		"y",
		"enabled"
	];
	let falsyArray = params.falsy ?? [
		"false",
		"0",
		"no",
		"off",
		"n",
		"disabled"
	];
	if (params.case !== "sensitive") {
		truthyArray = truthyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
		falsyArray = falsyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
	}
	const truthySet = new Set(truthyArray);
	const falsySet = new Set(falsyArray);
	const _Codec = Classes.Codec ?? $ZodCodec;
	const _Boolean = Classes.Boolean ?? $ZodBoolean$1;
	const codec = new _Codec({
		type: "pipe",
		in: new (Classes.String ?? $ZodString$1)({
			type: "string",
			error: params.error
		}),
		out: new _Boolean({
			type: "boolean",
			error: params.error
		}),
		transform: ((input, payload) => {
			let data = input;
			if (params.case !== "sensitive") data = data.toLowerCase();
			if (truthySet.has(data)) return true;
			else if (falsySet.has(data)) return false;
			else {
				payload.issues.push({
					code: "invalid_value",
					expected: "stringbool",
					values: [...truthySet, ...falsySet],
					input: payload.value,
					inst: codec,
					continue: false
				});
				return {};
			}
		}),
		reverseTransform: ((input, _payload) => {
			if (input === true) return truthyArray[0] || "true";
			else return falsyArray[0] || "false";
		}),
		error: params.error
	});
	codec._zod.bag.truthy = truthyArray;
	codec._zod.bag.falsy = falsyArray;
	codec._zod.bag.case = params.case ?? "insensitive";
	return codec;
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps$1(target, ...sources) {
	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp$1(target, key, source[key]);
	return target;
}
function initializeContext$1(params) {
	let target = params?.target ?? "draft-2020-12";
	if (target === "draft-4") target = "draft-04";
	if (target === "draft-7") target = "draft-07";
	return {
		processors: params.processors ?? {},
		metadataRegistry: params?.metadata ?? globalRegistry$1,
		target,
		unrepresentable: params?.unrepresentable ?? "throw",
		override: params?.override ?? (() => {}),
		io: params?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: params?.cycles ?? "ref",
		reused: params?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: params?.external ?? void 0
	};
}
/**
* Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
* `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
* custom JSON Schema was written into `json`, in which case the caller must not write its own.
*/
function handleUnrepresentable$1(schema, ctx, json, params, message) {
	const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
		zodSchema: schema,
		path: params.path,
		message
	}) : ctx.unrepresentable;
	if (result === "any") return false;
	if (result === void 0 || result === "throw") throw new Error(message);
	Object.assign(json, result);
	return true;
}
function processSchema(schema, ctx, _params = {
	path: [],
	schemaPath: []
}) {
	var _a;
	const def = schema._zod.def;
	const seen = ctx.seen.get(schema);
	if (seen) {
		seen.count++;
		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
		return seen.schema;
	}
	const result = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: _params.path
	};
	ctx.seen.set(schema, result);
	ctx.sharedDefsExtractedFor = void 0;
	ctx.sharedEmitDoneFor = void 0;
	const overrideSchema = schema._zod.toJSONSchema?.();
	if (overrideSchema) result.schema = overrideSchema;
	else {
		const params = {
			..._params,
			schemaPath: [..._params.schemaPath, schema],
			path: _params.path
		};
		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
		else {
			const _json = result.schema;
			const processor = ctx.processors[def.type];
			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
			processor(schema, ctx, _json, params);
		}
		const parent = schema._zod.parent;
		if (parent) {
			if (!result.ref) result.ref = parent;
			processSchema(parent, ctx, params);
			ctx.seen.get(parent).isParent = true;
		}
	}
	const meta = ctx.metadataRegistry.get(schema);
	if (meta) assignProps$1(result.schema, meta);
	if (ctx.io === "input" && isTransforming$1(schema)) {
		delete result.schema.examples;
		delete result.schema.default;
	}
	if (ctx.io === "input" && "_prefault" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);
	delete result.schema._prefault;
	return ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment$1(segment) {
	return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs$1(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;
	const idToSchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.entries()) {
		const id = ctx.metadataRegistry.get(entry[0])?.id;
		if (id) {
			const existing = idToSchema.get(id);
			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			idToSchema.set(id, entry[0]);
		}
	}
	const makeURI = (entry) => {
		const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
		if (ctx.external) {
			const externalId = ctx.external.registry.get(entry[0])?.id;
			const uriGenerator = ctx.external.uri ?? ((id) => id);
			if (externalId) return { ref: uriGenerator(externalId) };
			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
			entry[1].defId = id;
			return {
				defId: id,
				ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment$1(id)}`
			};
		}
		const uriPrefix = `#`;
		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };
		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
		return {
			defId,
			ref: defUriPrefix + encodeJSONPointerSegment$1(defId)
		};
	};
	const extractToDef = (entry) => {
		if (entry[1].schema.$ref) return;
		const seen = entry[1];
		const { ref, defId } = makeURI(entry);
		seen.def = { ...seen.schema };
		if (defId) seen.defId = defId;
		const schema = seen.schema;
		for (const key in schema) delete schema[key];
		schema.$ref = ref;
	};
	if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (schema === entry[0]) {
			extractToDef(entry);
			continue;
		}
		if (ctx.external) {
			const ext = ctx.external.registry.get(entry[0])?.id;
			if (schema !== entry[0] && ext) {
				extractToDef(entry);
				continue;
			}
		}
		if (ctx.metadataRegistry.get(entry[0])?.id) {
			extractToDef(entry);
			continue;
		}
		if (seen.cycle) {
			extractToDef(entry);
			continue;
		}
		if (seen.count > 1) {
			if (ctx.reused === "ref") extractToDef(entry);
		}
	}
	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}
/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion$1(schema) {
	const options = schema.anyOf;
	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;
	const types = [];
	for (const option of options) {
		if (!option || typeof option !== "object") return;
		compactTypeUnion$1(option);
		const keys = Object.keys(option);
		if (keys.length !== 1 || keys[0] !== "type") return;
		const type = option.type;
		for (const member of Array.isArray(type) ? type : [type]) {
			if (typeof member !== "string") return;
			if (!types.includes(member)) types.push(member);
		}
	}
	delete schema.anyOf;
	schema.type = types.length === 1 ? types[0] : types;
}
/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
* an annotation like `description` — makes a member unfoldable, so a constraint this does not
* understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
var FOLDABLE_KEYS$1 = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]);
var UNION_KEYS$1 = ["oneOf", "anyOf"];
/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint$1(member) {
	const extra = member.additionalProperties;
	if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null) return null;
	return Object.keys(extra).length ? extra : null;
}
/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects$1(members) {
	const objects = [];
	for (const member of members) {
		if (typeof member !== "object" || member.type !== "object") return null;
		for (const key in member) if (!FOLDABLE_KEYS$1.has(key)) return null;
		objects.push(member);
	}
	const properties = {};
	const required = /* @__PURE__ */ new Set();
	for (const object of objects) {
		for (const key in object.properties) {
			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
			const parts = [];
			for (const other of objects) {
				const part = other.properties?.[key] ?? undeclaredConstraint$1(other);
				if (part === null || part === void 0) continue;
				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
			}
			assignProp$1(properties, key, parts.length === 1 ? parts[0] : foldObjects$1(parts) ?? { allOf: parts });
		}
		for (const key of object.required ?? []) required.add(key);
	}
	const folded = {
		type: "object",
		properties
	};
	if (required.size) folded.required = [...required];
	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;
	else {
		const constraints = [];
		for (const object of objects) {
			const constraint = undeclaredConstraint$1(object);
			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
		}
		if (constraints.length === 1) folded.additionalProperties = constraints[0];
		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };
	}
	return folded;
}
/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
* closed object members reject each other's keys and the schema validates nothing. Zod's parser
* pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
* *every* side rejects it — so the emitted schema has to pool them too, and folding the members
* into one object is the encoding that says so on every target.
*
* This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
* machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
* keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection$1(json) {
	const allOf = json.allOf;
	if (!Array.isArray(allOf) || allOf.length < 2) return;
	for (const key of FOLDABLE_KEYS$1) if (key in json) return;
	const unions = allOf.filter((m) => UNION_KEYS$1.some((k) => Array.isArray(m[k])));
	let folded = null;
	if (!unions.length) folded = foldObjects$1(allOf);
	else {
		const union = unions[0];
		const keyword = UNION_KEYS$1.find((k) => Array.isArray(union[k]));
		if (Object.keys(union).length !== 1) return;
		const rest = allOf.filter((m) => m !== union);
		const branches = union[keyword].map((branch) => foldObjects$1([...rest, branch]));
		if (branches.some((b) => !b)) return;
		folded = { [keyword]: branches };
	}
	if (!folded) return;
	delete json.allOf;
	assignProps$1(json, folded);
}
function finalize$1(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const flattenRef = (zodSchema) => {
		const seen = ctx.seen.get(zodSchema);
		if (seen.ref === null) return;
		const schema = seen.def ?? seen.schema;
		const _cached = { ...schema };
		const ref = seen.ref;
		seen.ref = null;
		if (ref) {
			flattenRef(ref);
			const refSeen = ctx.seen.get(ref);
			const refSchema = refSeen.schema;
			if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
				schema.allOf = schema.allOf ?? [];
				schema.allOf.push(refSchema);
			} else assignProps$1(schema, refSchema);
			assignProps$1(schema, _cached);
			if (zodSchema._zod.parent === ref) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (!(key in _cached)) delete schema[key];
			}
			if (refSchema.$ref && refSeen.def) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
			}
		}
		const parent = zodSchema._zod.parent;
		if (parent && parent !== ref) {
			flattenRef(parent);
			const parentSeen = ctx.seen.get(parent);
			if (parentSeen?.schema.$ref) {
				schema.$ref = parentSeen.schema.$ref;
				if (parentSeen.def) for (const key in schema) {
					if (key === "$ref" || key === "allOf") continue;
					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
				}
			}
		}
		ctx.override({
			zodSchema,
			jsonSchema: schema,
			path: seen.path ?? []
		});
	};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
		if (ctx.target !== "openapi-3.0") for (const entry of ctx.seen.entries()) compactTypeUnion$1(entry[1].def ?? entry[1].schema);
		for (const rewrite of ctx.deferred) rewrite();
		if (ctx.intersections.length) {
			const carriers = /* @__PURE__ */ new Map();
			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {
				const allOf = json?.allOf;
				if (!Array.isArray(allOf)) continue;
				const existing = carriers.get(allOf);
				if (existing) existing.push(json);
				else carriers.set(allOf, [json]);
			}
			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection$1(json);
		}
	}
	const result = {};
	if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
	else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
	else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
	else if (ctx.target === "openapi-3.0") {}
	if (ctx.external?.uri) {
		const id = ctx.external.registry.get(schema)?.id;
		if (!id) throw new Error("Schema is missing an `id` property");
		result.$id = ctx.external.uri(id);
	}
	assignProps$1(result, root.defId ? root.schema : root.def ?? root.schema);
	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
	const defs = ctx.external?.defs ?? {};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.def && seen.defId) {
			if (seen.def.id === seen.defId) delete seen.def.id;
			assignProp$1(defs, seen.defId, seen.def);
		}
	}
	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;
	if (ctx.external) {} else if (Object.keys(defs).length > 0) {
		if (ctx.target === "draft-2020-12") result.$defs = defs;
		else result.definitions = defs;
	}
	try {
		const finalized = JSON.parse(JSON.stringify(result));
		Object.defineProperty(finalized, "~standard", {
			value: {
				...schema["~standard"],
				jsonSchema: {
					input: createStandardJSONSchemaMethod$1(schema, "input", ctx.processors),
					output: createStandardJSONSchemaMethod$1(schema, "output", ctx.processors)
				}
			},
			enumerable: false,
			writable: false
		});
		return finalized;
	} catch (_err) {
		throw new Error("Error converting schema to JSON.");
	}
}
function isTransforming$1(_schema, _ctx) {
	const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
	if (ctx.seen.has(_schema)) return false;
	ctx.seen.add(_schema);
	const def = _schema._zod.def;
	if (def.type === "transform") return true;
	if (def.type === "array") return isTransforming$1(def.element, ctx);
	if (def.type === "set") return isTransforming$1(def.valueType, ctx);
	if (def.type === "lazy") return isTransforming$1(def.getter(), ctx);
	if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") return isTransforming$1(def.innerType, ctx);
	if (def.type === "intersection") return isTransforming$1(def.left, ctx) || isTransforming$1(def.right, ctx);
	if (def.type === "record" || def.type === "map") return isTransforming$1(def.keyType, ctx) || isTransforming$1(def.valueType, ctx);
	if (def.type === "pipe") {
		if (_schema._zod.traits.has("$ZodCodec")) return true;
		return isTransforming$1(def.in, ctx) || isTransforming$1(def.out, ctx);
	}
	if (def.type === "object") {
		for (const key in def.shape) if (isTransforming$1(def.shape[key], ctx)) return true;
		return false;
	}
	if (def.type === "union") {
		for (const option of def.options) if (isTransforming$1(option, ctx)) return true;
		return false;
	}
	if (def.type === "tuple") {
		for (const item of def.items) if (isTransforming$1(item, ctx)) return true;
		if (def.rest && isTransforming$1(def.rest, ctx)) return true;
		return false;
	}
	return false;
}
/**
* Creates a toJSONSchema method for a schema instance.
* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
*/
var createToJSONSchemaMethod$1 = (schema, processors = {}) => (params) => {
	const ctx = initializeContext$1({
		...params,
		processors
	});
	processSchema(schema, ctx);
	extractDefs$1(ctx, schema);
	return finalize$1(ctx, schema);
};
var createStandardJSONSchemaMethod$1 = (schema, io, processors = {}) => (params) => {
	const { libraryOptions, target } = params ?? {};
	const ctx = initializeContext$1({
		...libraryOptions ?? {},
		target,
		io,
		processors
	});
	processSchema(schema, ctx);
	extractDefs$1(ctx, schema);
	return finalize$1(ctx, schema);
};
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
	if (agg[key] === void 0 || value > agg[key]) agg[key] = value;
};
var narrowMax = (agg, key, value) => {
	if (agg[key] === void 0 || value < agg[key]) agg[key] = value;
};
var narrowBoth = (agg, value) => {
	narrowMin(agg, "minimum", value);
	narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
	agg.multipleOf ?? (agg.multipleOf = []);
	if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
	agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
	agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
	agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
	agg.format = format;
	if (format.includes("int")) agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
	setFormat(agg, def.format);
	const [minimum, maximum] = ranges[def.format];
	narrowMin(agg, "minimum", minimum);
	narrowMax(agg, "maximum", maximum);
};
var contributors = {
	greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
	less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
	multiple_of: (agg, def) => addDivisor(agg, def.value),
	number_format: formatContributor(NUMBER_FORMAT_RANGES$1),
	bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
	min_length: minContributor,
	max_length: maxContributor,
	length_equals: (agg, def) => narrowBoth(agg, def.length),
	min_size: minContributor,
	max_size: maxContributor,
	size_equals: (agg, def) => narrowBoth(agg, def.size),
	string_format: (agg, def) => {
		setFormat(agg, def.format);
		if (def.pattern) addPattern(agg, def.pattern);
		if (def.format === "base64" || def.format === "base64url") agg.contentEncoding = def.format;
		if (def.local || def.precision === -1) agg.laxFormat = true;
	},
	mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
	const agg = {};
	const def = schema._zod.def;
	const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
	for (const ch of list) contributors[ch._zod.def.check]?.(agg, ch._zod.def);
	const bag = schema._zod.bag;
	if (bag.minimum !== void 0) narrowMin(agg, "minimum", bag.minimum);
	if (bag.exclusiveMinimum !== void 0) narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
	if (bag.maximum !== void 0) narrowMax(agg, "maximum", bag.maximum);
	if (bag.exclusiveMaximum !== void 0) narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
	if (bag.multipleOf !== void 0) addDivisor(agg, bag.multipleOf);
	if (bag.format !== void 0) {
		agg.format ?? (agg.format = bag.format);
		if (bag.format.includes("int")) agg.isInt = true;
	}
	if (bag.mime) intersectMime(agg, bag.mime);
	for (const pattern of bag.patterns ?? []) addPattern(agg, pattern);
	return agg;
}
var formatMap$1 = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
};
var exactPatterns = /* @__PURE__ */ new Map([[base64Charset, base64$1], [base64urlCharset, base64url$1]]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor$1 = (schema, ctx, _json, _params) => {
	const json = _json;
	json.type = "string";
	const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minLength = minimum;
	if (typeof maximum === "number") json.maxLength = maximum;
	if (format) {
		json.format = formatMap$1[format] ?? format;
		if (json.format === "") delete json.format;
		if (format === "time" || laxFormat) delete json.format;
	}
	if (contentEncoding) json.contentEncoding = contentEncoding;
	if (patterns && patterns.size > 0) {
		const patternList = [...patterns].map(exactPattern);
		if (patternList.length === 1) json.pattern = patternList[0].source;
		else if (patternList.length > 1) json.allOf = [...patternList.map((regex) => ({
			...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: regex.source
		}))];
	}
};
var numberProcessor$1 = (schema, ctx, _json, params) => {
	const json = _json;
	const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
	json.type = isInt ? "integer" : "number";
	const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
	const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
	const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
	if (exMin) {
		if (legacy) {
			json.minimum = exclusiveMinimum;
			json.exclusiveMinimum = true;
		} else json.exclusiveMinimum = exclusiveMinimum;
	} else if (typeof minimum === "number") json.minimum = minimum;
	if (exMax) {
		if (legacy) {
			json.maximum = exclusiveMaximum;
			json.exclusiveMaximum = true;
		} else json.exclusiveMaximum = exclusiveMaximum;
	} else if (typeof maximum === "number") json.maximum = maximum;
	if (multipleOf) {
		const divisors = /* @__PURE__ */ new Set();
		for (const divisor of multipleOf) if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));
		else handleUnrepresentable$1(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
		const [first, ...rest] = divisors;
		if (first !== void 0) json.multipleOf = first;
		if (rest.length) json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
	}
};
var booleanProcessor$1 = (_schema, _ctx, json, _params) => {
	json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
	if (ctx.target === "openapi-3.0") {
		json.type = "string";
		json.nullable = true;
		json.enum = [null];
	} else json.type = "null";
};
var undefinedProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable$1(schema, ctx, json, params, "Undefined cannot be represented in JSON Schema");
};
var neverProcessor$1 = (_schema, _ctx, json, _params) => {
	json.not = {};
};
var enumProcessor$1 = (schema, _ctx, json, _params) => {
	const def = schema._zod.def;
	const values = getEnumValues$1(def.entries);
	if (values.length === 0) {
		json.not = {};
		return;
	}
	if (values.every((v) => typeof v === "number")) json.type = "number";
	if (values.every((v) => typeof v === "string")) json.type = "string";
	json.enum = values;
};
var literalProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	if (def.values.length === 0) {
		json.not = {};
		return;
	}
	const vals = [];
	for (const val of def.values) if (val === void 0) {
		if (handleUnrepresentable$1(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof val === "bigint") {
		if (handleUnrepresentable$1(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema")) return;
		vals.push(Number(val));
	} else vals.push(val);
	if (vals.length === 0) {} else if (vals.length === 1) {
		const val = vals[0];
		json.type = val === null ? "null" : typeof val;
		if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") json.enum = [val];
		else json.const = val;
	} else {
		if (vals.every((v) => typeof v === "number")) json.type = "number";
		if (vals.every((v) => typeof v === "string")) json.type = "string";
		if (vals.every((v) => typeof v === "boolean")) json.type = "boolean";
		if (vals.every((v) => v === null)) json.type = "null";
		json.enum = vals;
	}
};
var customProcessor$1 = (schema, ctx, json, params) => {
	handleUnrepresentable$1(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor$1 = (schema, ctx, json, params) => {
	handleUnrepresentable$1(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor$1 = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
	json.type = "array";
	json.items = processSchema(def.element, ctx, {
		...params,
		path: [...params.path, "items"]
	});
};
function inputOptin$1(schema) {
	const def = schema._zod.def;
	if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) return inputOptin$1(def.out);
	if (def.type === "catch") return inputOptin$1(def.innerType);
	return schema._zod.optin;
}
var objectProcessor$1 = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const shape = def.shape;
	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable$1(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) return;
	json.type = "object";
	json.properties = {};
	for (const key in shape) assignProp$1(json.properties, key, processSchema(shape[key], ctx, {
		...params,
		path: [
			...params.path,
			"properties",
			key
		]
	}));
	const requiredKeys = [];
	for (const key of Object.keys(shape)) {
		const field = def.shape[key];
		if (ctx.io === "input" ? inputOptin$1(field) === void 0 : field._zod.optout === void 0) requiredKeys.push(key);
	}
	if (requiredKeys.length > 0) json.required = requiredKeys;
	if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
	else if (!def.catchall) {
		if (ctx.io === "output") json.additionalProperties = false;
	} else if (def.catchall) json.additionalProperties = processSchema(def.catchall, ctx, {
		...params,
		path: [...params.path, "additionalProperties"]
	});
};
var unionProcessor$1 = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const isExclusive = def.inclusive === false;
	const options = def.options.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			isExclusive ? "oneOf" : "anyOf",
			i
		]
	}));
	if (isExclusive) json.oneOf = options;
	else json.anyOf = options;
};
var intersectionProcessor$1 = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const a = processSchema(def.left, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			0
		]
	});
	const b = processSchema(def.right, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			1
		]
	});
	const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
	json.allOf = allOf;
	ctx.intersections.push(allOf);
};
var tupleProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "array";
	const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
	const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
	const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			prefixPath,
			i
		]
	}));
	const rest = def.rest ? processSchema(def.rest, ctx, {
		...params,
		path: [
			...params.path,
			restPath,
			...ctx.target === "openapi-3.0" ? [def.items.length] : []
		]
	}) : null;
	let minItems = def.items.length;
	while (minItems > 0) {
		const item = def.items[minItems - 1];
		if (!(ctx.io === "input" ? inputOptin$1(item) !== void 0 : item._zod.optout === "optional")) break;
		minItems--;
	}
	const maxItems = def.items.length;
	const isClosed = !def.rest;
	if (ctx.target === "draft-2020-12") {
		json.prefixItems = prefixItems;
		if (isClosed) json.items = false;
		else if (rest) json.items = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else if (ctx.target === "openapi-3.0") {
		json.items = { anyOf: prefixItems };
		if (rest) json.items.anyOf.push(rest);
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else {
		json.items = prefixItems;
		if (isClosed) json.additionalItems = false;
		else if (rest) json.additionalItems = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	}
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
};
/** JSON object keys are always strings, so a numeric record key schema is re-expressed over the
* numeric-string form the record parser matches. Deferred to `finalize`, after the flatten: a key
* behind a wrapper only carries its own `type` before then, and a union key only has its branches.
*
* A numeric bound cannot apply to a property name, so `minimum` and its siblings are dropped rather
* than carried over: keeping them beside `type: "string"` reproduces the match-nothing schema this
* exists to fix. A key that carries one therefore emits wider than the record parses — `z.record(z.number().min(5), V)`
* accepts `"3"` — which is the deliberate trade, since throwing on it would reject an ordinary schema
* outright. */
function stringifyKeyNames$1(bySchema, json, visited) {
	if (json.$ref) {
		if (visited.has(json)) return json;
		visited.add(json);
		const def = bySchema.get(json)?.def;
		if (!def) return json;
		const inlined = stringifyKeyNames$1(bySchema, def, visited);
		return inlined === def ? json : inlined;
	}
	for (const keyword of ["anyOf", "oneOf"]) {
		const branches = json[keyword];
		if (!Array.isArray(branches)) continue;
		const mapped = branches.map((branch) => stringifyKeyNames$1(bySchema, branch, visited));
		if (mapped.some((branch, i) => branch !== branches[i])) json = {
			...json,
			[keyword]: mapped
		};
	}
	const types = Array.isArray(json.type) ? json.type : [json.type];
	const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
	const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
	if (!numericType && !values?.some((v) => typeof v === "number")) return json;
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
	if (rest.enum) rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
	else if (typeof rest.const === "number") rest.const = String(rest.const);
	if (!numericType) return rest;
	rest.type = "string";
	if (!values) rest.pattern = (types.includes("number") ? number$4 : integer$1).source;
	return rest;
}
/** Every record of one conversion, so the carriers are found in a single pass rather than once per record. */
var pendingRecords$1 = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames$1(ctx) {
	const bySchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.values()) if (entry.def && !bySchema.has(entry.schema)) bySchema.set(entry.schema, entry);
	const rewrites = /* @__PURE__ */ new Map();
	for (const record of pendingRecords$1.get(ctx) ?? []) {
		const seen = ctx.seen.get(record);
		const names = (seen?.def ?? seen?.schema)?.propertyNames;
		if (!names || names === true || rewrites.has(names)) continue;
		const rewritten = stringifyKeyNames$1(bySchema, names, /* @__PURE__ */ new Set());
		if (rewritten !== names) rewrites.set(names, rewritten);
	}
	if (!rewrites.size) return;
	for (const entry of ctx.seen.values()) for (const carrier of [entry.schema, entry.def]) {
		const rewritten = carrier && rewrites.get(carrier.propertyNames);
		if (rewritten) carrier.propertyNames = rewritten;
	}
}
var recordProcessor$1 = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "object";
	const keyType = def.keyType;
	const patterns = aggregateChecks(keyType).patterns;
	if (def.mode === "loose" && patterns && patterns.size > 0) {
		const valueSchema = processSchema(def.valueType, ctx, {
			...params,
			path: [
				...params.path,
				"patternProperties",
				"*"
			]
		});
		json.patternProperties = {};
		for (const pattern of patterns) assignProp$1(json.patternProperties, exactPattern(pattern).source, valueSchema);
	} else {
		if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
			json.propertyNames = processSchema(def.keyType, ctx, {
				...params,
				path: [...params.path, "propertyNames"]
			});
			let pending = pendingRecords$1.get(ctx);
			if (!pending) {
				pending = [];
				pendingRecords$1.set(ctx, pending);
				ctx.deferred.push(() => rewriteKeyNames$1(ctx));
			}
			pending.push(schema);
		}
		json.additionalProperties = processSchema(def.valueType, ctx, {
			...params,
			path: [...params.path, "additionalProperties"]
		});
	}
	const keyValues = keyType._zod.values;
	const omittableOnInput = ctx.io === "input" && inputOptin$1(def.valueType) !== void 0;
	if (keyValues && !def.partial && !omittableOnInput) {
		const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
		if (validKeyValues.length > 0) json.required = validKeyValues.map(String);
	}
};
var nullableProcessor$1 = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const inner = processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	if (ctx.target === "openapi-3.0") {
		seen.ref = def.innerType;
		json.nullable = true;
	} else json.anyOf = [inner, { type: "null" }];
};
var nonoptionalProcessor$1 = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
* A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
* unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
var UNREPRESENTABLE_DEFAULT$1 = Symbol();
function serializeDefaultValue$1(value, schema, ctx, json, params) {
	let unrepresentable = false;
	const serialized = JSON.stringify(value, (_, val) => {
		if (typeof val !== "bigint") return val;
		unrepresentable = true;
		return null;
	});
	if (!unrepresentable) return JSON.parse(serialized);
	handleUnrepresentable$1(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
	return UNREPRESENTABLE_DEFAULT$1;
}
var defaultProcessor$1 = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	const value = serializeDefaultValue$1(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT$1) json.default = value;
};
var prefaultProcessor$1 = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	if (ctx.io !== "input") return;
	const value = serializeDefaultValue$1(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT$1) json._prefault = value;
};
var catchProcessor$1 = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	let catchValue;
	try {
		catchValue = def.catchValue(void 0);
	} catch {
		handleUnrepresentable$1(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	json.default = catchValue;
};
var pipeProcessor$1 = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	const inIsTransform = def.in._zod.traits.has("$ZodTransform");
	const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
var readonlyProcessor$1 = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	json.readOnly = true;
};
var optionalProcessor$1 = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
	const innerType = schema._zod.innerType;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos$1 = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod$1(proto, key, make) {
	Object.defineProperty(proto, key, {
		configurable: true,
		enumerable: false,
		get() {
			const value = make(this);
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
			return value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
		}
	});
}
var initializer$2 = (inst, issues) => {
	$ZodError$1.init(inst, issues);
	inst.name = "ZodError";
	const proto = Object.getPrototypeOf(inst);
	if (_installedErrorProtos$1.has(proto)) return;
	_installedErrorProtos$1.add(proto);
	_lazyMethod$1(proto, "format", (self) => (mapper) => formatError$1(self, mapper));
	_lazyMethod$1(proto, "flatten", (self) => (mapper) => flattenError$1(self, mapper));
	_lazyMethod$1(proto, "addIssue", (self) => (issue) => {
		self.issues.push(issue);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer$1, 2);
	});
	_lazyMethod$1(proto, "addIssues", (self) => (issues) => {
		self.issues.push(...issues);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer$1, 2);
	});
	Object.defineProperty(proto, "isEmpty", {
		configurable: true,
		enumerable: false,
		get() {
			return this.issues.length === 0;
		}
	});
};
var ZodRealError$1 = /*@__PURE__*/ $constructor$1("ZodError", initializer$2, void 0, { Parent: Error });
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/parse.js
var parse$1 = /* @__PURE__ */ _parse$1(ZodRealError$1);
var parseAsync$1 = /* @__PURE__ */ _parseAsync$1(ZodRealError$1);
var safeParse$2 = /* @__PURE__ */ _safeParse$1(ZodRealError$1);
var safeParseAsync$2 = /* @__PURE__ */ _safeParseAsync$1(ZodRealError$1);
var encode$1 = /* @__PURE__ */ _encode$1(ZodRealError$1);
var decode$1 = /* @__PURE__ */ _decode$1(ZodRealError$1);
var encodeAsync$1 = /* @__PURE__ */ _encodeAsync$1(ZodRealError$1);
var decodeAsync$1 = /* @__PURE__ */ _decodeAsync$1(ZodRealError$1);
var safeEncode$1 = /* @__PURE__ */ _safeEncode$1(ZodRealError$1);
var safeDecode$1 = /* @__PURE__ */ _safeDecode$1(ZodRealError$1);
var safeEncodeAsync$1 = /* @__PURE__ */ _safeEncodeAsync$1(ZodRealError$1);
var safeDecodeAsync$1 = /* @__PURE__ */ _safeDecodeAsync$1(ZodRealError$1);
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale$1() {
	if (!globalConfig$1.localeError) config$1(en_default$1());
}
function _ensureDefaultMemoizer$1() {
	if (!globalConfig$1.memoizer) config$1({ memoizer: memoizer$1() });
}
var ZodType$1 = /*@__PURE__*/ $constructor$1("ZodType", (inst, def) => {
	_ensureDefaultLocale$1();
	$ZodType$1.init(inst, def);
	inst.def = def;
	inst.type = def.type;
	return inst;
}, {
	check(...chks) {
		const def = this.def;
		return this.clone(mergeDefs$1(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
			check: ch,
			def: { check: "custom" },
			onattach: []
		} } : ch)] }), { parent: true });
	},
	with(...chks) {
		return this.check(...chks);
	},
	clone(def, params) {
		return clone$1(this, def, params);
	},
	brand() {
		return this;
	},
	register(reg, meta) {
		reg.add(this, meta);
		return this;
	},
	refine(check, params) {
		return this.check(refine$1(check, params));
	},
	superRefine(refinement, params) {
		return this.check(superRefine$1(refinement, params));
	},
	overwrite(fn) {
		return this.check(/* @__PURE__ */ _overwrite$1(fn));
	},
	optional() {
		return optional$1(this);
	},
	exactOptional() {
		return exactOptional$1(this);
	},
	nullable() {
		return nullable$1(this);
	},
	nullish() {
		return optional$1(nullable$1(this));
	},
	nonoptional(params) {
		return nonoptional$1(this, params);
	},
	array() {
		return array$1(this);
	},
	or(arg) {
		return union$1([this, arg]);
	},
	and(arg) {
		return intersection$1(this, arg);
	},
	transform(tx) {
		return pipe$1(this, transform$1(tx));
	},
	default(d) {
		return _default$1(this, d);
	},
	prefault(d) {
		return prefault$1(this, d);
	},
	catch(params) {
		return _catch$1(this, params);
	},
	pipe(target) {
		return pipe$1(this, target);
	},
	readonly() {
		return readonly$1(this);
	},
	describe(description) {
		const cl = this.clone();
		globalRegistry$1.add(cl, { description });
		return cl;
	},
	meta(...args) {
		if (args.length === 0) return globalRegistry$1.get(this);
		const cl = this.clone();
		globalRegistry$1.add(cl, args[0]);
		return cl;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(fn, ...args) {
		return args.length === 0 ? fn(this) : fn(this, ...args);
	},
	get "~standard"() {
		return hide$1(this, "~standard", {
			...standardProps$1(this),
			jsonSchema: {
				input: createStandardJSONSchemaMethod$1(this, "input"),
				output: createStandardJSONSchemaMethod$1(this, "output")
			}
		});
	},
	set "~standard"(value) {
		own$1(this, "~standard", value);
	},
	parse: function _parse(data, params) {
		return parse$1(this, data, params, { callee: _parse });
	},
	parseAsync: async function _parseAsync(data, params) {
		return await parseAsync$1(this, data, params, { callee: _parseAsync });
	},
	safeParse(data, params) {
		return safeParse$2(this, data, params);
	},
	async safeParseAsync(data, params) {
		return safeParseAsync$2(this, data, params);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(value) {
		own$1(this, "spa", value);
	},
	validate(data, params) {
		return validate(this, data, params);
	},
	validateAsync(data, params) {
		return validateAsync$1(this, data, params);
	},
	encode: function _encode(data, params) {
		return encode$1(this, data, params, { callee: _encode });
	},
	decode: function _decode(data, params) {
		return decode$1(this, data, params, { callee: _decode });
	},
	encodeAsync: async function _encodeAsync(data, params) {
		return await encodeAsync$1(this, data, params, { callee: _encodeAsync });
	},
	decodeAsync: async function _decodeAsync(data, params) {
		return await decodeAsync$1(this, data, params, { callee: _decodeAsync });
	},
	safeEncode(data, params) {
		return safeEncode$1(this, data, params);
	},
	safeDecode(data, params) {
		return safeDecode$1(this, data, params);
	},
	async safeEncodeAsync(data, params) {
		return safeEncodeAsync$1(this, data, params);
	},
	async safeDecodeAsync(data, params) {
		return safeDecodeAsync$1(this, data, params);
	},
	toJSONSchema(params) {
		return createToJSONSchemaMethod$1(this, {})(params);
	},
	get description() {
		return globalRegistry$1.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
});
/** @internal */
var _ZodString$1 = /*@__PURE__*/ $constructor$1("_ZodString", (inst, def) => {
	$ZodString$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor$1(inst, ctx, json, params);
}, /*@__PURE__*/ derived({
	format: (inst) => aggregateChecks(inst).format ?? null,
	minLength: (inst) => aggregateChecks(inst).minimum ?? null,
	maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
	regex(...args) {
		return this.check(/* @__PURE__ */ _regex$1(...args));
	},
	includes(...args) {
		return this.check(/* @__PURE__ */ _includes$1(...args));
	},
	startsWith(...args) {
		return this.check(/* @__PURE__ */ _startsWith$1(...args));
	},
	endsWith(...args) {
		return this.check(/* @__PURE__ */ _endsWith$1(...args));
	},
	min(...args) {
		return this.check(/* @__PURE__ */ _minLength$1(...args));
	},
	max(...args) {
		return this.check(/* @__PURE__ */ _maxLength$1(...args));
	},
	length(...args) {
		return this.check(/* @__PURE__ */ _length$1(...args));
	},
	nonempty(...args) {
		return this.check(/* @__PURE__ */ _minLength$1(1, ...args));
	},
	lowercase(params) {
		return this.check(/* @__PURE__ */ _lowercase$1(params));
	},
	uppercase(params) {
		return this.check(/* @__PURE__ */ _uppercase$1(params));
	},
	trim() {
		return this.check(/* @__PURE__ */ _trim$1());
	},
	normalize(...args) {
		return this.check(/* @__PURE__ */ _normalize$1(...args));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ _toLowerCase$1());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ _toUpperCase$1());
	},
	slugify() {
		return this.check(/* @__PURE__ */ _slugify$1());
	}
}));
var ZodString$1 = /*@__PURE__*/ $constructor$1("ZodString", (inst, def) => {
	$ZodString$1.init(inst, def);
	_ZodString$1.init(inst, def);
}, {
	email(params) {
		return this.check(/* @__PURE__ */ _email$1(ZodEmail$1, params));
	},
	url(params) {
		return this.check(/* @__PURE__ */ _url$1(ZodURL$1, params));
	},
	jwt(params) {
		return this.check(/* @__PURE__ */ _jwt$1(ZodJWT$1, params));
	},
	emoji(params) {
		return this.check(/* @__PURE__ */ _emoji$2(ZodEmoji$1, params));
	},
	guid(params) {
		return this.check(/* @__PURE__ */ _guid$1(ZodGUID$1, params));
	},
	uuid(params) {
		return this.check(/* @__PURE__ */ _uuid$1(ZodUUID$1, params));
	},
	uuidv4(params) {
		return this.check(/* @__PURE__ */ _uuidv4$1(ZodUUID$1, params));
	},
	uuidv6(params) {
		return this.check(/* @__PURE__ */ _uuidv6$1(ZodUUID$1, params));
	},
	uuidv7(params) {
		return this.check(/* @__PURE__ */ _uuidv7$1(ZodUUID$1, params));
	},
	nanoid(params) {
		return this.check(/* @__PURE__ */ _nanoid$1(ZodNanoID$1, params));
	},
	cuid(params) {
		return this.check(/* @__PURE__ */ _cuid$1(ZodCUID$1, params));
	},
	cuid2(params) {
		return this.check(/* @__PURE__ */ _cuid2$1(ZodCUID2$1, params));
	},
	ulid(params) {
		return this.check(/* @__PURE__ */ _ulid$1(ZodULID$1, params));
	},
	base64(params) {
		return this.check(/* @__PURE__ */ _base64$1(ZodBase64$1, params));
	},
	base64url(params) {
		return this.check(/* @__PURE__ */ _base64url$1(ZodBase64URL$1, params));
	},
	xid(params) {
		return this.check(/* @__PURE__ */ _xid$1(ZodXID$1, params));
	},
	ksuid(params) {
		return this.check(/* @__PURE__ */ _ksuid$1(ZodKSUID$1, params));
	},
	ipv4(params) {
		return this.check(/* @__PURE__ */ _ipv4$1(ZodIPv4$1, params));
	},
	ipv6(params) {
		return this.check(/* @__PURE__ */ _ipv6$1(ZodIPv6$1, params));
	},
	cidrv4(params) {
		return this.check(/* @__PURE__ */ _cidrv4$1(ZodCIDRv4$1, params));
	},
	cidrv6(params) {
		return this.check(/* @__PURE__ */ _cidrv6$1(ZodCIDRv6$1, params));
	},
	e164(params) {
		return this.check(/* @__PURE__ */ _e164$1(ZodE164$1, params));
	},
	datetime(params) {
		return this.check(/* @__PURE__ */ _isoDateTime$1(ZodISODateTime$1, params));
	},
	date(params) {
		return this.check(/* @__PURE__ */ _isoDate$1(ZodISODate$1, params));
	},
	time(params) {
		return this.check(/* @__PURE__ */ _isoTime$1(ZodISOTime$1, params));
	},
	duration(params) {
		return this.check(/* @__PURE__ */ _isoDuration$1(ZodISODuration$1, params));
	}
});
function string$2(params) {
	return /* @__PURE__ */ _string$1(ZodString$1, params);
}
var ZodStringFormat$1 = /*@__PURE__*/ $constructor$1("ZodStringFormat", (inst, def) => {
	$ZodStringFormat$1.init(inst, def);
	_ZodString$1.init(inst, def);
});
var ZodISODateTime$1 = /*@__PURE__*/ $constructor$1("ZodISODateTime", (inst, def) => {
	$ZodISODateTime$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodISODate$1 = /*@__PURE__*/ $constructor$1("ZodISODate", (inst, def) => {
	$ZodISODate$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodISOTime$1 = /*@__PURE__*/ $constructor$1("ZodISOTime", (inst, def) => {
	$ZodISOTime$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodISODuration$1 = /*@__PURE__*/ $constructor$1("ZodISODuration", (inst, def) => {
	$ZodISODuration$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodEmail$1 = /*@__PURE__*/ $constructor$1("ZodEmail", (inst, def) => {
	$ZodEmail$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodGUID$1 = /*@__PURE__*/ $constructor$1("ZodGUID", (inst, def) => {
	$ZodGUID$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodUUID$1 = /*@__PURE__*/ $constructor$1("ZodUUID", (inst, def) => {
	$ZodUUID$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodURL$1 = /*@__PURE__*/ $constructor$1("ZodURL", (inst, def) => {
	$ZodURL$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
function url(params) {
	return /* @__PURE__ */ _url$1(ZodURL$1, params);
}
var ZodEmoji$1 = /*@__PURE__*/ $constructor$1("ZodEmoji", (inst, def) => {
	$ZodEmoji$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodNanoID$1 = /*@__PURE__*/ $constructor$1("ZodNanoID", (inst, def) => {
	$ZodNanoID$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var ZodCUID$1 = /*@__PURE__*/ $constructor$1("ZodCUID", (inst, def) => {
	$ZodCUID$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodCUID2$1 = /*@__PURE__*/ $constructor$1("ZodCUID2", (inst, def) => {
	$ZodCUID2$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodULID$1 = /*@__PURE__*/ $constructor$1("ZodULID", (inst, def) => {
	$ZodULID$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodXID$1 = /*@__PURE__*/ $constructor$1("ZodXID", (inst, def) => {
	$ZodXID$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodKSUID$1 = /*@__PURE__*/ $constructor$1("ZodKSUID", (inst, def) => {
	$ZodKSUID$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodIPv4$1 = /*@__PURE__*/ $constructor$1("ZodIPv4", (inst, def) => {
	$ZodIPv4$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodIPv6$1 = /*@__PURE__*/ $constructor$1("ZodIPv6", (inst, def) => {
	$ZodIPv6$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodCIDRv4$1 = /*@__PURE__*/ $constructor$1("ZodCIDRv4", (inst, def) => {
	$ZodCIDRv4$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodCIDRv6$1 = /*@__PURE__*/ $constructor$1("ZodCIDRv6", (inst, def) => {
	$ZodCIDRv6$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodBase64$1 = /*@__PURE__*/ $constructor$1("ZodBase64", (inst, def) => {
	$ZodBase64$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodBase64URL$1 = /*@__PURE__*/ $constructor$1("ZodBase64URL", (inst, def) => {
	$ZodBase64URL$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodE164$1 = /*@__PURE__*/ $constructor$1("ZodE164", (inst, def) => {
	$ZodE164$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodJWT$1 = /*@__PURE__*/ $constructor$1("ZodJWT", (inst, def) => {
	$ZodJWT$1.init(inst, def);
	ZodStringFormat$1.init(inst, def);
});
var ZodNumber$1 = /*@__PURE__*/ $constructor$1("ZodNumber", (inst, def) => {
	$ZodNumber$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor$1(inst, ctx, json, params);
	inst.isFinite = true;
}, /*@__PURE__*/ derived({
	minValue: (inst) => {
		const { minimum, exclusiveMinimum } = aggregateChecks(inst);
		return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
	},
	maxValue: (inst) => {
		const { maximum, exclusiveMaximum } = aggregateChecks(inst);
		return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
	},
	isInt: (inst) => {
		const { isInt, multipleOf } = aggregateChecks(inst);
		return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
	},
	format: (inst) => aggregateChecks(inst).format ?? null
}, {
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt$1(value, params));
	},
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte$1(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte$1(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt$1(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte$1(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte$1(value, params));
	},
	int(params) {
		return this.check(int$1(params));
	},
	safe(params) {
		return this.check(int$1(params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt$1(0, params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte$1(0, params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt$1(0, params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte$1(0, params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf$1(value, params));
	},
	step(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf$1(value, params));
	},
	finite() {
		return this;
	}
}));
function number$3(params) {
	return /* @__PURE__ */ _number$1(ZodNumber$1, params);
}
var ZodNumberFormat$1 = /*@__PURE__*/ $constructor$1("ZodNumberFormat", (inst, def) => {
	$ZodNumberFormat$1.init(inst, def);
	ZodNumber$1.init(inst, def);
});
function int$1(params) {
	return /* @__PURE__ */ _int$1(ZodNumberFormat$1, params);
}
var ZodBoolean$1 = /*@__PURE__*/ $constructor$1("ZodBoolean", (inst, def) => {
	$ZodBoolean$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor$1(inst, ctx, json, params);
});
function boolean$2(params) {
	return /* @__PURE__ */ _boolean$1(ZodBoolean$1, params);
}
var ZodUndefined = /*@__PURE__*/ $constructor$1("ZodUndefined", (inst, def) => {
	$ZodUndefined.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => undefinedProcessor(inst, ctx, json, params);
});
function _undefined(params) {
	return /* @__PURE__ */ _undefined$1(ZodUndefined, params);
}
var ZodNull = /*@__PURE__*/ $constructor$1("ZodNull", (inst, def) => {
	$ZodNull.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null(params) {
	return /* @__PURE__ */ _null$1(ZodNull, params);
}
var ZodUnknown$1 = /*@__PURE__*/ $constructor$1("ZodUnknown", (inst, def) => {
	$ZodUnknown$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => void 0;
});
function unknown$1() {
	return /* @__PURE__ */ _unknown$1(ZodUnknown$1);
}
var ZodNever$1 = /*@__PURE__*/ $constructor$1("ZodNever", (inst, def) => {
	$ZodNever$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor$1(inst, ctx, json, params);
});
function never$1(params) {
	return /* @__PURE__ */ _never$1(ZodNever$1, params);
}
var ZodArray$1 = /*@__PURE__*/ $constructor$1("ZodArray", (inst, def) => {
	_ensureDefaultMemoizer$1();
	$ZodArray$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor$1(inst, ctx, json, params);
	inst.element = def.element;
}, {
	min(n, params) {
		return this.check(/* @__PURE__ */ _minLength$1(n, params));
	},
	nonempty(params) {
		return this.check(/* @__PURE__ */ _minLength$1(1, params));
	},
	max(n, params) {
		return this.check(/* @__PURE__ */ _maxLength$1(n, params));
	},
	length(n, params) {
		return this.check(/* @__PURE__ */ _length$1(n, params));
	},
	unwrap() {
		return this.element;
	}
});
function array$1(element, params) {
	return /* @__PURE__ */ _array$1(ZodArray$1, element, params);
}
var ZodObject$1 = /*@__PURE__*/ $constructor$1("ZodObject", (inst, def) => {
	_ensureDefaultMemoizer$1();
	$ZodObjectJIT$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor$1(inst, ctx, json, params);
	installLazyProp$1(inst, "shape", (self) => self._zod.def.shape, false);
}, {
	keyof() {
		return _enum$1(Object.keys(this._zod.def.shape));
	},
	catchall(catchall) {
		return this.clone(mergeDefs$1(this._zod.def, { catchall }));
	},
	passthrough() {
		return this.clone(mergeDefs$1(this._zod.def, { catchall: unknown$1() }));
	},
	loose() {
		return this.clone(mergeDefs$1(this._zod.def, { catchall: unknown$1() }));
	},
	strict() {
		return this.clone(mergeDefs$1(this._zod.def, { catchall: never$1() }));
	},
	strip() {
		return this.clone(mergeDefs$1(this._zod.def, { catchall: void 0 }));
	},
	extend(incoming) {
		return extend$1(this, incoming);
	},
	safeExtend(incoming) {
		return safeExtend$1(this, incoming);
	},
	merge(other) {
		return merge$1(this, other);
	},
	pick(mask) {
		return pick$1(this, mask);
	},
	omit(mask) {
		return omit$1(this, mask);
	},
	partial(...args) {
		return partial$1(ZodOptional$1, this, args[0]);
	},
	exactPartial(...args) {
		return partial$1(ZodExactOptional$1, this, args[0], "exactPartial");
	},
	required(...args) {
		return required$1(ZodNonOptional$1, this, args[0]);
	}
});
function object$1(shape, params) {
	return new ZodObject$1({
		type: "object",
		shape: shape ?? {},
		...normalizeParams$1(params)
	});
}
function strictObject(shape, params) {
	return new ZodObject$1({
		type: "object",
		shape,
		catchall: never$1(),
		...normalizeParams$1(params)
	});
}
function looseObject(shape, params) {
	return new ZodObject$1({
		type: "object",
		shape,
		catchall: unknown$1(),
		...normalizeParams$1(params)
	});
}
var ZodUnion$1 = /*@__PURE__*/ $constructor$1("ZodUnion", (inst, def) => {
	$ZodUnion$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor$1(inst, ctx, json, params);
	inst.options = def.options;
});
function union$1(options, params) {
	return new ZodUnion$1({
		type: "union",
		options,
		...normalizeParams$1(params)
	});
}
var ZodXor = /*@__PURE__*/ $constructor$1("ZodXor", (inst, def) => {
	ZodUnion$1.init(inst, def);
	$ZodXor.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor$1(inst, ctx, json, params);
	inst.options = def.options;
});
/** Creates an exclusive union (XOR) where exactly one option must match.
* Unlike regular unions that succeed when any option matches, xor fails if
* zero or more than one option matches the input. */
function xor(options, params) {
	return new ZodXor({
		type: "union",
		options,
		inclusive: false,
		...normalizeParams$1(params)
	});
}
var ZodDiscriminatedUnion = /*@__PURE__*/ $constructor$1("ZodDiscriminatedUnion", (inst, def) => {
	ZodUnion$1.init(inst, def);
	$ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
	return new ZodDiscriminatedUnion({
		type: "union",
		options,
		discriminator,
		...normalizeParams$1(params)
	});
}
var ZodIntersection$1 = /*@__PURE__*/ $constructor$1("ZodIntersection", (inst, def) => {
	$ZodIntersection$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor$1(inst, ctx, json, params);
});
function intersection$1(left, right) {
	return new ZodIntersection$1({
		type: "intersection",
		left,
		right
	});
}
var ZodTuple = /*@__PURE__*/ $constructor$1("ZodTuple", (inst, def) => {
	_ensureDefaultMemoizer$1();
	$ZodTuple.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => tupleProcessor(inst, ctx, json, params);
}, {
	rest(rest) {
		return this.clone({
			...this._zod.def,
			rest
		});
	},
	partial() {
		const def = this._zod.def;
		if (def.checks?.length) throw new Error(".partial() cannot be used on tuple schemas containing refinements");
		return this.clone({
			...def,
			items: def.items.map((item) => new ZodOptional$1({
				type: "optional",
				innerType: item
			}))
		});
	}
});
function tuple(items, _paramsOrRest, _params) {
	const hasRest = _paramsOrRest instanceof $ZodType$1;
	return new ZodTuple({
		type: "tuple",
		items,
		rest: hasRest ? _paramsOrRest : null,
		...normalizeParams$1(hasRest ? _params : _paramsOrRest)
	});
}
var ZodRecord$1 = /*@__PURE__*/ $constructor$1("ZodRecord", (inst, def) => {
	_ensureDefaultMemoizer$1();
	$ZodRecord$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor$1(inst, ctx, json, params);
	inst.keyType = def.keyType;
	inst.valueType = def.valueType;
});
function record$1(keyType, valueType, params) {
	if (!valueType || !valueType._zod) return new ZodRecord$1({
		type: "record",
		keyType: string$2(),
		valueType: keyType,
		...normalizeParams$1(valueType)
	});
	return new ZodRecord$1({
		type: "record",
		keyType,
		valueType,
		...normalizeParams$1(params)
	});
}
function partialRecord(keyType, valueType, params) {
	return new ZodRecord$1({
		type: "record",
		keyType,
		valueType,
		...normalizeParams$1(params),
		partial: true
	});
}
var ZodEnum$1 = /*@__PURE__*/ $constructor$1("ZodEnum", (inst, def) => {
	$ZodEnum$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor$1(inst, ctx, json, params);
	inst.enum = def.entries;
	inst.options = [...inst._zod.values];
	const keys = new Set(Object.keys(def.entries));
	inst.extract = (values, params) => {
		const newEntries = {};
		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum$1({
			...def,
			checks: [],
			...normalizeParams$1(params),
			entries: newEntries
		});
	};
	inst.exclude = (values, params) => {
		const newEntries = { ...def.entries };
		for (const value of values) if (keys.has(value)) delete newEntries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum$1({
			...def,
			checks: [],
			...normalizeParams$1(params),
			entries: newEntries
		});
	};
});
function _enum$1(values, params) {
	return new ZodEnum$1({
		type: "enum",
		entries: Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values,
		...normalizeParams$1(params)
	});
}
var ZodLiteral = /*@__PURE__*/ $constructor$1("ZodLiteral", (inst, def) => {
	$ZodLiteral.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
	inst.values = new Set(def.values);
	Object.defineProperty(inst, "value", { get() {
		if (def.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return def.values[0];
	} });
});
function literal(value, params) {
	return new ZodLiteral({
		type: "literal",
		values: Array.isArray(value) ? value : [value],
		...normalizeParams$1(params)
	});
}
var ZodTransform$1 = /*@__PURE__*/ $constructor$1("ZodTransform", (inst, def) => {
	_ensureDefaultMemoizer$1();
	$ZodTransform$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor$1(inst, ctx, json, params);
	inst._zod.parse = (payload, _ctx) => {
		if (_ctx.direction === "backward") throw new $ZodEncodeError$1(inst.constructor.name);
		payload.addIssue = (issue) => {
			if (typeof issue === "string") payload.issues.push(issue$1(issue, payload.value, def));
			else {
				const _issue = issue;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = inst);
				payload.issues.push(issue$1(_issue));
			}
		};
		const output = def.transform(payload.value, payload);
		if (output instanceof Promise) return output.then((output) => {
			payload.value = output;
			return payload;
		});
		payload.value = output;
		return payload;
	};
});
function transform$1(fn) {
	return new ZodTransform$1({
		type: "transform",
		transform: fn
	});
}
var ZodOptional$1 = /*@__PURE__*/ $constructor$1("ZodOptional", (inst, def) => {
	$ZodOptional$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function optional$1(innerType) {
	return new ZodOptional$1({
		type: "optional",
		innerType
	});
}
var ZodExactOptional$1 = /*@__PURE__*/ $constructor$1("ZodExactOptional", (inst, def) => {
	$ZodExactOptional$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional$1(innerType) {
	return new ZodExactOptional$1({
		type: "optional",
		innerType
	});
}
var ZodNullable$1 = /*@__PURE__*/ $constructor$1("ZodNullable", (inst, def) => {
	$ZodNullable$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nullable$1(innerType) {
	return new ZodNullable$1({
		type: "nullable",
		innerType
	});
}
var ZodDefault$1 = /*@__PURE__*/ $constructor$1("ZodDefault", (inst, def) => {
	$ZodDefault$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeDefault = inst.unwrap;
});
function _default$1(innerType, defaultValue) {
	return new ZodDefault$1({
		type: "default",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone$1(defaultValue);
		}
	});
}
var ZodPrefault$1 = /*@__PURE__*/ $constructor$1("ZodPrefault", (inst, def) => {
	$ZodPrefault$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function prefault$1(innerType, defaultValue) {
	return new ZodPrefault$1({
		type: "prefault",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone$1(defaultValue);
		}
	});
}
var ZodNonOptional$1 = /*@__PURE__*/ $constructor$1("ZodNonOptional", (inst, def) => {
	$ZodNonOptional$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional$1(innerType, params) {
	return new ZodNonOptional$1({
		type: "nonoptional",
		innerType,
		...normalizeParams$1(params)
	});
}
var ZodCatch$1 = /*@__PURE__*/ $constructor$1("ZodCatch", (inst, def) => {
	$ZodCatch$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeCatch = inst.unwrap;
});
function _catch$1(innerType, catchValue) {
	return new ZodCatch$1({
		type: "catch",
		innerType,
		catchValue: typeof catchValue === "function" ? catchValue : constantCatch$1(catchValue)
	});
}
var ZodPipe$1 = /*@__PURE__*/ $constructor$1("ZodPipe", (inst, def) => {
	$ZodPipe$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor$1(inst, ctx, json, params);
	inst.in = def.in;
	inst.out = def.out;
});
function pipe$1(in_, out) {
	return new ZodPipe$1({
		type: "pipe",
		in: in_,
		out
	});
}
var ZodCodec = /*@__PURE__*/ $constructor$1("ZodCodec", (inst, def) => {
	ZodPipe$1.init(inst, def);
	$ZodCodec.init(inst, def);
});
var ZodReadonly$1 = /*@__PURE__*/ $constructor$1("ZodReadonly", (inst, def) => {
	$ZodReadonly$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor$1(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function readonly$1(innerType) {
	return new ZodReadonly$1({
		type: "readonly",
		innerType
	});
}
var ZodLazy = /*@__PURE__*/ $constructor$1("ZodLazy", (inst, def) => {
	$ZodLazy.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
	return new ZodLazy({
		type: "lazy",
		getter
	});
}
var ZodCustom$1 = /*@__PURE__*/ $constructor$1("ZodCustom", (inst, def) => {
	$ZodCustom$1.init(inst, def);
	ZodType$1.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor$1(inst, ctx, json, params);
});
function refine$1(fn, _params = {}) {
	return /* @__PURE__ */ _refine$1(ZodCustom$1, fn, _params);
}
function superRefine$1(fn, params) {
	return /* @__PURE__ */ _superRefine$1(fn, params);
}
var stringbool = (...args) => /* @__PURE__ */ _stringbool({
	Codec: ZodCodec,
	Boolean: ZodBoolean$1,
	String: ZodString$1
}, ...args);
function json$2(params) {
	const jsonSchema = lazy(() => {
		return union$1([
			string$2(params),
			number$3(),
			boolean$2(),
			_null(),
			array$1(jsonSchema),
			record$1(string$2(), jsonSchema)
		]);
	});
	return jsonSchema;
}
//#endregion
//#region node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/coerce.js
function number$2(params) {
	return /* @__PURE__ */ _coercedNumber(ZodNumber$1, params);
}
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/speaker.js
var TurnSpeakerSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("person"),
		email: string$2().describe("The signed-in member, as the sandbox verified them."),
		name: string$2().optional().describe("Their display name, where the sign-in carries one.")
	}),
	object$1({
		kind: literal("program"),
		token: string$2().describe("The label of the control token a person minted and handed to this program.")
	}),
	object$1({
		kind: literal("agent"),
		conversationId: string$2().describe("The conversation whose agent is speaking: a child reporting back, a peer's message.")
	}),
	object$1({
		kind: literal("sandbox"),
		source: string$2().optional().describe("What in the sandbox spoke: an automation, a watch that fired, a job that ended, a repair. Absent when it does not say.")
	})
]);
var TurnErrandSchema = _enum$1([
	"land-conflict",
	"verify-nudge",
	"land-breakage",
	"land-fix",
	"land-fix-nudge",
	"land-held",
	"push-fix",
	"push-fix-nudge",
	"ci-fix",
	"ci-fix-nudge"
]);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/ids/conversation-words.js
var CONVERSATION_WORDS = `
acorn alley almond alpaca amber anchor ant apple apron arena arrow aspen atlas atom attic aurora autumn avenue
badge badger bag bagel bakery ball bamboo banana banjo banner barn barrel basil basket bay beach bean bear
beaver bed bee beet beetle bell belt bench berry bike birch bird bison boat book boot bottle bowl box bread
breeze brick bridge brook broom brush bucket bud bun bunny burger bus bush butter button cabin cactus cafe cake
calf camel camera canal canary candle candy canoe canvas canyon car card carpet carrot cart cashew castle cat
cave cedar celery cellar cello cereal chair chalk cheese cherry chess chick chili cider city clam cliff clock
cloud clover coast coat cobra cocoa cod coffee coin comb comet comic cookie copper coral cork corn cosmos cougar
coyote crab crane crater crayon cream creek crepe crown cub cup curry daisy dawn deer delta desert desk dew
diary dice dish dog doll domino donkey donut door dove dream dress drum duck dune dusk eagle earth echo egg elk
ember emu eraser falcon fan farm fawn fence fern ferret field fig fish flag flame floor flour flower flute foal
fog forest fox frame frog frost fudge galaxy garage garden garlic gate gecko gem ginger glass globe glove glue
goat gold gong goose grape grass grove guava guitar gulf gull hail hammer harbor hare harp hat hawk hazel helmet
hen herb heron hill hippo honey hoodie hook horn horse hotel hut ice igloo iguana inn iris iron island ivy
jacket jade jaguar jam jar jelly jet jewel juice jungle kale kayak kettle kiosk kite kitten kiwi knot koala
ladder lagoon lake lamb lamp laser latte lava leaf lemon lens lilac lily lime lion lizard llama lobby lodge loft
lotus lynx magnet mango map maple marble market marsh mask meadow medal melody melon meteor milk mill mint
mirror mist mitten mocha monkey moon moose moss moth mouse movie muffin mug mule museum nail napkin nebula
nectar needle noodle noon novel oak oar oasis oat ocean olive onion opal orange orbit orca orchid otter oven owl
oyster paddle paint palace palm pan panda papaya paper parcel park parrot pasta pea peach peak peanut pear pearl
pebble pen pencil pepper petal phone photo piano pickle pie pier pigeon pillow pine pixel pizza plane planet
plate plaza plum pocket poem pollen pond pony pool poppy porch poster pot potato puddle puffin puma puppy purse
puzzle quartz quilt rabbit radio radish raft rain rake ramen ranch raven reed reef rhino ribbon rice ridge ring
river robin robot rock rocket roof rope rose ruby rug ruler saddle sage sail salad salmon salt sand sauce scarf
scone sea seal seed sesame shark sheep shelf shield ship shirt shoe shop shore shovel shrimp silver skate ski
sky sled sloth smile snail snake snow soap sock soda sofa soil song soup spark spider sponge spoon sprout squash
squid stamp star statue stone stool stork storm stream street studio sugar summer summit sun sunset sushi swan
syrup taco tape taxi tea teapot teddy temple tent ticket tide tiger toad toast toffee tofu tomato torch toucan
towel tower town toy train tram tray tree trophy trout truck tub tuba tulip tuna tundra tunnel turnip turtle
twig valley van vase vine violet violin wafer waffle wagon wallet walnut walrus wave whale wheel willow
wind winter wolf wood yak yard yogurt zebra zipper
`.trim().split(/\s+/);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/ids/conversation-ids.js
var CONVERSATION_ID = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
var TAIL_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
var TAIL_LENGTH = 4;
[...TAIL_ALPHABET];
new Set(CONVERSATION_WORDS);
new RegExp(`^([a-z]+)-[${TAIL_ALPHABET}]{${TAIL_LENGTH}}$`);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/models/agent-runtimes.js
var EVERY_SKILL = {
	workspace: true,
	builtIn: true,
	kit: true
};
var NO_SKILL_LOADER = {
	workspace: false,
	builtIn: false,
	kit: false
};
var CLAUDE_CODE = {
	runtime: "claude-code",
	steering: true,
	permissions: "modes",
	questions: true,
	mcp: "full",
	execution: ["shell", "js"],
	effort: true,
	fastMode: true,
	isolation: "namespace",
	commands: true,
	terminals: true,
	recovery: true,
	warm: true,
	instructions: "replace",
	skillDiscovery: EVERY_SKILL,
	rulebook: "hooks",
	secrets: "masked",
	privacy: "gateway",
	toolAllowlist: true,
	editChecks: "after-edit"
};
var CODEX = {
	runtime: "codex",
	steering: true,
	permissions: "modes",
	questions: true,
	mcp: "tools",
	execution: ["shell", "js"],
	effort: true,
	fastMode: true,
	isolation: "namespace",
	commands: true,
	terminals: true,
	recovery: true,
	warm: false,
	instructions: "replace",
	skillDiscovery: {
		workspace: true,
		builtIn: false,
		kit: false
	},
	rulebook: "hooks",
	secrets: "shell",
	privacy: "gateway",
	toolAllowlist: true,
	editChecks: "after-edit"
};
var OPENCODE = {
	runtime: "opencode",
	steering: true,
	permissions: "modes",
	questions: true,
	mcp: "tools",
	execution: ["shell", "js"],
	effort: true,
	fastMode: false,
	isolation: "cwd",
	commands: true,
	terminals: true,
	recovery: true,
	warm: false,
	instructions: "replace",
	skillDiscovery: {
		workspace: true,
		builtIn: true,
		kit: false
	},
	rulebook: "approval",
	secrets: "shell",
	privacy: "gateway",
	toolAllowlist: true,
	editChecks: "turn-end"
};
var OPENCODE_GEMINI = {
	...OPENCODE,
	runtime: "opencode-gemini"
};
var ACP = {
	runtime: "acp",
	steering: false,
	permissions: "modes",
	questions: true,
	mcp: "tools",
	execution: ["shell", "js"],
	effort: true,
	fastMode: false,
	isolation: "cwd",
	commands: true,
	terminals: true,
	recovery: true,
	warm: false,
	instructions: "none",
	skillDiscovery: NO_SKILL_LOADER,
	rulebook: "approval",
	secrets: "none",
	privacy: "none",
	toolAllowlist: false,
	editChecks: "turn-end"
};
var DEVIN = {
	...ACP,
	runtime: "devin",
	effort: false
};
var KIMI_CLI = {
	...ACP,
	runtime: "kimi-cli",
	effort: true
};
var GROK_BUILD = {
	...ACP,
	runtime: "grok-build",
	effort: true,
	questions: true
};
var CURSOR = {
	runtime: "cursor",
	steering: true,
	permissions: "modes",
	questions: true,
	mcp: "tools",
	execution: ["shell", "js"],
	effort: true,
	fastMode: false,
	isolation: "namespace",
	commands: true,
	terminals: true,
	recovery: true,
	warm: false,
	instructions: "replace",
	skillDiscovery: {
		workspace: true,
		builtIn: false,
		kit: true
	},
	rulebook: "hooks",
	secrets: "shell",
	privacy: "hooks",
	toolAllowlist: true,
	editChecks: "turn-end"
};
var MUSE = {
	runtime: "muse",
	steering: true,
	permissions: "modes",
	questions: true,
	mcp: "tools",
	execution: ["shell", "js"],
	effort: true,
	fastMode: false,
	isolation: "namespace",
	commands: false,
	terminals: false,
	recovery: true,
	warm: false,
	instructions: "none",
	skillDiscovery: NO_SKILL_LOADER,
	rulebook: "approval",
	secrets: "none",
	privacy: "none",
	toolAllowlist: false,
	editChecks: "turn-end"
};
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/models/provider-specs.js
var KIMI_TRANSLATED = {
	status: "unlisted",
	note: "Kimi documents OpenCode and Codex with a Kimi Code API key. Here they reach your plan through a translator's sign-in instead, which Kimi doesn't list.",
	source: "https://www.kimi.com/en/help/kimi-code/third-party-agents"
};
var PROVIDER_SPECS = [
	{
		id: "claude",
		label: "Claude Code",
		vendor: "Claude",
		accountLabel: "Claude",
		destination: "Anthropic",
		brand: "claude",
		access: {
			kind: "subscription",
			requirement: "Claude subscription",
			runs: "Claude Code"
		},
		auth: { kind: "oauth" },
		planLimits: true,
		loops: {
			default: "claude-code",
			offered: { "claude-code": { capabilities: CLAUDE_CODE } }
		}
	},
	{
		id: "codex",
		label: "Codex",
		vendor: "ChatGPT",
		accountLabel: "ChatGPT",
		destination: "ChatGPT",
		brand: "codex",
		access: {
			kind: "subscription",
			requirement: "ChatGPT subscription",
			runs: "Codex"
		},
		auth: {
			kind: "translator",
			cliProxy: "codex"
		},
		planLimits: true,
		loops: {
			default: "codex",
			offered: {
				codex: { capabilities: CODEX },
				"claude-code": {
					capabilities: CLAUDE_CODE,
					terms: {
						status: "unlisted",
						note: "OpenAI lets a ChatGPT plan run in Codex and in the apps it lists for Sign in with ChatGPT (OpenCode, Pi, T3 and others). Claude Code, reached here through a translator, isn't among them.",
						source: "https://help.openai.com/en/articles/20001542"
					}
				},
				opencode: {
					capabilities: OPENCODE,
					terms: {
						status: "unlisted",
						note: "OpenAI lists OpenCode among the apps a ChatGPT plan may sign in to, through OpenCode's own sign-in. Here OpenCode reaches the plan through a translator instead, which OpenAI doesn't list.",
						source: "https://help.openai.com/en/articles/20001542"
					}
				}
			}
		}
	},
	{
		id: "grok",
		label: "Grok",
		vendor: "xAI",
		accountLabel: "Grok",
		destination: "x.ai",
		brand: "grok",
		access: {
			kind: "subscription",
			requirement: "SuperGrok subscription",
			runs: "Grok"
		},
		auth: {
			kind: "translator",
			cliProxy: "xai"
		},
		planLimits: true,
		loops: {
			default: "opencode",
			offered: {
				opencode: { capabilities: OPENCODE },
				vendor: {
					capabilities: GROK_BUILD,
					label: "Grok Build",
					door: "grok-build"
				},
				"claude-code": {
					capabilities: CLAUDE_CODE,
					terms: {
						status: "unlisted",
						note: "xAI turns SuperGrok sign-in on for OpenCode, Hermes, OpenClaw and Kilo Code. Claude Code, reached here through a translator, isn't among them.",
						source: "https://x.ai/news/grok-opencode"
					}
				},
				codex: {
					capabilities: CODEX,
					terms: {
						status: "unlisted",
						note: "xAI turns SuperGrok sign-in on for OpenCode, Hermes, OpenClaw and Kilo Code. Codex, reached here through a translator, isn't among them.",
						source: "https://x.ai/news/grok-opencode"
					}
				}
			}
		}
	},
	{
		id: "kimi",
		label: "Kimi Code",
		vendor: "Kimi Code",
		accountLabel: "Kimi Code",
		destination: "Kimi Code",
		brand: "kimi",
		access: {
			kind: "subscription",
			requirement: "Kimi Code subscription",
			runs: "Kimi Code"
		},
		auth: {
			kind: "translator",
			cliProxy: "kimi"
		},
		planLimits: true,
		loops: {
			default: "claude-code",
			offered: {
				"claude-code": { capabilities: CLAUDE_CODE },
				vendor: {
					capabilities: KIMI_CLI,
					label: "Kimi CLI",
					door: "kimi-cli"
				},
				codex: {
					capabilities: CODEX,
					terms: KIMI_TRANSLATED
				},
				opencode: {
					capabilities: OPENCODE,
					terms: KIMI_TRANSLATED
				}
			}
		}
	},
	{
		id: "gemini",
		label: "Google",
		vendor: "Google",
		accountLabel: "Google",
		destination: "Google",
		brand: "gemini",
		access: {
			kind: "free",
			requirement: "Google sign-in",
			runs: "models included in your Antigravity plan"
		},
		auth: {
			kind: "translator",
			cliProxy: "antigravity"
		},
		planLimits: true,
		loops: {
			default: "opencode",
			offered: { opencode: {
				capabilities: OPENCODE_GEMINI,
				terms: {
					status: "against-terms",
					note: "Google's Antigravity terms don't allow its sign-in in third-party clients such as OpenCode, and Google has suspended accounts for it.",
					source: "https://antigravity.google/terms/"
				}
			} }
		}
	},
	{
		id: "cursor",
		label: "Cursor",
		vendor: "Cursor",
		accountLabel: "Cursor",
		destination: "Cursor",
		brand: "cursor",
		access: {
			kind: "subscription",
			requirement: "Cursor Pro subscription",
			runs: "Cursor Agent"
		},
		auth: { kind: "oauth" },
		planLimits: false,
		loops: {
			default: "vendor",
			offered: { vendor: { capabilities: CURSOR } }
		}
	},
	{
		id: "devin",
		label: "Devin",
		vendor: "Devin",
		accountLabel: "Devin",
		destination: "Devin",
		brand: "devin",
		access: {
			kind: "free",
			requirement: "Devin account",
			runs: "Devin's agent on the models your plan offers"
		},
		auth: { kind: "oauth" },
		planLimits: false,
		loops: {
			default: "vendor",
			offered: { vendor: { capabilities: DEVIN } }
		}
	},
	{
		id: "meta",
		label: "Meta",
		vendor: "Meta",
		accountLabel: "Meta",
		destination: "Meta",
		brand: "meta",
		access: {
			kind: "subscription",
			requirement: "Muse Code subscription",
			runs: "Muse Spark in Muse Code"
		},
		auth: {
			kind: "minted",
			variants: [{
				id: "meta",
				label: "Meta",
				flow: "device",
				catalogBase: "https://api.meta.ai/v1"
			}]
		},
		planLimits: true,
		loops: {
			default: "muse",
			offered: { muse: { capabilities: MUSE } }
		}
	},
	{
		id: "zai",
		label: "Z.ai",
		vendor: "Z.ai",
		accountLabel: "Z.ai",
		destination: "Z.ai",
		brand: "zai",
		access: {
			kind: "subscription",
			requirement: "Z.ai GLM Coding Plan",
			runs: "GLM under Claude Code"
		},
		auth: {
			kind: "minted",
			variants: [{
				id: "zai",
				label: "Z.ai international",
				flow: "device",
				anthropicBase: "https://api.z.ai/api/anthropic",
				catalogBase: "https://api.z.ai/api/coding/paas/v4",
				responsesBase: "https://api.z.ai/api/v1"
			}, {
				id: "bigmodel",
				label: "BigModel (中国大陆)",
				flow: "redirect",
				anthropicBase: "https://open.bigmodel.cn/api/anthropic",
				catalogBase: "https://open.bigmodel.cn/api/coding/paas/v4",
				responsesBase: "https://open.bigmodel.cn/api/v1"
			}]
		},
		planLimits: true,
		loops: {
			default: "claude-code",
			offered: {
				"claude-code": { capabilities: CLAUDE_CODE },
				codex: { capabilities: CODEX },
				opencode: { capabilities: OPENCODE }
			}
		}
	}
];
var NATIVE_PROVIDERS = PROVIDER_SPECS.map((spec) => spec.id);
new Map(PROVIDER_SPECS.map((spec) => [spec.id, spec]));
PROVIDER_SPECS.filter((spec) => spec.auth.kind === "translator").map((spec) => spec.id);
PROVIDER_SPECS.filter((spec) => spec.auth.kind === "minted").map((spec) => spec.id);
//#endregion
//#region node_modules/.pnpm/@intentic+base@1.469.0/node_modules/@intentic/base/dist/json.js
var parseJsonOr = (text, fallback) => {
	try {
		return JSON.parse(text);
	} catch (error) {
		if (error instanceof SyntaxError) return fallback;
		throw error;
	}
};
var MARK_FIELDS = {
	art: string$2().max(4096).optional().describe("This extension's own mark, as a complete SVG document inline: the tier an author controls fully. Give it a viewBox and let it fill its own square edge to edge; it is drawn as the tile, not as a glyph on a plate. Kept as readable SVG text (not base64) so a registry reviewer can see what they are publishing, drawn inert so it cannot script the page, and capped at 4 KB. Anything that does not parse as SVG falls back to `logo`, then `icon`, then initials."),
	logo: string$2().optional().describe("A simple-icons slug, fetched from a CDN: right for standing in for somebody else's product. Add a \"/<hex>\" suffix to force a colour for a mark that vanishes against the surface it lands on. Unreachable in an offline sandbox, so it falls back to `icon`, then to initials."),
	icon: string$2().optional().describe("A name from the host's own icon set, drawn when no simple-icons slug fits. It ships in the image, follows the theme and costs no request: what actually carries a first-party extension. An unknown name falls back to initials rather than to a hole.")
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/permissions.js
var METHODS = /* @__PURE__ */ new Set([
	"GET",
	"HEAD",
	"POST",
	"PUT",
	"PATCH",
	"DELETE",
	"OPTIONS"
]);
var DOT_SEGMENT = /^(?:\.|%2e){1,2}$/iu;
var segmentProblem = (segment) => {
	if (segment.includes("*") && segment !== "*") return `"${segment}" is not a segment glob: a \`*\` stands alone between slashes and matches one whole segment, so \`**\` and a \`*\` inside a segment are not supported`;
	if (DOT_SEGMENT.test(segment)) return `"${segment}" is not a route segment: the URL resolves it away before any route sees it`;
};
var syntaxProblem = (method, glob) => {
	if (glob === "") return `expected "<METHOD> <path-glob>", e.g. "GET /panels"`;
	if (!METHODS.has(method.toUpperCase())) return `"${method}" is not one of ${[...METHODS].join(", ")}`;
	if (!glob.startsWith("/")) return `the path must start with "/"`;
	if (/[?#\\]/u.test(glob)) return `the path may not hold "?", "#" or "\\": routes are matched on the path alone`;
	return glob.slice(1).split("/").map(segmentProblem).find((found) => found !== void 0);
};
var split = (entry) => {
	const [, method = "", glob = ""] = /^(\S+)\s+(\S+)$/u.exec(entry.trim()) ?? [];
	return {
		method,
		glob
	};
};
var permissionProblem = (entry) => {
	const { method, glob } = split(entry);
	const problem = syntaxProblem(method, glob);
	return problem === void 0 ? void 0 : `invalid permission "${entry}": ${problem}`;
};
var EXTENSION_FIRE_HANDLER = /^[a-z0-9][a-z0-9-]{0,63}$/u;
var declaredReachOf = (permissions) => ({
	events: permissions?.events ?? [],
	work: permissions?.work === true,
	exec: permissions?.exec ?? [],
	fires: permissions?.fires ?? [],
	turn: permissions?.turn ?? [],
	identity: permissions?.identity ?? []
});
declaredReachOf(void 0);
var agentPoint = {
	name: "agent",
	description: "Declare that this checkout is also a Claude Code plugin, so Claude Code turns pick up its skills, agents, hooks and commands. Only Claude Code reads it: give the agent tools with `contributes.tools`, which every runtime gets, and put a skill every runtime should read in a capability card's `skill`. MCP servers in the plugin's `.mcp.json` are deprecated, reach Claude Code alone, and are warned about at load.",
	schema: object$1({ path: string$2().optional().describe("Relative to the extension checkout. Absent ⇒ the checkout root.") }).meta({ power: {
		key: "agent",
		sentence: "contributes skills, agents and hooks to the agent's turns"
	} })
};
var automationTemplatesPoint = {
	name: "automationTemplates",
	description: "Starting points this pack offers in the automation composer, a trigger, a prompt written for that trigger's payload, and whatever guard makes it safe to leave on. Declared by whoever knows the service rather than by the composer, so they appear when your pack is installed and disappear with it. Pure prefill: creating one makes an ordinary automation.",
	schema: array$1(object$1({
		id: string$2().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/).describe("Prefills the automation name, and is what \"does one of these exist already\" is asked by, so spell it as an id, not as prose."),
		title: string$2().min(1),
		logo: string$2().min(1).optional().describe("A simple-icons slug for the card."),
		icon: string$2().min(1).optional().describe("A name from the host's icon set, drawn when no simple-icons slug fits."),
		requires: array$1(string$2().min(1)).optional().describe("Capability providers that make this template work: any one connected is enough (fixing CI rides github or gitlab). Omitted ⇒ nothing to connect, so it is always offered."),
		trigger: object$1({
			kind: _enum$1([
				"schedule",
				"once",
				"event",
				"listener",
				"workspace"
			]),
			cron: string$2().min(1).optional(),
			tz: string$2().min(1).optional().describe("Which clock the cron's times mean, as a zone name. Absent: the sandbox's own."),
			afterSessions: number$3().int().positive().optional().describe("Fire only once this many new sessions have run since the last wake."),
			at: number$3().int().positive().optional(),
			dailyMax: number$3().int().positive().optional().describe("How many webhook calls a day may wake it."),
			signature: object$1({
				scheme: string$2().min(1),
				secret: string$2().min(1)
			}).optional().describe("Require the sender's signature: its scheme, and the name of the sandbox secret holding the signing secret."),
			provider: string$2().min(1).optional(),
			channelId: string$2().min(1).optional(),
			eventType: string$2().min(1).optional(),
			mentioned: boolean$2().optional(),
			branch: string$2().min(1).optional(),
			allowedOrigins: array$1(string$2()).optional(),
			event: string$2().min(1).optional(),
			repo: string$2().min(1).optional()
		}).describe("What wakes it. Checked against the real trigger schema when the daemon builds the catalogue, so a template can never offer one that would be refused."),
		guard: string$2().min(1).optional().describe("A condition that must hold before the turn runs: what makes a template safe to leave switched on."),
		source: object$1({ kind: string$2().min(1) }).catchall(union$1([string$2(), boolean$2()])).optional().describe("A ready-made check instead of a guard: `{ kind: \"url\", url, select? }`, the sandbox's own, or a kind an enabled extension declares in `watchKinds`, its parameters beside `kind`."),
		fireOn: _enum$1(["pass", "change"]).optional().describe("Fire on every passing check, or only when what it saw changed."),
		until: _enum$1(["first-fire"]).optional().describe("Switch it off the first time it fires."),
		target: object$1({
			kind: _enum$1([
				"agent",
				"conversation",
				"notify",
				"extension"
			]),
			conversationId: string$2().min(1).optional(),
			extension: string$2().min(1).optional(),
			handler: string$2().min(1).optional()
		}).optional().describe("What a passing check sets off: a new agent (the default), only a notification, or (`extension`) a handler of this extension's own backend, which only this extension can save."),
		holdForSeconds: number$3().int().positive().optional().describe("Wait this long and coalesce repeats, rather than firing on every event."),
		prompt: string$2().min(1).describe("The turn this starts. You own the trigger's payload vocabulary, so you own the prompt that reads it."),
		note: string$2().min(1).optional(),
		setup: string$2().min(1).optional().describe("What the user must do themselves before this can work."),
		description: string$2().min(1).optional(),
		offer: _enum$1(["create", "configure"]).optional().describe("Absent ⇒ it waits in the gallery, where you go once you know what you want. `create` puts a card on the page that makes it, switched off, in one click. `configure` puts one there that opens the dialog prefilled, for a template that cannot work unconfigured. Both are for what a user would never think to go looking for: mark everything as offered and you have rebuilt the gallery with extra steps."),
		chore: boolean$2().optional().describe("Whether what this makes watches THIS codebase rather than the outside world. Declared rather than read off the trigger: a nightly dependency sweep and a nightly Stripe poll are both schedules.")
	}))
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/bin.js
var binPoint = {
	name: "bin",
	description: "A checkout-relative directory of executables the daemon puts on the agent's PATH every turn, how you ship the agent a command-line tool. The files are the approved code themselves: they ride the pinned checkout, and the daemon only adds the directory to PATH.",
	schema: string$2().min(1).refine((value) => !value.split("/").includes(".."), { message: "bin must stay inside the checkout" }).meta({ power: {
		key: "bin",
		sentence: "puts its shipped tools on the agent's PATH"
	} })
};
//#endregion
//#region node_modules/.pnpm/@intentic+base@1.469.0/node_modules/@intentic/base/dist/when.js
var WhenSyntaxError = class extends Error {
	source;
	offset;
	constructor(message, source, offset) {
		super(`${message} (in \`${source}\` at ${offset})`);
		this.source = source;
		this.offset = offset;
		this.name = "WhenSyntaxError";
	}
};
var OPERATORS = [
	"&&",
	"||",
	"==",
	"!=",
	">=",
	"<=",
	">",
	"<",
	"(",
	")",
	"[",
	"]",
	",",
	"!"
];
var KEY_START = /[A-Za-z_]/;
var KEY_BODY = /[A-Za-z0-9_.-]/;
var scan = (source) => {
	const tokens = [];
	let at = 0;
	while (at < source.length) {
		const char = source[at] ?? "";
		if (char.trim() === "") {
			at += 1;
			continue;
		}
		if (char === "'" || char === `"`) {
			const close = source.indexOf(char, at + 1);
			if (close === -1) throw new WhenSyntaxError("unterminated string", source, at);
			tokens.push({
				kind: "literal",
				value: source.slice(at + 1, close),
				at
			});
			at = close + 1;
			continue;
		}
		const operator = OPERATORS.find((candidate) => source.startsWith(candidate, at));
		if (operator !== void 0) {
			tokens.push({
				kind: "punct",
				text: operator,
				at
			});
			at += operator.length;
			continue;
		}
		if (/[0-9]/.test(char)) {
			const digits = /^[0-9]+(\.[0-9]+)?/.exec(source.slice(at))?.[0] ?? "";
			tokens.push({
				kind: "literal",
				value: Number(digits),
				at
			});
			at += digits.length;
			continue;
		}
		if (KEY_START.test(char)) {
			let end = at + 1;
			while (end < source.length && KEY_BODY.test(source[end] ?? "")) end += 1;
			const word = source.slice(at, end);
			if (word === "true" || word === "false") tokens.push({
				kind: "literal",
				value: word === "true",
				at
			});
			else if (word === "in" || word === "not") tokens.push({
				kind: "punct",
				text: word,
				at
			});
			else tokens.push({
				kind: "key",
				text: word,
				at
			});
			at = end;
			continue;
		}
		throw new WhenSyntaxError(`unexpected character ${JSON.stringify(char)}`, source, at);
	}
	return tokens;
};
var Parser = class {
	tokens;
	source;
	index = 0;
	constructor(tokens, source) {
		this.tokens = tokens;
		this.source = source;
	}
	parse() {
		const expression = this.or();
		const trailing = this.tokens[this.index];
		if (trailing !== void 0) throw new WhenSyntaxError("unexpected trailing input", this.source, trailing.at);
		return expression;
	}
	or() {
		const first = this.and();
		if (!this.at("||")) return first;
		const operands = [first];
		while (this.eat("||")) operands.push(this.and());
		return {
			kind: "or",
			operands
		};
	}
	and() {
		const first = this.unary();
		if (!this.at("&&")) return first;
		const operands = [first];
		while (this.eat("&&")) operands.push(this.unary());
		return {
			kind: "and",
			operands
		};
	}
	unary() {
		if (this.eat("!")) return {
			kind: "not",
			operand: this.unary()
		};
		if (this.eat("(")) {
			const inner = this.or();
			this.expect(")");
			return inner;
		}
		const token = this.tokens[this.index];
		if (token?.kind !== "key") throw new WhenSyntaxError("expected a context key", this.source, token?.at ?? this.source.length);
		this.index += 1;
		return this.tail(token.text);
	}
	tail(key) {
		for (const op of [
			"==",
			"!=",
			">=",
			"<=",
			">",
			"<"
		]) if (this.eat(op)) return {
			kind: "compare",
			key,
			op,
			value: this.literal()
		};
		if (this.eat("in")) return {
			kind: "member",
			key,
			values: this.list(),
			negated: false
		};
		if (this.at("not")) {
			this.index += 1;
			this.expect("in");
			return {
				kind: "member",
				key,
				values: this.list(),
				negated: true
			};
		}
		return {
			kind: "has",
			key
		};
	}
	list() {
		this.expect("[");
		const values = [this.literal()];
		while (this.eat(",")) values.push(this.literal());
		this.expect("]");
		return values;
	}
	literal() {
		const token = this.tokens[this.index];
		if (token?.kind !== "literal") throw new WhenSyntaxError("expected a literal value", this.source, token?.at ?? this.source.length);
		this.index += 1;
		return token.value;
	}
	at(punct) {
		const token = this.tokens[this.index];
		return token?.kind === "punct" && token.text === punct;
	}
	eat(punct) {
		if (!this.at(punct)) return false;
		this.index += 1;
		return true;
	}
	expect(punct) {
		if (!this.eat(punct)) throw new WhenSyntaxError(`expected \`${punct}\``, this.source, this.tokens[this.index]?.at ?? this.source.length);
	}
};
var parseWhen = (source) => new Parser(scan(source), source).parse();
var isWhenExpression = (source) => {
	try {
		parseWhen(source);
		return true;
	} catch {
		return false;
	}
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/tools.js
var TOOL_PATH = /^[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)*$/;
var TOOL_NAME = /^[a-zA-Z0-9_-]{1,64}$/;
var toolsPoint = {
	name: "tools",
	description: "Tools for the agent, as an MCP server the daemon mounts into every turn and every runtime (Claude Code, Codex, Cursor, ACP agents). Serve them from your `server` bundle with `api.tools.serve((card) => [...])`, or from a declared process's port. Replaces an agent plugin's `.mcp.json`, which only Claude Code read.",
	schema: object$1({
		perCard: string$2().regex(/^[a-z0-9][a-z0-9-]*$/).optional().describe("The id of one of this extension's `cli` capability cards. Every turn granted a card of that kind gets one server named by the card's id, handed that card's settings (secrets included) with each call. Absent ⇒ one server for the extension, named by its `name`, in every turn while the extension is enabled."),
		process: string$2().regex(/^[a-z0-9][a-z0-9-]*$/).optional().describe("A process from `contributes.processes`, declared with `port: \"auto\"`, that answers MCP over Streamable HTTP at `path` on its port. Absent ⇒ your `server` bundle serves the tools."),
		needs: array$1(string$2().regex(/^[a-z0-9][a-z0-9-]*$/)).min(1).optional().describe("What a turn must hold for the server to mount into it, any one of: `browser`, a sandbox browser account (a browser card or an identity); `owner-browser`, one of the owner's own browsers; or the id of one of this extension's own `cli` cards, a card of that kind. For tools that can do nothing without one: a turn holding none never sees them, so their names cost its requests nothing. Absent ⇒ every turn. Not with `perCard`, whose server already mounts only with its card."),
		onDemand: string$2().min(1).max(200).optional().describe("For tools most turns never call: one line saying what they are for. A Claude Code turn then starts without their schemas and lists them only when its loader, `mcp__reach__<name>`, is called, described by this line; every other runtime mounts them as usual. Absent ⇒ listed from a turn's first request."),
		path: string$2().regex(TOOL_PATH).optional().describe("Where the MCP endpoint answers, without a leading or trailing slash: on the process's port, or in your backend's own namespace when your `server` bundle speaks MCP itself. Absent with no `process` ⇒ the host serves what `api.tools.serve` returns, which is what you want: the host owns the transport, the deadlines and the card lookup. With `perCard`, a request arrives at `<path>/<card id>`."),
		inbox: object$1({
			list: string$2().regex(TOOL_NAME).describe("The tool that lists this extension's findings as text. Called with `owed` (only what asks the owner for something now) and `where` (a repository, a connection or a site), each optional."),
			brief: string$2().regex(TOOL_NAME).optional().describe("The tool that answers one finding's whole brief, called with `id` as `list` printed it. Absent ⇒ its findings have no brief.")
		}).optional().describe("The server's findings join the one `inbox` server every turn gets instead of mounting on their own (2.81.0): its `findings` tool calls `list` on every such extension, and its `brief` tool calls `brief` with the source named. Every tool of this server stays reachable from the turn's shell (`POST /tools/<name>`), never by the model directly. Not with `perCard`.")
	}).meta({
		effect: "mcp",
		mintsServer: true,
		power: {
			key: "tools${perCard?-${perCard}:}",
			sentence: "gives the agent MCP tools${perCard?, one server for each \"${perCard}\" card:}"
		}
	})
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/capability-broker.js
var BrokerRouteSchema = object$1({
	upstream: string$2().min(1).describe("The service's base URL, a template over the fields like `env` (`https://api.github.com`, `${url}`). What is sent to this route's gateway address goes here and nowhere else."),
	env: string$2().regex(/^[A-Z][A-Z0-9_]*$/).optional().describe("The variable the agent's shell finds this route's gateway address in (`GITHUB_API_URL`), suffixed per instance like `env`. Naming one of `env`'s own variables (`GITLAB_URL`) points it at the gateway instead of the service, so a skill written against it needs no change."),
	headers: record$1(string$2(), string$2()).optional().describe("The headers that carry the credential, templated over the fields (`{\"authorization\": \"Bearer ${token}\"}`). The gateway sets them on every request it forwards, replacing any the agent sent under the same name."),
	basic: object$1({
		username: string$2(),
		password: string$2()
	}).optional().describe("HTTP Basic credentials, templated over the fields, for a service that takes them (git over HTTPS: `x-access-token` and `${token}`)."),
	form: record$1(string$2(), string$2()).optional().describe("Fields the gateway sets in a request's url-encoded form body, templated over the fields, for a service that takes its credential there: an OAuth token exchange's `client_secret` or `refresh_token`. What the exchange answers (a short-lived access token) is the agent's to use; the long-lived secret never is."),
	pathPrefix: string$2().startsWith("/").optional().describe("A path the gateway puts before the agent's own, templated over the fields, for a service that takes its credential in the path (Telegram's `/bot${token}`)."),
	git: boolean$2().optional().describe("This upstream serves git over HTTP: the agent's git is pointed at the gateway for it (`url.<gateway>.insteadOf`), so a clone, fetch or push needs no credential in the agent's hands.")
});
var BrokerRuleSchema = object$1({
	methods: array$1(string$2().regex(/^[A-Z]+$/)).optional().describe("The HTTP methods it covers (`DELETE`, `PUT`); absent covers every method."),
	paths: array$1(string$2().startsWith("/")).optional().describe("The paths it covers, below the route's upstream: `*` matches one segment, `**` any number of them (`/repos/*/*/hooks/**`). Absent covers every path."),
	action: _enum$1([
		"allow",
		"ask",
		"deny"
	]).describe("`allow` forwards it, `ask` holds it on a card for the owner, `deny` refuses it."),
	why: string$2().optional().describe("One line on what the rule protects, shown on the card or in the refusal.")
});
var OutwardActionKeySchema = string$2().regex(/^[a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)*$/).describe("The action's key below the card's id (`message.send`, `reaction.add`): the sandbox names it `<card id>.<action>`, which is the key the owner's action rules (Guardrails) are written under.");
var ReadsOnlySchema = boolean$2().optional().describe("This action only reads. It is recorded and held to a rule written for it like any other, but Guardrails does not offer it: a rule there would hold the bot reading its own channel.");
var RequestValueSchema = union$1([object$1({ field: string$2().min(1).describe("A top-level field of the request's JSON, url-encoded or multipart body, else of its query (`channel`, `chat_id`).") }), object$1({ after: string$2().min(1).describe("The path segment that follows this one (`channels` reads `123` from `/channels/123/messages`).") })]);
var BrokerActionSchema = object$1({
	action: OutwardActionKeySchema,
	methods: array$1(string$2().regex(/^[A-Z]+$/)).optional().describe("The HTTP methods that perform it; absent is every method."),
	paths: array$1(string$2().startsWith("/")).optional().describe("The paths that perform it, below the route's upstream, in the rules' globs: `*` one segment, `**` any number (`/channels/*/messages`). Absent is every path."),
	read: ReadsOnlySchema,
	channel: RequestValueSchema.optional().describe("Where the request names the channel, chat or recipient it acts on, for its Activity row."),
	content: object$1({ field: string$2().min(1).describe("A top-level field of the request's body (`text`, `content`).") }).optional().describe("Where the request carries what it says, for its Activity row. A JSON body without that field is recorded whole; a file upload never is.")
});
var CommandValueSchema = object$1({
	arg: number$3().int().nonnegative().describe("The argument's position after the command's own words, counted from 0."),
	rest: boolean$2().optional().describe("Take every argument from there on, joined by spaces (a message typed unquoted).")
});
var CommandActionSchema = object$1({
	action: OutwardActionKeySchema,
	command: array$1(string$2().regex(/^\S+$/)).min(1).describe("The program and the words that select the command (`[\"whatsapp\", \"send\"]`), matched at the start of an invocation."),
	read: ReadsOnlySchema,
	channel: CommandValueSchema.omit({ rest: true }).optional().describe("The argument naming the chat or recipient, for its Activity row."),
	content: CommandValueSchema.optional().describe("The argument carrying what it says, for its Activity row."),
	gatedBy: _enum$1(["sandbox", "backend"]).optional().describe("Who holds the command to the owner's action rule. `sandbox` (the default): the command guard refuses a command the rule denies or holds before it runs, and the turn records it in Activity once it ends. `backend`: the card's own backend carries the action out and asks the sandbox's outward-action door first (`POST /capabilities/{id}/outward-action`), which decides, records it in Activity and turns a hold into an approvals item the backend performs once a person says yes; the command guard lets the command run, so a held send reaches the door that drafts its approval."),
	unruled: _enum$1(["allow", "hold"]).optional().describe("What the action comes to while no action rule names it. `allow` (the default) lets it go. `hold` waits for the owner's yes until a rule says otherwise: the command guard refuses it with the way to draft an approval, or, for `gatedBy: \"backend\"`, the outward-action door drafts it. Guardrails shows it as the action's default. Declarations of one action that differ hold it if any says `hold`."),
	selfGated: boolean$2().optional().describe("Deprecated since 2.52.0: declare `gatedBy: \"backend\"` and `unruled: \"hold\"`, which is how `true` is still read (an `unruled` beside it wins).")
});
var BrokerSchema = object$1({
	routes: array$1(BrokerRouteSchema).min(1),
	rules: array$1(BrokerRuleSchema).optional().describe("What the credential may do, checked in order against each request the gateway forwards; the first rule covering a request decides, and one no rule covers is allowed. The owner's own rules for a card replace these."),
	actions: array$1(BrokerActionSchema).optional().describe("The outward actions this card's requests perform (send, edit, react), checked in order against each request the gateway sees; the first that covers it names it. The gateway records each request of a card that declares any in Activity (one no action covers as `api.call`) and holds it to the owner's action rules for `<card id>.<action>`.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/capability-field-shapes.js
var ConnectionRefSchema = object$1({
	kind: string$2().regex(/^[a-z][a-z0-9-]*$/).describe("The kind of connection it names: `device`, `exit`, `identity`, `cli`."),
	provider: string$2().min(1).optional().describe("For a kind several cards share, the card it was added from: a cli card's `provider` (`imap`), a site's `platform`.")
}).describe("Answer this field by picking one of the owner's existing connections of this kind, by name, instead of typing the name. The empty choice is what leaving the field empty means, labelled with `placeholder`; with none of that kind connected, the field says so. The value stored is the connection's name, and the sandbox refuses a name that is not one.");
var KeyRequestSchema = object$1({
	subject: partialRecord(_enum$1([
		"C",
		"ST",
		"L",
		"O",
		"OU",
		"CN",
		"emailAddress"
	]), string$2()).describe("The request's subject, attribute by attribute, as templates over the other fields (`${organization}`). An attribute that comes out empty is left out; letters with diacritics are written without them."),
	request: string$2().optional().describe("A non-secret `multiline` field the request itself is kept in, so the card shows it again later; the form draws it inside this one rather than as a box of its own.")
}).describe("This secret field holds a private key the sandbox generates and keeps (RSA 2048): the form shows a PKCS#10 certificate signing request for it to copy or download, and the key itself never reaches the browser. For a service that issues a certificate from a request, which the card then takes in another field.");
var ConnectProbeSchema = object$1({
	connect: _enum$1([
		"tcp",
		"postgres",
		"mysql",
		"imap"
	]).describe("What to dial. `tcp`: only that something accepts a connection there. `postgres` and `mysql`: sign in to the database (TLS when the server offers it, as their command-line clients do) and name the server's version. `imap`: sign in with LOGIN, over implicit TLS on 993 and STARTTLS where offered elsewhere; with no password it only checks the greeting."),
	host: string$2().min(1).describe("The host to dial, templated: `${host}`."),
	port: string$2().min(1).describe("The port, templated: `${port}`."),
	user: string$2().optional().describe("Who to sign in as, templated."),
	password: string$2().optional().describe("The password, templated."),
	database: string$2().optional().describe("The database to open, for `postgres` and `mysql`; the one a success names.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/channel-facts.js
var PATTERN_MAX = 200;
var POSTING_MAX = 1e3;
var compiles$1 = (source) => {
	try {
		return new RegExp(source, "u") instanceof RegExp;
	} catch {
		return false;
	}
};
var ChannelFactsSchema = object$1({
	messageLimit: number$3().int().min(1).max(1e7).optional().describe("The longest one message may be on this platform, in JavaScript string length (UTF-16 code units). The approvals inbox counts a post against it, and your own gateway splits a reply there. Absent: no known cap."),
	publish: object$1({ target: string$2().min(1).max(PATTERN_MAX).refine(compiles$1, { message: "publish.target must be a regular expression that compiles" }).describe("The targets your backend can address, as a regular expression a post's whole `target` must match (`^\\\\d{5,}$` for a channel id). A post with another target, or with attachments, goes to an agent turn instead.") }).optional().describe("Your backend publishes this platform's approved posts itself (`api.approvals.publish`), handed over by the approvals queue only after the person's yes was matched and spent, instead of an agent turn driving the logged-in browser. Needs `server`."),
	posting: string$2().min(1).max(POSTING_MAX).optional().describe("What an agent turn publishing an approved post on this platform should know beyond its skill, said once in the turn's brief: how a reply nests, what a target means here.")
});
var ProcessorsSchema = array$1(object$1({
	flow: _enum$1([
		"team-chat",
		"email-imap",
		"email-smtp",
		"connector"
	]).describe("Which kind of path this is: `team-chat` (people's messages, both ways), `email-imap` (mail read from a server), `email-smtp` (mail sent through one), `connector` (whatever the agent chose to send)."),
	operator: string$2().min(1).optional().describe("Who runs the service, as its terms name them (`Discord Inc.`). Absent: the office is asked."),
	region: string$2().min(1).optional().describe("Where the operator says it processes the data (`US`, `EU`, `EU/US`), only where it publishes one."),
	thirdCountry: boolean$2().optional().describe("True when the operator processes the data outside the European Economic Area, which makes this a transfer to a third country."),
	hosts: array$1(string$2().min(1)).optional().describe("Every host data is sent to on this path, beyond the card's `hosts`: a realtime gateway, a file CDN."),
	hostField: string$2().regex(/^[a-zA-Z][a-zA-Z0-9]*$/).optional().describe("The card's field naming the server this path reaches (an IMAP card's `host`). The path exists only once that field is filled in."),
	when: string$2().refine(isWhenExpression, { message: "not a valid `when` condition" }).optional().describe("The path exists only while this condition over the card's answers holds, in the field `when`'s grammar (`wakeOnMention == 'on'`): for a path a connection opens only on its owner's yes.")
})).min(1).describe("Where a card of this kind sends people's data, one entry per path out, for the Data protection page and the documents it drafts. Absent: one generic connector path over the card's `hosts`.");
var ListenerCardStatusSchema = object$1({
	from: literal("listener").describe("The card's status is whatever this extension's listener last reported for it."),
	pairingSteps: string$2().min(1).max(300).optional().describe("Where a person types the pairing code the listener reports, as the card says it: \"Type this code <pairingSteps>.\"")
}).describe("Take this card's status from your listener's report (`POST /listeners/<provider>/status`, its `connections` and `pairing`), for a card whose settings anyone could type but only the gateway knows whether they work.");
var SleepWatchSchema = object$1({
	service: _enum$1(["discord"]).describe("The connection Intentic's servers hold for it while the sandbox sleeps: `discord`, the bot's gateway connection, the only one they speak."),
	credential: string$2().describe("The secret field holding the credential they hold (a bot token)."),
	consent: string$2().describe("The switch (`boolean: true`, `hosted: true`, off by default) that is the owner's yes for one connection. Off, or on a sandbox on the owner's own computer, nothing leaves the sandbox. Its label or hint must say exactly what happens.")
}).describe("Lets Intentic's servers hold this card's credential while a hosted sandbox sleeps, to notice what the service delivers only over a live connection and wake the sandbox for it: only for a connection whose owner turned the `consent` switch on, only while an automation listens on this card's provider, and only until the sandbox wakes, when it is deleted. The one exception to credentials staying in the sandbox.");
var sleepWatchProblems = (watch, fields) => {
	const declared = new Map(fields.map((field) => [field.key, field]));
	const problems = [];
	if (declared.get(watch.credential)?.secret !== true) problems.push(`sleepWatch.credential "${watch.credential}" must name a secret field`);
	const consent = declared.get(watch.consent);
	if (consent?.boolean !== true || consent.hosted !== true || (consent.default ?? "off") !== "off") problems.push(`sleepWatch.consent "${watch.consent}" must name a switch (\`boolean: true\`) drawn only on hosted sandboxes (\`hosted: true\`) and off by default`);
	return problems;
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/capabilities.js
var CapabilityFieldSchema = object$1({
	key: string$2().regex(/^[a-zA-Z][a-zA-Z0-9]*$/),
	label: string$2().min(1),
	placeholder: string$2().optional(),
	secret: boolean$2().optional().describe("Mask it, and never echo it back."),
	optional: boolean$2().optional(),
	multiline: boolean$2().optional(),
	advanced: boolean$2().optional().describe("Fold this field behind the form's Advanced disclosure: for answers whose default is right for nearly everyone. The disclosure opens by itself while any advanced field holds a non-default value, so an edit never hides live settings."),
	boolean: boolean$2().optional().describe("Render it as a switch, carrying \"on\"/\"off\". For an opt-in EXTRA rather than a decision: a two-option picker says the same thing but presents a choice the user must make to proceed, sized like the required fields around it. A switch always holds a value, so a field like this never blocks a submit."),
	hint: string$2().optional().describe("Shown on hover behind an (i) beside the label, never as text under the control: for what the label alone cannot say, a host requirement, when a value takes effect. The card's own `hint` speaks for the whole card; this one is bound to the field it qualifies."),
	hosted: boolean$2().optional().describe("Show this field only on a sandbox Intentic hosts, never on one on the owner's own computer: for a setting that only means something there, such as the consent a card's `sleepWatch` names. Elsewhere it is not drawn and its answer is ignored."),
	rebuild: boolean$2().optional().describe("This value only takes effect after the sandbox is rebuilt, because it rides the image overlay. Shown as a chip beside the label: two switches side by side, identical in every visible way, can otherwise cost five seconds or five minutes with no way to tell which."),
	default: string$2().optional(),
	options: array$1(object$1({
		value: string$2(),
		label: string$2()
	})).optional().describe("Turns the field into a select."),
	when: string$2().refine(isWhenExpression, { message: "not a valid `when` condition" }).optional().describe("Only show this field while a condition over the answers already given holds: `auth == 'key'`, `provider in ['ipsec', 'fortinet']`, `!advanced`. Supports `&&`, `||`, `!`, comparisons and `in`."),
	value: string$2().optional().describe("A fixed value baked into the config rather than asked for: how a card pins its discriminator (platform=\"reddit\", provider=\"stripe\"). Renders as nothing."),
	totp: boolean$2().optional().describe("This field holds a TOTP seed, the base32 key or otpauth:// URI a service shows when enrolling an authenticator app. Declare it with `secret: true`. Unlike an ordinary secret it never enters the agent's environment: the daemon mints the six-digit codes on demand and only those cross."),
	connection: ConnectionRefSchema.optional(),
	keyValue: boolean$2().optional().describe("Render it as rows of a name and a value with add and remove, for a block of `KEY=VALUE` lines (an agent's environment). What is stored is those lines, the same text a `multiline` box holds. With `secret: true` the values are masked."),
	keyRequest: KeyRequestSchema.optional(),
	signIn: _enum$1(["google", "microsoft"]).optional().describe("Fill this field with a sign-in button instead of a text box, and the refresh token lands here for Save to store, with nobody pasting a token. `google`: the platform's own OAuth client runs the consent screen, and the card's CLI trades the token for access tokens through the daemon's `POST /capabilities/{id}/oauth-access`, since the client secret stays on the platform. `microsoft`: the sandbox runs the device-code sign-in the card's `refreshToken.deviceCode` declares, against the card's own app. Only on the secret field the card's `refreshToken` names.")
});
var WhenConditionSchema = string$2().refine(isWhenExpression, { message: "not a valid `when` condition" });
var PROBE_GRANTS = ["refresh_token", "client_credentials"];
var ProbeSchema$1 = object$1({
	oauth: object$1({
		tokenUrl: string$2().min(1).describe("The token endpoint, templated like `url`. Only Microsoft identity platform hosts are served today."),
		form: record$1(string$2(), string$2()).refine((form) => PROBE_GRANTS.some((grant) => grant === form["grant_type"]), { message: `grant_type must be one of ${PROBE_GRANTS.join(", ")}` }).describe("The grant's form fields, templated like `url`; a field that comes out empty is left out. `grant_type` is `refresh_token` (a delegated sign-in: nothing to test until someone has signed in) or `client_credentials` (an app's own secret, with `scope` naming the resource's `.default`).")
	}).optional().describe("Trade the card's refresh token, or its app's client secret, for an access token before the request, sent as `Authorization: Bearer`. For Microsoft's identity platform the request goes to the Graph cloud paired with the token endpoint's host, whatever host `url` names."),
	url: string$2().min(1).describe("The URL to call, as a template over the fields: `${field}` substitutes, `${field:uri}` percent-encodes. Same spelling as `env`."),
	method: _enum$1([
		"GET",
		"POST",
		"HEAD"
	]).optional().describe("Defaults to GET."),
	headers: record$1(string$2(), string$2()).optional().describe("The request headers, templated the same way: `{\"Authorization\": \"Bearer ${token}\"}`."),
	identity: string$2().optional().describe("A dotted path into the JSON answer naming who the caller is (\"login\", \"user.name\"), so success can say which account answered."),
	ok: string$2().optional().describe("A dotted path into the JSON answer that must hold `true` for the answer to count (\"ok\"), for a service that answers 200 either way and says in the body whether the call worked. Anything else fails the test, naming the answer's `error` code."),
	insecure: boolean$2().optional().describe("Accept a self-signed certificate, for a service whose local install ships one (Obsidian's Local REST API).")
});
var ScopeChoiceSchema = object$1({
	when: WhenConditionSchema.optional(),
	scope: string$2().min(1)
});
var DeviceCodeSchema = object$1({
	when: WhenConditionSchema.optional().describe("Only while this condition over the answers holds does the button stand in for the field (`!clientSecret`: an app with a secret of its own brings its own token). Otherwise the field stays a box to paste into."),
	authorizeUrl: string$2().min(1).describe("The device authorization endpoint, templated like `probe.url`: `https://${authority}/${tenantId:uri}/oauth2/v2.0/devicecode`."),
	tokenUrl: string$2().min(1).describe("The token endpoint the sandbox polls until the person finishes, templated the same way. Only Microsoft identity platform hosts are served today."),
	clientId: string$2().min(1).describe("The public client the sign-in runs as, templated: `${clientId}`."),
	scope: union$1([string$2().min(1), array$1(ScopeChoiceSchema).min(1)]).describe("What the sign-in asks for, templated: one string, or a list whose first entry with no `when`, or a `when` that holds, is asked (read permissions alone for a read-only card). On Microsoft's identity platform a scope naming `https://graph.microsoft.com/` is asked of the Graph paired with the token endpoint's cloud.")
});
var CatalogSchema = object$1({
	name: string$2().min(1),
	...MARK_FIELDS,
	description: string$2().min(1).describe("ONE LINE: aim for 60 characters or fewer. The grid clamps it at two lines in a narrow pane, so a paragraph here is a paragraph the reader gets truncated. Everything longer belongs in `hint`."),
	category: string$2().min(1),
	hint: string$2().optional().describe("The paragraph, shown under the add form and searched from the catalog, so the words that identify this card to someone hunting for it (\"webauthn\", \"socket mode\") belong here even when the tile cannot show them."),
	guide: object$1({
		url: string$2().optional(),
		urlFromField: string$2().optional(),
		path: string$2().optional(),
		linkLabel: string$2().optional(),
		scopes: string$2().optional(),
		steps: array$1(string$2()).optional()
	}).optional().describe("The walkthrough the install dialog renders for getting the credential this card asks for."),
	links: array$1(object$1({
		label: string$2().min(1).describe("What the link says on the connected card: \"Add to your server\"."),
		url: string$2().min(1).describe("The address, templated over the card's non-secret fields like `env`: `${field}` substitutes, `${field:uri}` percent-encodes. Offered only once every field it names holds a value.")
	})).optional().describe("Links each connected card of this kind offers on its row, for a step taken on the service's own site after connecting (inviting a bot to a server). A template naming a secret field is refused: the editor is never shown one.")
});
var contributionBase = {
	id: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
	catalog: CatalogSchema,
	fields: array$1(CapabilityFieldSchema),
	channel: ChannelFactsSchema.optional().describe("Facts about the platform this card reaches: its one-message limit, whether your backend publishes approved posts there itself and to which targets, and what a publishing turn should know about posting there. A post's `platform` names this card's id."),
	processors: ProcessorsSchema.optional()
};
var capabilitiesPoint = {
	name: "capabilities",
	description: "Capability cards this pack adds to the \"+\" grid: a connected CLI tool, a site the agent acts on as the owner through the shared browser, an operating system pack, a browser family the owner connects their own copy of, or a preset over a core kind. The card and its form are data here; the machinery that acts on them is core, which is why a card may only name one of these five kinds.",
	schema: array$1(discriminatedUnion("kind", [
		object$1({
			...contributionBase,
			kind: literal("cli"),
			fields: array$1(CapabilityFieldSchema).min(1),
			env: record$1(string$2().regex(/^[A-Z][A-Z0-9_]*$/), string$2()).describe("The environment the agent's shell gets, as value templates over the fields: `${field}` substitutes, `${field:uri}` percent-encodes. Each name is suffixed per instance."),
			skill: string$2().min(1).describe("Checkout-relative SKILL.md teaching the agent this tool. `${id}` in it is replaced with the instance name at apply time."),
			fragment: string$2().min(1).optional().describe("A Dockerfile fragment holding the client binary this tool needs (psql, mysql, whisper).").meta({ effect: "image" }),
			pack: string$2().min(1).optional().describe("A sandbox feature pack name (whisper, llamacpp, browser, …) supplying this tool. Preferred over `fragment`: an image that already bakes the pack needs no rebuild, and there is no copy to drift.").meta({ effect: "image" }),
			probe: union$1([ProbeSchema$1, ConnectProbeSchema]).optional().describe("One authenticated request that tests this card's settings before they are saved, so a wrong token or an unreachable host is answered on the form rather than by a card that says 'not connected' afterwards. For a service not spoken to over HTTP, `connect` names the protocol the daemon dials it with instead of `url`."),
			refreshToken: object$1({
				field: string$2().describe("The secret field the refresh token is kept in."),
				boundTo: array$1(string$2()).describe("Fields a token is only good for as filled in at sign-in (tenant, client, cloud, access level); a token arriving after one of them changed is refused."),
				deviceCode: DeviceCodeSchema.optional().describe("How the form signs in on its own (RFC 8628 device authorization), for the field declaring `signIn: \"microsoft\"`: the sandbox asks for a code, shows it with the provider's page, waits for the person there, and fills the field. The CLI's own sign-in stays for the agent.")
			}).optional().describe("This card's credential is a delegated OAuth refresh token the extension's own CLI or process obtains and rotates. They store it through `POST /capabilities/{id}/oauth-token` (an extension process also needs that route in `permissions.daemon`) instead of printing it for someone to paste."),
			hosts: array$1(string$2().min(1)).optional().describe("The hosts this card's credential is meant for, as templates over the fields like `env` (`api.github.com`, `*.githubusercontent.com`, `${url}`); a value that comes out as a URL counts as its host. The sandbox limits the credential's `{{secret:…}}` reference to them by default, so a use aimed anywhere else asks a person first. The owner can change or lift the list on the Secrets view."),
			broker: BrokerSchema.optional().describe("Route the credential through the sandbox's credential gateway instead of handing it to the agent: per upstream, the variable carrying the gateway's address and how the credential is attached, plus optional method and path rules. Every `env` variable whose template names a secret field then holds an inert placeholder. Declare it on every card whose service is spoken to over HTTP."),
			status: ListenerCardStatusSchema.optional(),
			sleepWatch: SleepWatchSchema.optional(),
			commandActions: array$1(CommandActionSchema).optional().describe("The outward actions this card's command-line tools perform (`whatsapp send` sends a message), for a tool that reaches its service some other way than the gateway. Each is offered on Guardrails as `<card id>.<action>`. The sandbox refuses a command the owner's rule denies or holds before it runs and records it in Activity once it ends, unless the card's backend carries it out (`gatedBy: \"backend\"`), which then asks the outward-action door instead."),
			mcp: string$2().regex(TOOL_PATH).optional().describe("Deprecated: declare `contributes.tools` with `perCard` naming this card instead, and serve the tools with `api.tools.serve`. A path in this extension's backend (`server`) answering MCP over Streamable HTTP; every turn granted a card of this kind gets it as a server named by the card's id, each request arriving at `<path>/<card id>`.").meta({
				effect: "mcp",
				mintsServer: true,
				power: {
					key: "capability-tools:${id}",
					sentence: "serves MCP tools to the agent for each \"${catalog.name}\" card"
				}
			})
		}),
		object$1({
			...contributionBase,
			kind: literal("browser"),
			loginUrl: url().optional().describe("What the sign-in window opens; the profile it persists IS the credential. Optional so one card can be the generic one that asks for the URL on its form instead, but a card must either pin this or declare a field that supplies it, or the window opens on nothing."),
			homeUrl: url().optional().describe("Where that same profile opens once it HAS a session: the owner's own hands on the connected browser. Separate from loginUrl because for some platforms the login lives on another site entirely (YouTube signs in at accounts.google.com)."),
			skill: string$2().min(1).describe("Checkout-relative SKILL.md teaching the agent this site's actions: rendered once per site, all its connected accounts on one roster (`${accounts}`), the core tool note at `${tools}`.")
		}),
		object$1({
			...contributionBase,
			kind: literal("device"),
			skill: string$2().min(1).describe("Checkout-relative SKILL.md teaching the agent that machine's shell.")
		}).meta({ mintsServer: true }),
		object$1({
			...contributionBase,
			kind: literal("webext"),
			install: url().optional().describe("Where this browser's extension is installed from: its store listing, or a page offering the build."),
			skill: string$2().min(1).describe("Checkout-relative SKILL.md teaching the agent to drive this browser.")
		}).meta({ mintsServer: true }),
		object$1({
			...contributionBase,
			kind: literal("phone"),
			install: url().optional().describe("Where this phone's app is installed from: its store listing, or a page offering the build."),
			skill: string$2().min(1).describe("Checkout-relative SKILL.md teaching the agent to work on this phone.")
		}).meta({ mintsServer: true }),
		object$1({
			...contributionBase,
			kind: literal("agent"),
			pack: string$2().min(1).optional().describe("A sandbox feature pack name (pi, opencode, …) holding this agent's CLI, added to the image when this card is added. An image that already bakes the pack needs no rebuild.").meta({ effect: "image" })
		})
	]).superRefine((spec, ctx) => {
		const secrets = new Set(spec.fields.filter((field) => field.secret === true).map((field) => field.key));
		for (const link of spec.catalog.links ?? []) for (const [, key] of link.url.matchAll(/\$\{([a-zA-Z][a-zA-Z0-9]*)(?::uri)?\}/g)) if (key !== void 0 && secrets.has(key)) ctx.addIssue({
			code: "custom",
			message: `catalog.links "${link.label}" names the secret field "${key}", which the editor never holds`
		});
		if (spec.kind !== "cli") return;
		if (spec.refreshToken !== void 0) {
			const declared = new Map(spec.fields.map((field) => [field.key, field]));
			if (declared.get(spec.refreshToken.field)?.secret !== true) ctx.addIssue({
				code: "custom",
				message: `refreshToken.field "${spec.refreshToken.field}" must name a secret field`
			});
			for (const key of spec.refreshToken.boundTo.filter((candidate) => !declared.has(candidate) || candidate === spec.refreshToken?.field)) ctx.addIssue({
				code: "custom",
				message: `refreshToken.boundTo names "${key}", which is not another field of this card`
			});
		}
		for (const field of spec.fields.filter((candidate) => candidate.signIn !== void 0 && candidate.key !== spec.refreshToken?.field)) ctx.addIssue({
			code: "custom",
			message: `signIn on "${field.key}" needs refreshToken.field to name it`
		});
		if (spec.fields.some((field) => field.signIn === "microsoft") && spec.refreshToken?.deviceCode === void 0) ctx.addIssue({
			code: "custom",
			message: `signIn "microsoft" needs refreshToken.deviceCode to say how the sandbox signs in`
		});
		for (const field of spec.fields.filter((candidate) => candidate.totp === true)) if (Object.values(spec.env).some((template) => template.includes(`\${${field.key}}`) || template.includes(`\${${field.key}:uri}`))) ctx.addIssue({
			code: "custom",
			message: `env must not reference the totp field "${field.key}", the daemon mints codes from it instead`
		});
	}).superRefine((spec, ctx) => {
		if (spec.kind === "cli" && spec.sleepWatch !== void 0) for (const message of sleepWatchProblems(spec.sleepWatch, spec.fields)) ctx.addIssue({
			code: "custom",
			message
		});
	}).meta({ power: {
		key: "capability:${id}",
		sentence: "a ${kind} capability card \"${catalog.name}\""
	} }))
};
var commandsPoint = {
	name: "commands",
	description: "Commands this extension may register handlers for, surfaced in the command palette. Title, icon and shortcut all come from here rather than from the registration call, because this is what the owner approved at install.",
	schema: array$1(object$1({
		command: string$2().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/),
		title: string$2().min(1).describe("What the command palette shows. The manifest's value wins over the one passed at registration."),
		category: string$2().min(1).optional().describe("What the command acts on (\"Deployments\", \"Knowledge\"), drawn ahead of the title as \"Category: Title\" and searched with it. Use the extension's own name so its commands group together; omit it and the command stands alone."),
		icon: string$2().optional().describe("A name from the host's icon set, drawn beside the title."),
		keybinding: string$2().regex(/^\S+$/).optional().describe("A global keyboard shortcut, e.g. \"Mod+Shift+K\" — `Mod` is ⌘ on Apple and Ctrl elsewhere. Declared here because a global shortcut is consequential: the owner approves it at install, and the host binds only what was approved.").meta({ power: {
			key: "keybinding:${command}",
			sentence: "the global shortcut ${keybinding} (\"${title}\")"
		} }),
		mac: string$2().regex(/^\S+$/).optional().describe("The shortcut on a Mac, where it differs from `keybinding`, e.g. \"Mod+Alt+K\" for a `keybinding` of \"Ctrl+Shift+K\". Without one, a Mac uses `keybinding` too. A Mac's text fields answer ⌃A, ⌃E, ⌃K, ⌥←/→ and ⌘←/→ themselves, so the host never binds those from a field whatever is declared.").meta({ power: {
			key: "keybinding-mac:${command}",
			sentence: "the global shortcut ${mac} on a Mac (\"${title}\")"
		} }),
		when: string$2().refine(isWhenExpression, { message: "not a valid `when` condition" }).optional().describe("When the shortcut applies, as a condition over the shell's context keys, `tabSurface == 'chat'`, `!editableTarget`. Without one the chord is claimed everywhere, including inside a terminal where a bare key belongs to the program running in it. The command palette ignores this: a command is always runnable by name.")
	}).meta({ power: {
		key: "command:${command}",
		sentence: "a palette command \"${title}\""
	} }))
};
var documentsPoint = {
	name: "documents",
	description: "Per-directory documents this extension can offer. Your provider marks the rows in the Workspace tree it has something to say about, and the host opens your component as a tab.",
	schema: array$1(object$1({
		id: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
		label: string$2().min(1).describe("The family's name, shown in the install dialog beside your other contributions. Per-row wording stays with the provider, which is the only thing that knows what it found.")
	}).meta({ power: {
		key: "document:${id}",
		sentence: "marks workspace directories (\"${label}\")"
	} }))
};
var environmentPoint = {
	name: "environment",
	description: "A Dockerfile fragment baked into the sandbox image so your tools are actually installed at runtime: a whisper binary, a psql client. The owner approves the composed overlay and rebuilds out of band, so this does not take effect immediately.",
	schema: object$1({ fragment: string$2().min(1).refine((value) => !value.split("/").includes(".."), { message: "fragment must stay inside the checkout" }).describe("Checkout-relative path to a file holding ONLY RUN and ENV instructions. FROM and privileged directives are rejected: those stay daemon-owned.") }).meta({
		effect: "image",
		power: {
			key: "environment",
			sentence: "bakes an environment fragment into the sandbox image"
		}
	})
};
var filesPoint = {
	name: "files",
	description: "Which workspace files back your views, so the daemon's file watcher can tell the browser they went stale instead of you polling for it. The agent edits the workspace out of band from every HTTP route, and this push is the only thing that can notice.",
	schema: array$1(object$1({
		path: string$2().min(1).refine((value) => !value.startsWith("/") && !value.split("/").includes(".."), { message: "path must be workspace-root-relative and stay inside the workspace" }).describe("Workspace-root-relative, forward-slash, matched by prefix, so one entry covers an exact file (`.intentic/config/automations.json`), a directory (`.intentic/config/approvals/`, with the trailing slash so it cannot match a sibling file) or a name family (`.intentic/environment.`). Not a glob."),
		invalidates: array$1(string$2().min(1)).min(1).describe("The query keys this path makes stale, the first element of your own api.sandbox.key(...) keys. Keep both this and the path as narrow as the view actually needs: a broad prefix costs every connected browser a refetch on every matching write.")
	}).meta({ power: {
		key: "files:${path}",
		sentence: "is told when ${path} changes"
	} }))
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/listener.js
var LISTENER_STRANGERS = [
	"visitor",
	"report",
	"contact"
];
var TriggerFieldContributionSchema = object$1({
	label: string$2().min(1),
	placeholder: string$2().min(1),
	hint: string$2().min(1).optional().describe("The sentence under the input, for a filter whose empty case is easy to get wrong.")
});
var listenerPoint = {
	name: "listener",
	description: "A realtime event source this extension supplies, so automations can trigger on it. One declaration feeds both halves: the daemon accepts these event types and serves this provider's control surface, and the automation editor derives its source picker, filters and starter prompt from it, so a newly installed listener is configurable without a matching app release.",
	schema: object$1({
		provider: string$2().regex(/^[a-z0-9][a-z0-9-]*$/).describe("The slug this source's automation triggers fire on."),
		events: array$1(object$1({
			type: string$2().regex(/^[a-z0-9][a-z0-9_]*$/),
			label: string$2().min(1)
		})).min(1).refine((events) => new Set(events.map((event) => event.type)).size === events.length, { message: "listener event types must be unique" }).describe("The event types this source can fire, with the wording the automation editor offers them under. The daemon accepts no others."),
		strangers: _enum$1(LISTENER_STRANGERS).meta({ power: {
			key: "listener-strangers:${provider}",
			sentence: "anyone on the internet can wake an agent through its \"${provider}\" listener"
		} }).optional().describe("Set when anyone on the internet can reach this source without the owner adding them (a chat on a public page, a crash reporter), which holds its wakes to the owner's floor for strangers: `visitor`, someone talking with an assistant; `report`, a stranger's report setting work going, held for approval unless the owner says otherwise; `contact`, a sandbox that is not a contact yet asking to become one, held for approval unless the owner says otherwise. Absent: its senders are people the owner connected, held to the floor for a team chat message."),
		automation: object$1({
			label: string$2().min(1),
			mentionLabel: string$2().min(1).optional().describe("Only for a source whose message events distinguish being addressed. Absent ⇒ the editor offers no mention-only filter, rather than inventing semantics you did not promise."),
			channel: TriggerFieldContributionSchema.describe("The primary narrowing filter, a channel, a room, a repo."),
			branchField: TriggerFieldContributionSchema.optional().describe("A second narrowing axis, for a source whose events carry one: a pipeline's git ref, so a trigger can say \"the branch that ships\" rather than \"every agent's every failure\"."),
			sender: TriggerFieldContributionSchema.optional().describe("How this source names a sender, and where a person finds that id. Declaring it promises that `author.id` is an identity the service vouches for, not a name the sender typed; absent ⇒ the editor offers no sender rules on this source."),
			senderGroup: TriggerFieldContributionSchema.optional().describe("How this source names a sender's group, for a source whose messages carry `author.groups` (a Discord role). Absent ⇒ rules match ids only."),
			starterPrompt: string$2().min(1).describe("The first prompt a new automation on this source is prefilled with. You own the payload vocabulary, so you own the prompt that explains it.")
		}).describe("How the generic automation editor presents this source: its name, its filters, and the prompt it starts people on.")
	}).meta({ power: {
		key: "listener:${provider}",
		sentence: "a realtime listener provider \"${provider}\""
	} })
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/model-roles.js
var MODEL_ROLE_ID = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u;
var modelRolesPoint = {
	name: "modelRoles",
	description: "The jobs this extension starts agent runs for, each of which the owner puts on a rung of the model ladder in Sandbox ▸ Agent ▸ Jobs beside the sandbox's own: a run you start through `POST /agent` names its job as `job`, and runs on that rung's model when it names none of its own (an id the sandbox's own table held until 2026-11-26 may ride as `runRole`, which a sandbox from before reads too). Switching the extension off hides its jobs on that page and keeps the owner's choices for them.",
	schema: array$1(object$1({
		id: string$2().max(40).regex(MODEL_ROLE_ID, "a model role's id is lowercase words joined by dashes").describe("The job's id: what the owner's choice of rung is stored under, and what a run this extension starts names as `job` on POST /agent. Keep it once shipped: a stored choice names it. An id the sandbox's own jobs or an earlier extension already use is not taken."),
		label: string$2().min(1).max(40).describe("What the settings page calls the job, in the owner's words: `Pipeline fixes`."),
		explanation: string$2().min(1).max(300).describe("One sentence under the label on what starts the job, saying more than the label does: `The agent started by Fix on a failed pipeline.`"),
		icon: string$2().min(1).optional().describe("A name from the host's icon set for the job's chip. Absent draws a wrench."),
		setup: _enum$1([
			"low",
			"medium",
			"high"
		]).optional().describe("The rung of the model ladder the job is suggested on: where a sandbox that never placed its jobs runs it, and where the settings page puts it when the owner places it again. What the work needs, not what it costs today. Absent is `medium`.")
	}))
};
var notesPoint = {
	name: "notes",
	description: "A folder of markdown notes agents look up when they need one. The host lists them under Agent > Instructions > Memory with how many conversations opened each, shows a note a turn wrote under its answer, and removes the ones nobody has opened in a long while through the workspace trash, so the folder cannot only grow. A note whose header says `keep: true` stays.",
	schema: object$1({
		folder: string$2().min(1).refine((value) => !value.startsWith("/") && !value.split("/").some((segment) => segment === ".." || segment === "." || segment === ""), { message: "folder must be a workspace-root-relative folder with no trailing slash" }).describe("The folder your notes live in, workspace-root-relative and forward-slash (`knowledge`). Every markdown file under it is a note. The host removes notes nobody opens from this folder, and from no other."),
		setting: string$2().min(1).optional().describe("The key of your own string setting that points at another folder, when you have one. Notes there are listed and counted like yours, and the host never removes one: a folder the owner pointed at is the owner's."),
		reader: string$2().min(1).optional().describe("The command that prints one note (`kb read`), when you ship one. A run of it counts as opening every note whose path it prints alone on a line, so print the path that way there and nowhere else: a search that lists paths alone would count as opening each.")
	}).meta({ power: {
		key: "notes:${folder}",
		sentence: "keeps notes agents look up in ${folder}/, and has the ones nobody opens removed"
	} })
};
var processesPoint = {
	name: "processes",
	description: "Long-lived background processes the daemon runs for this extension: a gateway holding a connection the daemon must not, a dev server. Managed the same way panel dev servers are, and startable and stoppable from the Extensions tab.",
	schema: array$1(object$1({
		name: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
		command: string$2().min(1),
		cwd: string$2().optional().describe("Relative to the extension checkout. Absent ⇒ the checkout root."),
		port: literal("auto").optional().describe("Assign a free port and inject it as PORT."),
		preview: boolean$2().optional().describe("Expose the port on a tunnelled preview hostname."),
		autoStart: boolean$2().optional().describe("Launch it on install and on daemon boot, rather than waiting to be started.")
	}).meta({
		effect: "process",
		power: {
			key: "process:${name}",
			sentence: "a background process \"${name}\"${autoStart? (starts on boot):}"
		}
	}))
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/public-routes.js
var PUBLIC_ROUTE_BODY_MAX = 1048576;
var PUBLIC_ROUTE_BODY_DEFAULT = 65536;
var PUBLIC_ROUTE_DAILY_DEFAULT = 1e3;
var PUBLIC_ROUTE_DAILY_MAX = 1e5;
var PUBLIC_ROUTE_NO_DAILY_MAX = "none";
var PUBLIC_ROUTE_METHODS = [
	"GET",
	"POST",
	"PUT",
	"PATCH",
	"DELETE"
];
var PUBLIC_ROUTE_SIGNATURE_SCHEMES = [
	"github",
	"linear",
	"sentry",
	"stripe",
	"standard-webhooks"
];
var PUBLIC_ROUTE_TURNSTILE_HEADER = "x-intentic-turnstile";
var SEGMENT = /^(?:\*|[a-z0-9][a-z0-9._-]{0,63})$/u;
var SEGMENTS_MAX = 8;
var publicRoutePathProblem = (path) => {
	const segments = path.split("/");
	if (path === "" || segments.length > SEGMENTS_MAX) return `a public route's path is 1 to ${SEGMENTS_MAX} segments joined by "/", with no leading slash`;
	const bad = segments.find((segment) => !SEGMENT.test(segment));
	return bad === void 0 ? void 0 : `"${bad}" is not a segment: a lowercase word (letters, digits, ".", "_", "-"), or a lone "*" for any one segment`;
};
var publicRoutesPoint = {
	name: "publicRoutes",
	description: "Routes anyone on the internet may call without signing in, served at /door/<id>/<path> and handed to your backend's `api.publicRoutes.serve` handler only after the sandbox's own protections passed the call: its size, a per-minute window and a daily ceiling, an automation's allowed origins or its door key, a proof-of-work challenge, a Cloudflare Turnstile token, a provider's signature, the last two checked against secrets you never see. Each is a power the owner approves.",
	schema: array$1(object$1({
		path: string$2().superRefine((path, ctx) => {
			const problem = publicRoutePathProblem(path);
			if (problem !== void 0) ctx.addIssue({
				code: "custom",
				message: problem
			});
		}).describe("Where it answers, under /door/<id>/: segments joined by \"/\", each a lowercase word or a lone `*` for any one segment, e.g. \"hook\", \"*/report\"."),
		methods: array$1(_enum$1(PUBLIC_ROUTE_METHODS)).min(1).describe("The methods it answers; anything else is refused before your backend hears of it."),
		automation: literal(true).optional().describe("The path's first `*` names an automation listening on this extension's own listener provider: one that is not there answers 404 and one switched off 409, its `allowedOrigins` are the list `origins` checks, its door key is what `key` admits, and the day's ceiling is counted per automation."),
		origins: _enum$1(["listed", "any"]).optional().describe("`listed`: a browser's Origin must be on the automation's allowed origins, or the call is refused (403); needs `automation`. `any` or absent: no Origin is checked, as for a provider's webhook."),
		key: literal(true).optional().describe("A caller with no Origin to check (an app, a server) may present the automation's door key instead, as `?key=` or `Authorization: Bearer`; needs `automation` and `origins: \"listed\"`. The key itself never reaches your backend."),
		keyFromBrowsers: literal(true).optional().describe("(2026-11-26) An automation that opts in (its trigger's `keyFromBrowsers`) lets its door key admit a browser whose Origin is not on its list too; needs `key`. The owner opts each automation in, off by default, since a key in a public page is anyone's to copy: the minute's window and the day's ceiling are then what bound it."),
		signature: object$1({
			scheme: _enum$1(PUBLIC_ROUTE_SIGNATURE_SCHEMES).describe("Which provider's signing scheme the sender uses."),
			secret: string$2().regex(/^[A-Za-z_][A-Za-z0-9_]{0,127}$/).describe("The name of the sandbox secret holding the signing secret, which the owner sets; its value never reaches your backend.")
		}).optional().describe("Refuse anything not signed by the sender with the named secret (and, for a timestamped scheme, sent within five minutes); a redelivery of a call already taken is answered without reaching your backend."),
		turnstile: object$1({ secret: string$2().regex(/^[A-Za-z_][A-Za-z0-9_]{0,127}$/).describe("The name of the sandbox secret holding the Cloudflare Turnstile secret key, which the owner sets; its value never reaches your backend.") }).optional().describe(`Refuse a call without a Cloudflare Turnstile token the sandbox verifies with Cloudflare under the named secret: the page renders the widget with its site key (public, yours to serve) and sends the token it gets as \`${PUBLIC_ROUTE_TURNSTILE_HEADER}\`. A token is good once.`),
		proofOfWork: literal(true).optional().describe("Refuse a call without a solved challenge: the caller fetches one at GET /door/<id>/~challenge?caller=<its id> and sends `x-intentic-pow: <salt>:<nonce>` and `x-intentic-pow-caller: <its id>`."),
		rate: number$3().int().min(1).max(600).optional().describe(`Calls a minute one caller (by address) may make before 429; 30 when absent.`),
		dailyMax: union$1([number$3().int().min(1).max(PUBLIC_ROUTE_DAILY_MAX), literal(PUBLIC_ROUTE_NO_DAILY_MAX)]).optional().describe(`Calls a day it takes in all (per automation, for an automation's route) before 429; ${PUBLIC_ROUTE_DAILY_DEFAULT} when absent. \`"none"\` (2026-11-26) counts no day at all, for a route that only serves what a page loads (a script, its settings), so a busy site's page views cannot shut it; only a GET-only route may say it, and its minute's window and size still hold.`),
		bodyMax: number$3().int().min(0).max(PUBLIC_ROUTE_BODY_MAX).optional().describe(`The largest body it takes, in bytes; ${PUBLIC_ROUTE_BODY_DEFAULT} when absent, at most ${PUBLIC_ROUTE_BODY_MAX}.`),
		wakes: literal(true).meta({ power: {
			key: "wakes:${path}",
			sentence: "a call to /${path} wakes the sandbox while it sleeps, which spends its awake hours"
		} }).optional().describe("(2026-11-27) A call here may wake a sandbox the platform hosts while it sleeps, when it reaches the route at the URL `api.sleep.wakeUrl(path, { automationId })` hands out (a wake secret rides in its query) and an automation on this extension's listener provider is switched on (the one the path names, for an automation's route). The sender is answered 503 with `Retry-After` while the machine boots, so it must retry; one that never retries loses what it sent. Its only `*` is the automation's.")
	}).superRefine((route, ctx) => {
		if (route.origins === "listed" && route.automation !== true) ctx.addIssue({
			code: "custom",
			path: ["origins"],
			message: "`origins: \"listed\"` checks an automation's allowed origins, so it needs `automation: true`"
		});
		if (route.key === true && route.origins !== "listed") ctx.addIssue({
			code: "custom",
			path: ["key"],
			message: "`key` admits a caller in place of a listed Origin, so it needs `origins: \"listed\"`"
		});
		if (route.keyFromBrowsers === true && route.key !== true) ctx.addIssue({
			code: "custom",
			path: ["keyFromBrowsers"],
			message: "`keyFromBrowsers` lets the key stand in for an unlisted browser, so it needs `key: true`"
		});
		if (route.dailyMax === "none" && route.methods.some((method) => method !== "GET")) ctx.addIssue({
			code: "custom",
			path: ["dailyMax"],
			message: "`dailyMax: \"none\"` is for a route that only serves what a page loads, so its methods must be GET alone"
		});
		if (route.automation === true && !route.path.split("/").includes("*")) ctx.addIssue({
			code: "custom",
			path: ["automation"],
			message: "`automation` reads the automation's id from the path's first `*`, which this path has none of"
		});
		if (route.wakes === true && route.path.split("/").filter((segment) => segment === "*").length > (route.automation === true ? 1 : 0)) ctx.addIssue({
			code: "custom",
			path: ["wakes"],
			message: "a route that wakes the sandbox names one path: its only `*` is an automation's, with `automation: true`"
		});
	}).meta({ power: {
		key: "public:${path}",
		sentence: "anyone on the internet can call its backend at ${methods|, } /${path}${signature? when signed with your secret ${signature.secret}:}"
	} })).refine((routes) => new Set(routes.map((route) => route.path)).size === routes.length, { message: "public route paths must be unique" })
};
var settingsPoint = {
	name: "settings",
	description: "Typed settings the host renders into the Settings page for you and persists daemon-side. You never draw the form or store the value; you read it back with api.settings.get.",
	schema: array$1(object$1({
		key: string$2().regex(/^[a-z0-9][a-zA-Z0-9-]*$/),
		type: _enum$1([
			"boolean",
			"string",
			"number",
			"enum"
		]).describe("Which control the Settings page draws. `enum` reads its choices from `enum`."),
		title: string$2().min(1),
		description: string$2().optional().describe("The line under the control."),
		default: union$1([
			string$2(),
			number$3(),
			boolean$2()
		]).optional(),
		enum: array$1(string$2()).optional().describe("The choices, for type \"enum\". Meaningless otherwise."),
		enumItemLabels: array$1(string$2()).optional().describe("What each choice in `enum` is called on the Settings page, by position. A choice without one shows its value."),
		enumDescriptions: array$1(string$2()).optional().describe("One line under each choice in `enum`, by position: what picking it means. With these the Settings page lists the choices with their lines instead of a dropdown, so keep `description` for what holds whichever is picked."),
		secret: boolean$2().optional().describe("Mask the value in the UI and strip it from reads: a set secret round-trips as 'still set', never as its value."),
		env: string$2().regex(/^[A-Z][A-Z0-9_]*$/).optional().describe("Inject the stored value into the agent's shell environment under this name, every turn. How a credential you hold reaches the agent's command-line tools.").meta({ power: {
			key: "setting-env:${key}",
			sentence: "puts the \"${key}\" setting into the agent's environment as ${env}"
		} })
	}))
};
var sideViewsPoint = {
	name: "sideViews",
	description: "Things this extension can show in the editor's side panel, one input at a time, beside whatever the reader is doing. Each entry reserves an id; the extension supplies the component with api.sideViews.register and opens one with api.sideViews.open, and the host refuses any id this list does not cover.",
	schema: array$1(object$1({
		id: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
		label: string$2().min(1).describe("What one of these is called (\"CI run\"), shown in the install dialog and on a tab whose own title could not be read. Each tab's title is the extension's to say for the thing it shows."),
		links: boolean$2().optional().describe("Allow this side view to take links the chat renders: a link it recognises (its registration's `claim`) opens beside the chat instead of in a new browser tab. Declared because it changes what the reader's click does; leave it out and the host never asks.").meta({ power: {
			key: "side-view-links:${id}",
			sentence: "opens links it recognises as \"${label}\" beside the chat"
		} })
	}).meta({ power: {
		key: "side-view:${id}",
		sentence: "shows \"${label}\" in the side panel"
	} }))
};
var viewersPoint = {
	name: "viewers",
	description: "File formats this extension can render. The host resolves an opened file to your viewer by its extension, fetches the content, and renders your component with it: you keep none of the fetch lifecycle and none of the daemon credentials.",
	schema: array$1(object$1({
		id: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
		extensions: array$1(string$2().regex(/^[a-z0-9]+$/)).min(1).describe("Bare file extensions, no dot: e.g. [\"docx\", \"xlsx\"]."),
		fetch: _enum$1([
			"text",
			"blob",
			"url",
			"path"
		]).describe("How much of the file the host hands you. `text` for a format that is text (svg, a subtitle track). `blob` for one that must be parsed end to end before any of it shows (a .docx, a spreadsheet), bounded by the daemon's raw-read cap. `url` for anything range-read rather than parsed (audio, video): your component gets a streaming URL to point an element at, never the bytes. `path` for a viewer whose own backend reads and writes the file: you get the workspace path and the scope it is viewed in, plus `readOnly` where the window may not write the file and, in a desktop app's local window, a `text` slot holding the document's text for while your own view can't show it. Emit `dirty` (a boolean) whenever you start or stop holding edits the file doesn't have, so a window closing over them can ask first."),
		edit: boolean$2().optional().describe("Whether this viewer writes the file back. An editing viewer is chosen over a render-only viewer claiming the same extension, whatever order the two activated in."),
		compare: boolean$2().optional().describe("Whether this viewer also draws two versions of a file as one, with what changed marked in place: its registration then carries a `compare` component the host renders with `before` and `after` blobs. Only for `fetch: \"blob\"`.")
	}).meta({ power: {
		key: "viewer:${id}",
		sentence: "${edit?opens and edits:opens}${compare? and compares:} .${extensions|, .} files (${fetch})"
	} }))
};
var viewsPoint = {
	name: "views",
	description: "Sidebar elements this extension may register at runtime. Each entry reserves an id and a surface; the extension supplies the component with api.views.register, and the host refuses any registration this list does not cover.",
	schema: array$1(object$1({
		id: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
		label: string$2().min(1).describe("The name shown on the tile or tab. The manifest's value wins over the one passed at registration."),
		surface: _enum$1([
			"rail",
			"directory",
			"sandbox"
		]).describe("Where it appears. `rail` is a tile in the global left rail; `directory` is a panel opened from a repo in the Workspace tree; `sandbox` is a tab on the Sandbox hub, for a view whose subject is the box rather than the work."),
		badge: boolean$2().optional().describe("Allow this view to say something on its tile: a count, a glyph, or that work is running there. Declared because a badge interrupts from every other screen in the app; leave it out and any badge the extension registers is dropped.").meta({ power: {
			key: "view-badge:${id}",
			sentence: "may badge the \"${label}\" tile from any screen"
		} })
	}).meta({ power: {
		key: "view:${id}",
		sentence: "a ${surface} view \"${label}\""
	} }))
};
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/watch-kinds.js
var WATCH_KIND_ID = /^(?!url$)[a-z][a-z0-9-]{0,63}$/u;
var WATCH_PARAM_KEY = /^(?!kind$)[a-z][a-zA-Z0-9]{0,39}$/u;
var TEXT_MAX = 2e3;
var compiles = (pattern) => {
	try {
		new RegExp(pattern, "u");
		return true;
	} catch {
		return false;
	}
};
var WatchKindFieldSchema = object$1({
	key: string$2().regex(WATCH_PARAM_KEY, "a parameter's key is a camelCase word, and not `kind`").describe("The parameter's name as the automation stores it, beside `kind`: what `--with <key>=<value>` sets on the command line."),
	label: string$2().min(1).max(80).describe("The box's label in the composer."),
	type: _enum$1(["text", "switch"]).optional().describe("`text` (the default): a line of text, stored as typed. `switch`: on or off, stored as `true` only when on."),
	required: boolean$2().optional().describe("Whether a source of this kind must carry it. A switch is never required."),
	placeholder: string$2().min(1).max(200).optional().describe("An example value, shown in the empty box."),
	hint: string$2().min(1).max(300).optional().describe("One sentence on what it changes, behind the field's (i)."),
	pattern: string$2().min(1).max(300).refine(compiles, "the pattern does not compile as a regular expression").optional().describe("A regular expression a text value must match, checked when the automation is saved, in the composer and by the command."),
	patternHint: string$2().min(1).max(120).optional().describe("What a value that matches looks like, said when one does not: `owner/name`."),
	maxLength: number$3().int().positive().max(TEXT_MAX).optional().describe(`The longest a text value may be. Absent means ${TEXT_MAX} characters.`)
});
var PLACEHOLDER = /\{([a-zA-Z0-9]+)\}/gu;
var sentenceKeys = (sentence) => [...sentence.matchAll(PLACEHOLDER)].map((match) => match[1] ?? "");
var WatchKindDeclarationSchema = object$1({
	id: string$2().regex(WATCH_KIND_ID, "a watch kind's id is a lowercase word: letters, digits and dashes, and not `url`, the sandbox's own").describe("The kind's id, which an automation's source names as `kind`. Keep it once shipped: a stored automation names it."),
	label: string$2().min(1).max(40).describe("What the composer's chip says: a few words, like `npm package`."),
	icon: string$2().min(1).optional().describe("A name from the host's icon set for the chip."),
	logo: string$2().min(1).optional().describe("A simple-icons slug, drawn where a logo fits better than an icon."),
	description: string$2().min(1).max(300).describe("One sentence under the chips on what the check looks at and when it passes."),
	sentence: string$2().min(1).max(200).describe("What one source of this kind watches, in a few words, for the automation's row, its approval card and the wake: `{key}` puts a parameter in, and a `[…]` segment is left out when a parameter it names is absent or off, like `GitHub releases of {repo}[ (prereleases too){prereleases}]`. A switch puts nothing in: it only keeps its segment."),
	fields: array$1(WatchKindFieldSchema).max(12).describe("Its parameters, in the order the composer draws them."),
	capabilities: array$1(string$2().min(1)).optional().describe("Ids of this extension's own capability cards whose credential-gateway addresses each check is handed, as the automation's role reaches them: a GitHub card for a private repository's releases. Never a credential itself.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/points/index.js
var CONTRIBUTION_POINTS = [
	viewsPoint,
	filesPoint,
	notesPoint,
	viewersPoint,
	documentsPoint,
	sideViewsPoint,
	commandsPoint,
	settingsPoint,
	processesPoint,
	agentPoint,
	environmentPoint,
	capabilitiesPoint,
	listenerPoint,
	automationTemplatesPoint,
	{
		name: "watchKinds",
		description: "Ready-made checks an automation can name instead of a guard command: a package's version, a service's newest release. Your backend answers each check (`api.checks.serve(id, handler)`), and the sandbox runs it on the automation's schedule with no shell and no model, firing only when it passes or when what it saw changed. The composer, the `automations` command and the approval card draw each kind from this declaration. Needs a `server` bundle.",
		schema: array$1(WatchKindDeclarationSchema.superRefine((kind, ctx) => {
			const keys = kind.fields.map((field) => field.key);
			const doubled = keys.find((key, index) => keys.indexOf(key) !== index);
			if (doubled !== void 0) ctx.addIssue({
				code: "custom",
				path: ["fields"],
				message: `the field "${doubled}" is declared twice`
			});
			const unknown = sentenceKeys(kind.sentence).find((key) => !keys.includes(key));
			if (unknown !== void 0) ctx.addIssue({
				code: "custom",
				path: ["sentence"],
				message: `the sentence names "{${unknown}}", which is none of the kind's fields`
			});
			for (const [index, field] of kind.fields.entries()) if (field.type === "switch" && (field.required === true || field.pattern !== void 0 || field.maxLength !== void 0)) ctx.addIssue({
				code: "custom",
				path: ["fields", index],
				message: `a switch is never required and has no pattern or length`
			});
		}).meta({ power: {
			key: "watch-kind:${id}",
			sentence: "its backend checks \"${label}\" watches for the sandbox's automations"
		} }))
	},
	{
		name: "appSources",
		description: "Programs with a window that your backend offers in the Apps view: its catalog, how each would run in the sandbox, what you installed, and installs under way. Your backend answers the view's read and every press on what you offered (`api.apps.serve(handlers)`); the sandbox merges your answer with its own Linux apps and the owner's computers. Needs a `server` bundle.",
		schema: object$1({
			label: string$2().min(1).max(40).describe("How the catalog names what you bring, in a few words: \"Windows apps\"."),
			files: array$1(string$2().regex(/^\.[a-z0-9]{1,8}$/, "a file type is lowercase with its dot: .exe")).max(12).optional().describe("The kinds of file you install from, lowercase with the dot: [\".exe\", \".msi\"]. Install from a file hands you these. None when absent.")
		}).meta({ power: {
			key: "app-source",
			sentence: "its backend installs and opens \"${label}\" in the Apps view"
		} })
	},
	modelRolesPoint,
	binPoint,
	toolsPoint,
	publicRoutesPoint
];
var contributesSchema = object$1(Object.fromEntries(CONTRIBUTION_POINTS.map((point) => [point.name, point.schema.describe(point.description).optional()])));
//#endregion
//#region node_modules/.pnpm/@intentic+extension-manifest@1.469.0/node_modules/@intentic/extension-manifest/dist/manifest.js
var permissionEntry = () => string$2().superRefine((entry, ctx) => {
	const problem = permissionProblem(entry);
	if (problem !== void 0) ctx.addIssue({
		code: "custom",
		message: problem
	});
});
var AGENT_RUNS_POWER = {
	key: "daemon:POST /agent",
	sentence: "starts agent runs on your models and subscriptions"
};
var DAEMON_ROUTE_SENTENCES = { [AGENT_RUNS_POWER.key]: AGENT_RUNS_POWER.sentence };
var ROUTE_POWER_SENTENCES = {
	sandbox: "its UI calls the sandbox route ${value}",
	daemon: "its backend calls the daemon route ${value}"
};
var ManifestShape = object$1({
	$schema: string$2().optional().describe("The authoring schema, for editor completion and validation. Nothing at runtime reads it."),
	publisher: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
	name: string$2().regex(/^[a-z0-9][a-z0-9-]*$/),
	version: string$2().min(1).describe("Your own semver, display and identity only. The installed code's identity is the pinned commit sha."),
	title: string$2().min(1).max(60).optional().describe("The name a person knows it by, wherever it is listed: 'Issues & PRs', not 'forge-inbox'. Without one the name is spelled out in words ('forge-inbox' reads 'Forge inbox')."),
	description: string$2().min(1).max(200).optional().describe("What it does for the reader, in one line under its name: 'Open issues and pull requests from your repositories'. Lists cut it to a tile's width, so lead with what matters and leave out the name."),
	category: string$2().min(1).optional().describe("Which section of the Extensions tab this sits under: a grouping by what it is FOR, which cannot be derived from what it contributes. A section this app has never heard of lands in 'Other' rather than failing to install."),
	...MARK_FIELDS,
	engines: object$1({ intentic: string$2().min(1) }).describe("A semver range over the host's extension API version, checked before your code is activated."),
	entry: string$2().min(1).refine((value) => !value.split("/").includes(".."), { message: "entry must stay inside the checkout" }).meta({ power: {
		key: "entry",
		sentence: "runs a UI bundle in your browser"
	} }).optional().describe("Repo-relative path of your prebuilt single-file ESM bundle, built with `vue` and `@intentic/extension-api` as externals. Absent ⇒ an extension with no UI."),
	server: string$2().min(1).refine((value) => !value.split("/").includes(".."), { message: "server must stay inside the checkout" }).meta({ power: {
		key: "server",
		sentence: "runs a backend bundle inside the daemon's extension host"
	} }).optional().describe("Repo-relative path of your prebuilt single-file node ESM server bundle, exporting `activateServer`. Served under your own route namespace, which the daemon proxies. Nothing is provided at runtime but node builtins, so bundle everything else in. Absent ⇒ no backend."),
	permissions: object$1({
		sandbox: array$1(permissionEntry().meta({ power: {
			key: "sandbox:${value}",
			sentence: ROUTE_POWER_SENTENCES.sandbox
		} })).optional().describe("Daemon routes your UI half may call. Your own backend namespace needs no entry: its backend is your own code."),
		daemon: array$1(permissionEntry().meta({ power: {
			key: "daemon:${value}",
			sentence: ROUTE_POWER_SENTENCES.daemon,
			sentences: DAEMON_ROUTE_SENTENCES
		} })).optional().describe("Daemon routes your SERVER half may call. Separate from `sandbox` because the two halves run as different principals: the UI as the owner's session, the backend as a minted per-extension token, so a grant to one must never quietly widen the other."),
		events: array$1(union$1([
			literal("run").meta({ power: {
				key: "events:run",
				sentence: "its backend hears when a conversation it started finishes a turn"
			} }),
			literal("activity").meta({ power: {
				key: "events:activity",
				sentence: "its backend hears whether any agent turn is running in the sandbox"
			} }),
			literal("ci").meta({ power: {
				key: "events:ci",
				sentence: "its backend hears every CI run and job the workspace's forges report"
			} }),
			literal("devices").meta({ power: {
				key: "events:devices",
				sentence: "its backend hears which of the owner's computers are connected, as each comes and goes"
			} })
		])).optional().describe("Events your backend hears through `api.events` beyond its settings and the workspace's changes: `run`, a turn ending in a conversation it started through POST /agent with its own token; `activity`, whether any agent turn is running in the sandbox; `ci`, each run and job the workspace's GitHub and GitLab forges report as it is heard (the CI feed); `devices`, which of the owner's computers hold a connection to the sandbox, told as the stream opens and again each time one comes or goes."),
		work: boolean$2().meta({ power: {
			key: "work",
			sentence: "its backend keeps the sandbox awake, and a restart waiting, while it holds work in flight"
		} }).optional().describe("Whether your backend may hold work in flight with `api.work.hold(label)`: while held, the sandbox stays awake and an update or restart waits for it, as for an agent's turn."),
		exec: array$1(union$1([literal("command").meta({ power: {
			key: "exec:command",
			sentence: "its backend runs commands, admitted like an agent's"
		} }), literal("toolchain").meta({ power: {
			key: "exec:toolchain",
			sentence: "its backend runs heavy tools, queued with the sandbox's builds and tests"
		} })])).optional().describe("The workload classes `api.exec` may run a command under: `command`, admitted and ranked as an agent's shell command; `toolchain`, a heavy tool (a build, a test run, an analyser), which also takes turns in the sandbox's heavy-command queue."),
		fires: array$1(string$2().regex(EXTENSION_FIRE_HANDLER, "a handler is a lowercase word: letters, digits and dashes").meta({ power: {
			key: "fires:${value}",
			sentence: "the sandbox's automations wake its backend's \"${value}\" handler"
		} })).optional().describe("Handlers an automation may fire in your backend (`api.automations.onFire(name, handler)`): an automation whose target is `{ kind: \"extension\" }` names this extension and one of these, and fires it on its trigger under the scheduler's admission, holds and journal, without an agent."),
		turn: array$1(union$1([
			literal("browser").meta({ power: {
				key: "turn:browser",
				sentence: "its agent tools drive the sandbox's signed-in browsers, for the accounts the calling turn holds and on those accounts' own sites"
			} }),
			literal("owner-browser").meta({ power: {
				key: "turn:owner-browser",
				sentence: "its agent tools use the owner's own browser when the calling turn holds it"
			} }),
			literal("jobs").meta({ power: {
				key: "turn:jobs",
				sentence: "its agent tools start background jobs in the calling conversation"
			} })
		])).optional().describe("What your agent tools (`contributes.tools`, served by `api.tools.serve`) may do with the grants of the turn that calls them: `browser`, drive the sandbox's signed-in browser of an account the turn holds, on that account's own sites (`api.browser.call`); `owner-browser`, call the owner's own browser the turn holds (`api.ownerBrowser.call`); `jobs`, start a background job in the calling conversation that the agent collects with `wait` (`api.jobs.start`). Never more than the turn holds."),
		identity: array$1(literal("sign").meta({ power: {
			key: "identity:sign",
			sentence: "its backend signs records as this sandbox, which anyone can verify with the sandbox's public key"
		} })).optional().describe("What your backend may do as this sandbox's identity: `sign`, have the daemon sign a JSON record as this sandbox (`api.identity.sign(purpose, payload)`), under a domain naming your extension and the record's purpose, which anyone verifies with the sandbox's published keys. The key never reaches your code.")
	}).optional().describe("How far this extension may reach into the daemon, as \"<METHOD> <path-glob>\" entries where `*` matches one path segment: e.g. \"GET /panels\", \"POST /panels/*/start\". The install dialog shows these, the host refuses anything undeclared, and the usage ledger records which were actually earned."),
	contributes: contributesSchema.optional()
});
var servedChecks = (manifest, ctx) => {
	const kinds = manifest.contributes?.watchKinds ?? [];
	if (kinds.length > 0 && manifest.server === void 0) ctx.addIssue({
		code: "custom",
		path: ["contributes", "watchKinds"],
		message: "watch kinds need a `server` bundle to answer their checks"
	});
	const cards = new Set((manifest.contributes?.capabilities ?? []).map((card) => card.id));
	for (const [index, kind] of kinds.entries()) {
		const foreign = (kind.capabilities ?? []).find((card) => !cards.has(card));
		if (foreign !== void 0) ctx.addIssue({
			code: "custom",
			path: [
				"contributes",
				"watchKinds",
				index,
				"capabilities"
			],
			message: `"${foreign}" is not one of this extension's own capability cards`
		});
	}
	const ids = kinds.map((kind) => kind.id);
	const doubled = ids.find((id, index) => ids.indexOf(id) !== index);
	if (doubled !== void 0) ctx.addIssue({
		code: "custom",
		path: ["contributes", "watchKinds"],
		message: `the watch kind "${doubled}" is declared twice`
	});
};
var servedApps = (manifest, ctx) => {
	if (manifest.contributes?.appSources !== void 0 && manifest.server === void 0) ctx.addIssue({
		code: "custom",
		path: ["contributes", "appSources"],
		message: "an app source needs a `server` bundle to answer the Apps view"
	});
};
var declaredRoles = (manifest, ctx) => {
	const ids = (manifest.contributes?.modelRoles ?? []).map((role) => role.id);
	const doubled = ids.find((id, index) => ids.indexOf(id) !== index);
	if (doubled !== void 0) ctx.addIssue({
		code: "custom",
		path: ["contributes", "modelRoles"],
		message: `the model role "${doubled}" is declared twice`
	});
};
var servedPublicRoutes = (manifest, ctx) => {
	const routes = manifest.contributes?.publicRoutes ?? [];
	if (routes.length > 0 && manifest.server === void 0) ctx.addIssue({
		code: "custom",
		path: ["contributes", "publicRoutes"],
		message: "public routes need a `server` bundle to answer them"
	});
	for (const [index, route] of routes.entries()) if (route.automation === true && manifest.contributes?.listener === void 0) ctx.addIssue({
		code: "custom",
		path: [
			"contributes",
			"publicRoutes",
			index,
			"automation"
		],
		message: "a route scoped to an automation reads it from this extension's own `contributes.listener`, which it does not declare"
	});
};
var notesFolderSetting = (manifest, ctx) => {
	const key = manifest.contributes?.notes?.setting;
	if (key !== void 0 && manifest.contributes?.settings?.find((setting) => setting.key === key)?.type !== "string") ctx.addIssue({
		code: "custom",
		path: [
			"contributes",
			"notes",
			"setting"
		],
		message: `"${key}" is not one of this extension's own string settings`
	});
};
var servedTools = (manifest, ctx) => {
	const contributes = manifest.contributes;
	const tools = contributes?.tools;
	const cards = contributes?.capabilities ?? [];
	for (const card of cards) if (card.kind === "cli" && card.mcp !== void 0 && manifest.server === void 0) ctx.addIssue({
		code: "custom",
		path: ["contributes", "capabilities"],
		message: `card "${card.id}" declares \`mcp\`, which only a \`server\` bundle can answer`
	});
	servedChecks(manifest, ctx);
	servedApps(manifest, ctx);
	declaredRoles(manifest, ctx);
	servedPublicRoutes(manifest, ctx);
	notesFolderSetting(manifest, ctx);
	if (tools === void 0) return;
	if (tools.process !== void 0) {
		if ((contributes?.processes?.find((entry) => entry.name === tools.process))?.port !== "auto") ctx.addIssue({
			code: "custom",
			path: [
				"contributes",
				"tools",
				"process"
			],
			message: `tools.process must name a process in contributes.processes declared with port: "auto"`
		});
		if (tools.path === void 0) ctx.addIssue({
			code: "custom",
			path: [
				"contributes",
				"tools",
				"path"
			],
			message: "tools served by a process need the path its MCP endpoint answers at"
		});
	} else if (manifest.server === void 0) ctx.addIssue({
		code: "custom",
		path: ["contributes", "tools"],
		message: "tools need a `server` bundle to serve them, or a `process` that does"
	});
	if (tools.perCard !== void 0 && !cards.some((card) => card.kind === "cli" && card.id === tools.perCard)) ctx.addIssue({
		code: "custom",
		path: [
			"contributes",
			"tools",
			"perCard"
		],
		message: `tools.perCard must name one of this extension's cli cards`
	});
	neededHoldings(manifest, ctx);
};
var neededHoldings = (manifest, ctx) => {
	const tools = manifest.contributes?.tools;
	const needs = tools?.needs ?? [];
	if (needs.length > 0 && tools?.perCard !== void 0) ctx.addIssue({
		code: "custom",
		path: [
			"contributes",
			"tools",
			"needs"
		],
		message: "tools.needs is for a server with no card: a perCard server mounts only with its card already"
	});
	if (tools?.inbox !== void 0 && tools.perCard !== void 0) ctx.addIssue({
		code: "custom",
		path: [
			"contributes",
			"tools",
			"inbox"
		],
		message: "tools.inbox is for a server with no card: the inbox joins an extension's findings, not a card's"
	});
	const cards = new Set((manifest.contributes?.capabilities ?? []).filter((card) => card.kind === "cli").map((card) => card.id));
	const turn = new Set(manifest.permissions?.turn ?? []);
	for (const [index, need] of needs.entries()) {
		const browser = need === "browser" || need === "owner-browser";
		if (browser ? !turn.has(need) : !cards.has(need)) ctx.addIssue({
			code: "custom",
			path: [
				"contributes",
				"tools",
				"needs",
				index
			],
			message: browser ? `tools.needs names "${need}", which permissions.turn must declare for the tools to use it` : `tools.needs entry "${need}" is neither browser, owner-browser nor one of this extension's cli cards`
		});
	}
};
ManifestShape.superRefine(servedTools);
new Map(Object.entries(DAEMON_ROUTE_SENTENCES));
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/internal.js
var entryId = string$2().min(1).max(60).regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/);
string$2().regex(/^[A-Za-z0-9][A-Za-z0-9._/-]*$/).max(200);
_enum$1(["on", "off"]).default("off");
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/models/model-roles.js
var ModelRoleKindSchema = _enum$1(["helper", "run"]);
var PRESET_SETUPS = [
	"low",
	"medium",
	"high"
];
var DECIDES = ["decisions", "text"];
var CORE_MODEL_ROLES = [
	{
		id: "commit-message",
		label: "Commit messages",
		blurb: "The subject written when an agent's work lands, and the release note under it.",
		kind: "helper",
		icon: "file-edit",
		setup: "low"
	},
	{
		id: "session-title",
		label: "Conversation titles",
		blurb: "The name a conversation wears on the board, written a second into its first turn.",
		kind: "helper",
		icon: "pencil",
		setup: "low"
	},
	{
		id: "safety-judge",
		label: "Safety judge",
		blurb: "Which model reads your safety policy before a flagged command runs.",
		kind: "helper",
		icon: "shield",
		setup: "medium"
	},
	{
		id: "loop-verdict",
		label: "Loop verdicts",
		blurb: "Whether a loop's iteration met the goal, or the loop goes round again.",
		kind: "helper",
		icon: "check-square",
		setup: "medium",
		accepts: DECIDES
	},
	{
		id: "handoff-summary",
		label: "Hand-off summaries",
		blurb: "The summary a fresh session opens with when you choose to summarise a long conversation that hit a usage limit, instead of re-reading it all.",
		kind: "helper",
		icon: "align-left",
		setup: "low"
	},
	{
		id: "spoken-reply",
		label: "Spoken replies",
		blurb: "The few sentences you hear when you talk to the agent hands-free: what it did and what it needs from you, while the full reply stays on screen.",
		kind: "helper",
		icon: "volume-up",
		setup: "low"
	},
	{
		id: "left-open",
		label: "Left-open work",
		blurb: "Reads what a finished reply says it left undone and keeps the work and decisions, not the checks it skipped.",
		kind: "helper",
		icon: "list-check",
		setup: "low"
	},
	{
		id: "model-router",
		label: "New chat routing",
		blurb: "Which model reads a new chat's first message and picks what it opens on: the model, effort and account, and the role.",
		kind: "helper",
		icon: "sparkles",
		setup: "low",
		accepts: DECIDES
	},
	{
		id: "subagent-sizing",
		label: "Subagent sizing",
		blurb: "Whether a subagent's task reads as heavy (builds, tests) or light, when a runner's last free slots should go to the heavier work.",
		kind: "helper",
		icon: "server",
		setup: "low",
		accepts: DECIDES
	},
	{
		id: "image",
		label: "Images",
		blurb: "The model that draws a picture when an agent asks for one; only models that can make images serve it, which today is GPT through Codex.",
		kind: "helper",
		icon: "image",
		setup: "medium",
		accepts: ["image"]
	},
	{
		id: "workflow-fix",
		label: "Fixes",
		blurb: "The agent started by Fix with agent on a failed sync, push, commit, run or build, and the one the sandbox starts by itself on a backup it could not send.",
		kind: "run",
		icon: "wrench",
		setup: "high"
	},
	{
		id: "approval-queue",
		label: "Approvals queue",
		blurb: "The turn that publishes or acts on what you approved.",
		kind: "run",
		icon: "check-circle",
		setup: "medium"
	},
	{
		id: "extension-review",
		label: "Extension update reviews",
		blurb: "The agent that reads an extension update before it is applied.",
		kind: "run",
		icon: "box",
		setup: "medium"
	},
	{
		id: "loop-iteration",
		label: "Loop iterations",
		blurb: "Each round of a loop working towards its goal.",
		kind: "run",
		icon: "repeat",
		setup: "high"
	}
];
new Set(CORE_MODEL_ROLES.map((role) => role.id));
var coreModelRole = (id) => CORE_MODEL_ROLES.find((role) => role.id === id);
var ModelRoleSchema = string$2().max(40).regex(MODEL_ROLE_ID, "a job's id is lowercase words joined by dashes").describe("A job's id: one of the sandbox's own (`commit-message`, `loop-iteration`) or one an enabled extension declares (`pipeline-fix`).");
var ModelRoleEntrySchema = object$1({
	id: ModelRoleSchema,
	label: string$2().min(1).describe("What the settings page calls the job."),
	blurb: string$2().min(1).describe("One sentence on what starts it, beyond the label."),
	kind: ModelRoleKindSchema.describe("`helper`: a one-shot call the sandbox makes. `run`: a whole session."),
	icon: string$2().min(1).describe("A name from the host's icon set."),
	setup: _enum$1(PRESET_SETUPS).describe("The preset it runs on until it is placed, and where it goes when placed again."),
	extension: string$2().min(1).optional().describe("The extension that declares it (`publisher.name`); absent on the sandbox's own jobs."),
	accepts: array$1(string$2()).optional().describe("The kinds of model that can do it, in the words of a model's `produces`; absent is a model that writes text."),
	enabled: boolean$2().describe("False while the extension that declares it is switched off: its job is not shown, and the owner's choice for it is kept."),
	on: string$2().optional().describe("The setup it runs on now: `low`, `medium`, `high`, or one you made. Absent while it is on none, where a session a person starts opens on their chat's model and nothing starts it unasked.")
});
var WornRoleSchema = object$1({
	id: ModelRoleSchema.describe("The role's job, `role-<id>`: what its setup is stored under in `roleSetups`."),
	role: entryId.describe("The role."),
	label: string$2().min(1).describe("What the role is called."),
	brief: string$2().optional().describe("What the role is for, in its own one line."),
	on: string$2().optional().describe("The setup its conversations open on now: `low`, `medium`, `high`, or one you made. Absent while it is on none, where they run on the model of the chat or the job the role is worn in.")
});
object$1({
	roles: array$1(ModelRoleEntrySchema).describe("The sandbox's own jobs, then each installed extension's, in the settings page's order."),
	worn: array$1(WornRoleSchema).optional().describe("The roles a conversation can wear that you may see, each a job of its own. Absent from a sandbox older than roles on setups, where a role runs on the models its card lists.")
});
object$1({
	job: ModelRoleSchema.describe("The calling extension's job to arrange."),
	beside: ModelRoleSchema.optional().describe("Another job of the same extension: `job` goes on the setup that one is on now, or on none where that one is on none. Left out, `job` is taken off every setup.")
});
object$1({ on: string$2().optional().describe("The setup the job is on after the call; absent while it is on none.") });
var EXTENSION_ROLES_BEFORE_CONTRIBUTIONS = [
	{
		id: "pipeline-fix",
		label: "Pipeline fixes",
		blurb: "The agent started by Fix on a failed pipeline.",
		kind: "run",
		icon: "wave-pulse",
		setup: "high",
		extension: "intentic.pipelines"
	},
	{
		id: "deployment-fix",
		label: "Deployment fixes",
		blurb: "The agent started by Fix on a deployment that is down.",
		kind: "run",
		icon: "server",
		setup: "high",
		extension: "intentic.deployments"
	},
	{
		id: "maintenance-chore",
		label: "Maintenance chores",
		blurb: "A chore run started from the Maintenance board.",
		kind: "run",
		icon: "wrench",
		setup: "medium",
		extension: "intentic.maintenance"
	},
	{
		id: "refactor-run",
		label: "Refactors",
		blurb: "Kept so settings saved before the Health tab was removed still read; nothing starts a refactor run now.",
		kind: "run",
		icon: "hammer",
		setup: "high",
		extension: void 0
	},
	{
		id: "documentation-run",
		label: "Documentation runs",
		blurb: "A pass over a repo's own documentation.",
		kind: "run",
		icon: "book",
		setup: "medium",
		extension: "intentic.documentation"
	},
	{
		id: "acceptance-run",
		label: "Acceptance runs",
		blurb: "One session per story in an acceptance fan-out.",
		kind: "run",
		icon: "list-check",
		setup: "high",
		extension: "intentic.acceptance"
	}
];
var ORDER_BEFORE_CONTRIBUTIONS = [
	"commit-message",
	"session-title",
	"safety-judge",
	"loop-verdict",
	"handoff-summary",
	"spoken-reply",
	"model-router",
	"subagent-sizing",
	"pipeline-fix",
	"deployment-fix",
	"workflow-fix",
	"maintenance-chore",
	"refactor-run",
	"documentation-run",
	"acceptance-run",
	"approval-queue",
	"extension-review",
	"loop-iteration"
];
var RunRoleSchema = _enum$1(ORDER_BEFORE_CONTRIBUTIONS);
ORDER_BEFORE_CONTRIBUTIONS.map((id) => {
	const spec = coreModelRole(id) ?? EXTENSION_ROLES_BEFORE_CONTRIBUTIONS.find((role) => role.id === id);
	if (spec === void 0) throw new Error(`model-roles: "${id}" is in neither table`);
	return spec;
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/policy/needs-action.js
var NeedsActionSchema = object$1({
	subject: string$2(),
	detail: string$2()
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/agent-background.js
var AgentJobsSchema = array$1(object$1({
	id: string$2().describe("The daemon's handle for this job, the one its transcript row names."),
	label: string$2().describe("What the job is, in the agent's own words when it gave any, else its command on one line."),
	session: string$2().describe("The terminal session its pane runs in, which is what opening it focuses."),
	startedAt: number$3().describe("When it started, in milliseconds."),
	endedAt: number$3().optional().describe("When the command exited, in milliseconds. Absent while it runs."),
	exitCode: number$3().int().optional().describe("The code it exited with. Absent while it runs, or when its exit left none."),
	watch: string$2().optional().describe("The watch its exit wakes this conversation through. Present once the turn that left it running has ended and the conversation is waiting on it."),
	handed: boolean$2().optional().describe("Left running for the person: the agent kept it for them with the `keep` tool (or it holds a port this conversation already left them), so it outlives the turn, wakes nothing and is theirs to stop."),
	ports: array$1(number$3().int()).optional().describe("The ports it was listening on when its turn ended."),
	stoppedBy: _enum$1([
		"turn",
		"person",
		"agent"
	]).optional().describe("Who stopped it: the sandbox, when the turn that used it ended without handing it over; a person; or the agent itself. Present from the moment the stop is asked. Absent for a job that exited by itself."),
	inputWait: object$1({
		since: number$3().describe("When it went still, in milliseconds."),
		program: string$2().describe("The process blocked reading the terminal, as its command line.")
	}).optional().describe("Present while it sits blocked reading its terminal with nothing moving: a prompt nobody in the sandbox will answer, which only stopping it or a person typing into its terminal ends. Absent while it runs on, and once it ends.")
})).optional().describe("Commands this conversation left running in the background, and how the most recent ones ended. Absent means none since the daemon started. A job is running exactly while it has no end.");
var AgentScriptRunsSchema = array$1(object$1({
	id: string$2().describe("The run's id, the one its agent was given (`wfr-…`)."),
	name: string$2().describe("The fan-out's name, from its script's `meta`."),
	calls: number$3().int().min(0).describe("How many subagents it has started so far. One run starts at most 200."),
	working: number$3().int().min(0).describe("How many of its subagents are at work now."),
	failed: number$3().int().min(0).describe("How many of its calls failed or were stopped."),
	phase: string$2().optional().describe("The phase its script last marked."),
	startedAt: number$3().describe("When it started, in milliseconds.")
})).optional().describe("Fan-outs this conversation started that are still going. A fan-out starts subagents of its own until its script ends, whether or not the conversation is running, so stopping its subagents one at a time does not end it: it starts the next. Stopping the fan-out does (`stopFamily`). Absent means none.");
object$1({
	id: string$2().min(1).describe("Which conversation."),
	run: string$2().min(1).optional().describe("One of its fan-outs, by the id its card carries. Absent stops its turn, every fan-out and every agent below it.")
});
object$1({
	turn: boolean$2().describe("Whether its own turn was running and was stopped."),
	runs: number$3().int().min(0).describe("How many fan-outs were stopped: its own, and those of the agents below it."),
	agents: number$3().int().min(0).describe("How many agents below it had work stopped: a running turn, a start still waiting, a re-run the sandbox had booked.")
});
var AgentWatchesSchema = array$1(object$1({
	id: string$2().describe("The daemon's handle for this watch, the same one the agent was given when it armed it."),
	note: string$2().describe("The agent's own line on what it is waiting for."),
	intervalSeconds: number$3().int().min(1).describe("How often the check runs; the whole wait where there is none."),
	once: literal(true).optional().describe("It checks nothing: the agent set itself a time, which comes at `deadlineAt`."),
	deadlineAt: number$3().describe("When it gives up and wakes the conversation anyway, in milliseconds. Every watch has one.")
})).optional().describe("Outside conditions this conversation is parked on, each of which will wake it. Absent means none, which is nearly every conversation: an armed watch is why a finished-looking agent starts working by itself, and why a hosted machine will not go idle.");
object$1({
	type: literal("runner-hello"),
	token: string$2(),
	version: string$2(),
	image: string$2(),
	baseImage: string$2().optional(),
	baseDigest: string$2().optional(),
	channel: string$2().optional(),
	overlayHash: string$2().optional(),
	definitionToml: string$2().optional(),
	capabilities: array$1(string$2()).optional()
});
object$1({
	at: number$3(),
	parent: string$2(),
	state: _enum$1([
		"open",
		"connecting",
		"closed"
	]),
	since: number$3().optional(),
	failures: number$3().optional(),
	revoked: boolean$2().optional(),
	working: number$3()
});
object$1({
	ok: literal(false),
	placed: literal(false),
	message: string$2()
});
object$1({ source: string$2().optional() });
object$1({
	ok: literal(false),
	tool: literal(false),
	message: string$2()
});
object$1({
	content: array$1(looseObject({ type: string$2() })),
	isError: boolean$2().optional()
});
object$1({
	agent: string$2().optional(),
	account: string$2().optional(),
	model: string$2().optional()
});
union$1([
	object$1({
		ok: literal(true),
		kind: literal("oauth"),
		accessToken: string$2(),
		account: string$2().optional()
	}),
	object$1({
		ok: literal(true),
		kind: literal("parent-translator"),
		model: string$2(),
		contextWindow: number$3().optional(),
		trial: boolean$2().optional()
	}),
	object$1({
		ok: literal(true),
		kind: literal("endpoint"),
		baseUrl: string$2(),
		authToken: string$2(),
		model: string$2(),
		contextWindow: number$3().optional(),
		trial: boolean$2().optional()
	}),
	object$1({
		ok: literal(false),
		code: _enum$1([
			"subscription-required",
			"claude-reauth",
			"trial-unavailable"
		]).optional(),
		message: string$2()
	})
]);
object$1({
	account: string$2().min(1),
	rejected: string$2().min(1)
});
object$1({ accessToken: string$2().optional() });
var RunnerDiskRefusalSchema = object$1({
	code: _enum$1(["host-rejected", "no-room"]),
	reason: string$2().min(1)
});
var RunnerFactsSchema = object$1({
	cpus: number$3().int().positive(),
	memoryMb: number$3().int().positive(),
	freeDiskMb: number$3().int().nonnegative(),
	diskRefusal: RunnerDiskRefusalSchema.optional(),
	load: number$3().nonnegative(),
	memoryFreeMb: number$3().int().nonnegative().optional(),
	memoryLimitMb: number$3().int().positive().optional(),
	cpuPressure: number$3().nonnegative().optional(),
	memoryStall: number$3().nonnegative().optional(),
	gpus: array$1(object$1({
		name: string$2(),
		memoryMb: number$3().int().nonnegative()
	})).optional(),
	nixPackages: array$1(string$2()).optional()
});
var RunnerParitySchema = _enum$1([
	"current",
	"outdated",
	"unknown"
]);
object$1({ label: string$2().trim().max(64) });
object$1({
	name: string$2().min(1),
	parentName: string$2().optional()
});
object$1({ runners: array$1(object$1({
	id: string$2(),
	label: string$2().optional(),
	host: string$2().optional(),
	online: boolean$2(),
	version: string$2().optional(),
	image: string$2().optional(),
	channel: string$2().optional(),
	overlayHash: string$2().optional(),
	facts: RunnerFactsSchema.optional(),
	lastSeen: number$3().optional(),
	parity: RunnerParitySchema,
	drift: array$1(NeedsActionSchema).optional()
})) });
object$1({ settings: array$1(string$2()) });
object$1({
	op: _enum$1(["pull", "push"]),
	conversationId: string$2().min(1),
	branch: string$2().min(1),
	repos: array$1(object$1({
		repo: string$2().min(1),
		dir: string$2(),
		mainBranch: string$2().min(1),
		mainTip: string$2().regex(/^[0-9a-f]{40,64}$/u).optional(),
		branchTip: string$2().regex(/^[0-9a-f]{40,64}$/u).optional()
	}))
});
var RunnerSyncWorkSchema = object$1({
	kind: _enum$1([
		"carried",
		"kept",
		"rescue"
	]),
	repo: string$2(),
	sha: string$2(),
	files: number$3().int().nonnegative(),
	base: string$2().optional(),
	parentTip: string$2().optional(),
	ref: string$2().optional(),
	at: number$3().optional()
});
union$1([object$1({
	kind: literal("line"),
	text: string$2(),
	work: RunnerSyncWorkSchema.optional()
}), object$1({
	kind: literal("done"),
	ok: boolean$2(),
	detail: string$2().optional(),
	code: _enum$1(["busy"]).optional()
})]);
object$1({
	conversationId: string$2().min(1),
	branch: string$2().min(1),
	prompt: string$2(),
	provider: string$2(),
	harness: string$2(),
	model: string$2().optional(),
	effort: string$2().optional(),
	thinking: boolean$2().optional(),
	fast: boolean$2().optional(),
	account: string$2().optional(),
	sessionId: string$2().optional(),
	attachments: array$1(object$1({
		path: string$2().min(1),
		bytesBase64: string$2()
	})).optional(),
	childNote: object$1({
		title: string$2(),
		text: string$2()
	}).optional(),
	resultSchema: record$1(string$2(), json$2()).optional(),
	worktreeBase: array$1(object$1({
		repo: string$2(),
		base: string$2().min(1)
	})).optional(),
	relaySpend: boolean$2().optional()
});
object$1({
	state: _enum$1([
		"none",
		"live",
		"finished"
	]),
	events: number$3().int().nonnegative(),
	acked: number$3().int().nonnegative()
});
object$1({
	conversationId: string$2().min(1),
	after: number$3().int().nonnegative()
});
var OFFLOAD_REF_PREFIX = "refs/intentic-offload/";
var OffloadRunIdSchema = string$2().regex(/^[a-z0-9][a-z0-9-]{7,63}$/u);
var EnvNameSchema = string$2().regex(/^[A-Za-z_][A-Za-z0-9_]*$/u);
var Sha256Schema = string$2().regex(/^[0-9a-f]{64}$/u);
var OffloadOutputPathSchema = string$2().min(1).max(1024).refine((path) => !path.split("/").includes(".."), "must not climb out by ..").refine((path) => !path.startsWith("/") || path.startsWith("/tmp/"), "an absolute output must be under /tmp/");
object$1({
	runId: OffloadRunIdSchema,
	repo: string$2().min(1),
	ref: string$2().startsWith(OFFLOAD_REF_PREFIX),
	cwd: string$2().refine((path) => !path.startsWith("/") && !path.split("/").includes(".."), "must stay inside the repo"),
	command: string$2().min(1).max(64e3),
	env: record$1(EnvNameSchema, string$2()).default({}),
	exports: array$1(EnvNameSchema).max(8).default([]),
	outputs: array$1(OffloadOutputPathSchema).max(16).default([]),
	have: record$1(string$2(), Sha256Schema).default({}),
	label: string$2().min(1).max(80),
	diskMb: number$3().int().nonnegative().optional(),
	timeoutMs: number$3().int().positive().max(216e5).optional()
}).extend({ reattach: boolean$2().optional() });
object$1({
	runId: OffloadRunIdSchema,
	after: number$3().int().nonnegative()
});
var RunnerFileFrameSchema = object$1({
	kind: literal("file"),
	path: string$2().min(1),
	data: string$2().optional(),
	end: object$1({
		size: number$3().int().nonnegative(),
		mode: number$3().int().nonnegative(),
		sha256: Sha256Schema
	}).optional(),
	same: boolean$2().optional()
});
union$1([
	object$1({
		kind: literal("status"),
		text: string$2(),
		skipped: number$3().int().positive().optional()
	}),
	object$1({
		kind: literal("output"),
		stream: _enum$1(["stdout", "stderr"]),
		text: string$2()
	}),
	RunnerFileFrameSchema,
	object$1({
		kind: literal("exit"),
		code: number$3().int(),
		signal: string$2().optional(),
		failure: string$2().optional(),
		ran: boolean$2().default(true),
		patchBase64: string$2().optional(),
		files: record$1(EnvNameSchema, string$2()).default({}),
		peakMemoryMb: number$3().int().nonnegative().optional(),
		durationMs: number$3().int().nonnegative().optional(),
		treeDiskMb: number$3().int().nonnegative().optional(),
		missing: array$1(string$2()).optional(),
		tooBig: array$1(string$2()).optional()
	})
]);
var AgentPlacementSchema = union$1([object$1({ kind: literal("local") }), object$1({
	kind: literal("runner"),
	id: string$2().min(1)
})]);
var RunnerFeedCardSchema = object$1({
	conversationId: string$2().min(1),
	jobs: AgentJobsSchema.unwrap(),
	watches: AgentWatchesSchema.unwrap()
});
union$1([
	object$1({
		kind: literal("cards"),
		cards: array$1(RunnerFeedCardSchema)
	}),
	object$1({
		kind: literal("card"),
		card: RunnerFeedCardSchema
	}),
	object$1({
		kind: literal("changed"),
		domain: _enum$1(["browsers", "desktop"])
	})
]);
object$1({ stopped: boolean$2() });
object$1({ member: string$2().optional() });
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/shared.js
var OkSchema = object$1({ ok: literal(true).describe("Always true. A route that answers this either did the thing or refused with a status; there is no third outcome to report.") });
_enum$1([
	"guest",
	"viewer",
	"collaborator",
	"writer",
	"maintainer",
	"owner"
]);
_enum$1([
	"guest",
	"viewer",
	"collaborator",
	"writer",
	"maintainer"
]);
looseObject({
	role: string$2(),
	tier: optional$1(_undefined())
});
object$1({ token: string$2().min(1).describe("The freshly minted credential. The previous one stopped working the moment this answered.") });
object$1({ repo: string$2().describe("Which repository. \"root\" is the workspace itself; anything else is a repository's folder relative to the workspace root, URL-encoded.") });
string$2().optional().describe("The branch this shared checkout belongs on, given only when it stands somewhere else: agents' work waits rather than land on the wrong branch until it is back. Absent, the normal case, means it is on its main line.");
var BranchNameSchema = string$2().regex(/^[A-Za-z0-9][A-Za-z0-9._/-]*$/).max(200).describe("The branch, by its short name: `feature/login`, not `refs/heads/feature/login` or `origin/feature/login`.");
var RepoBranchSchema = object$1({
	repo: string$2().min(1).describe("Which repository. \"root\" is the workspace itself; anything else is a repository's folder relative to the workspace root."),
	branch: BranchNameSchema
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/conversation-links.js
var ConversationIdSchema$1 = string$2().regex(CONVERSATION_ID);
var ForkedFromSchema = object$1({
	conversationId: ConversationIdSchema$1,
	index: number$3().int().nonnegative(),
	files: _enum$1(["then", "now"])
});
var FreshKindSchema = _enum$1([
	"review",
	"test",
	"ask"
]);
var FreshOfSchema = object$1({
	conversationId: ConversationIdSchema$1.describe("The conversation whose work this one starts from."),
	kind: FreshKindSchema.describe("What it is opened for: a code review, a test pass, or the person's own ask.")
});
var FreshSessionSchema = object$1({
	of: ConversationIdSchema$1.describe("The conversation whose work it started from."),
	kind: FreshKindSchema.describe("What it was opened for: a code review, a test pass, or the person's own ask."),
	at: number$3().describe("When it started, in milliseconds. Work its origin changed after this is work it has not seen."),
	by: ConversationIdSchema$1.optional().describe("The agent that opened it, when an agent did rather than a person: an orchestrator judging the work of a subagent it spawned. Its report goes to that agent. Absent for a person's session.")
});
var FRESH_OF_DESCRIPTION = "Open this conversation on another conversation's work as it stands now, with none of that conversation's messages: for a review or a test that should judge the work, not the reasoning behind it. Its edits go back into that work. First turn only, and only on a private copy.";
var freshOfIssues = (turn, ctx) => {
	if (turn.freshOf === void 0) return;
	if (turn.conversationId === void 0 || turn.isolated !== true) ctx.addIssue({
		code: "custom",
		message: "freshOf requires an isolated conversationId"
	});
	if (turn.forkOf !== void 0) ctx.addIssue({
		code: "custom",
		message: "freshOf and forkOf are two different starts: a fork carries the conversation, a fresh session carries none of it"
	});
	if (turn.freshOf.conversationId === turn.conversationId) ctx.addIssue({
		code: "custom",
		message: "a conversation cannot start fresh on its own work"
	});
};
var workStartFields = {
	freshOf: FreshOfSchema.optional().describe(FRESH_OF_DESCRIPTION),
	fromBranch: RepoBranchSchema.optional().describe("Start this conversation from a branch of one repository instead of the main line: its copy of that repository is cut from the branch's tip, kept on it, and its finished work is committed onto that branch rather than landed in the shared workspace. First turn only, only on a private copy here, and never together with `freshOf` or `forkOf`.")
};
var fromBranchIssues = (turn, ctx) => {
	if (turn.fromBranch === void 0) return;
	if (turn.conversationId === void 0 || turn.isolated !== true) ctx.addIssue({
		code: "custom",
		message: "fromBranch requires an isolated conversationId"
	});
	if (turn.forkOf !== void 0 || turn.freshOf !== void 0) ctx.addIssue({
		code: "custom",
		message: "fromBranch is a start of its own: not together with forkOf or freshOf"
	});
};
var FROM_BRANCHES_DESCRIPTION = "The branches this conversation was started from, one per repository it works on a branch of: its copy of each is kept on that branch, and its land commits onto it instead of reaching the shared workspace. Absent for a conversation on the main line.";
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/keep-warm.js
var PromptCacheSchema = object$1({
	at: number$3().describe("When its last request touched the provider's prompt cache, in milliseconds."),
	ttlMs: number$3().describe("How long that entry lives from `at`, in milliseconds."),
	rollsAt: number$3().optional().describe("When the date written into the agent's prompt next changes, in milliseconds (midnight where the agent runs). Past it the next turn sends a different prompt, so nothing kept before it is read again."),
	keepableUntil: number$3().optional().describe("Present when this sandbox can keep this cache warm (its provider can replay the last turn's prefix): the furthest instant a hold can reach, in milliseconds, where refreshing would cost more than the cold resume it saves or the date in the prompt changes, whichever comes first.")
});
var KeepWarmEndSchema = _enum$1([
	"elapsed",
	"allowance",
	"changed",
	"cold",
	"failed"
]);
var KeepWarmSchema = object$1({
	since: number$3().describe("When keeping it warm started, in milliseconds."),
	until: number$3().describe("When it stops by itself, in milliseconds: the time asked for, shortened to what the sandbox can honestly keep, which is never past the point where refreshing costs more than re-reading, nor past the date change that rewrites the prompt."),
	refreshes: number$3().int().min(0).describe("Refreshes sent so far."),
	readTokens: number$3().optional().describe("How much the last refresh read back from the provider's cache, in tokens: the proof the cache was still there."),
	ended: object$1({
		at: number$3().describe("When it stopped, in milliseconds."),
		reason: KeepWarmEndSchema.describe("Why: `elapsed` the time asked for ran out; `allowance` the account reached the reserve kept for real work, or the provider refused a refresh for its limit; `changed` what the next turn would send no longer matches the cache (a part of the prompt, the date in it, or the conversation's session or account); `cold` the cache was gone, expired before a refresh could run or found missing by one; `failed` a refresh failed."),
		detail: string$2().optional().describe("The specifics, when there are any: which parts of the prompt changed, how full the account was, or the failure's own words.")
	}).optional().describe("Why keeping it warm stopped before anyone picked the conversation up. Absent while it is still being kept.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	until: number$3().nullable().describe("Keep its prompt cache warm until this instant, in milliseconds; shortened to what the sandbox can honestly keep. Null stops keeping it warm.")
});
object$1({
	readTokens: number$3().describe("Tokens the turn's first request read from the provider's cache."),
	writtenTokens: number$3().describe("Tokens it wrote to the cache, which is what it paid full price for."),
	kept: object$1({
		forMs: number$3().describe("How long the cache had been kept warm for this turn, in milliseconds."),
		refreshes: number$3().int().min(0).describe("How many refreshes that took.")
	}).optional().describe("Present when this turn picked up a conversation the sandbox had been keeping warm.")
});
object$1({
	hash: string$2().describe("One short hash over every part."),
	parts: record$1(string$2(), string$2()).describe("Each part's own short hash or value, by name.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/providers/handoff.js
var HANDOFF_MODES = [
	"carry",
	"trim",
	"summary"
];
var HandoffModeSchema = _enum$1(HANDOFF_MODES);
_enum$1(["suggested", ...HANDOFF_MODES]);
var HandoffOfferSchema = object$1({
	suggested: HandoffModeSchema.describe("The hand-off the sandbox would use unless told otherwise."),
	basis: _enum$1(["size", "setting"]).describe("Why that one: the conversation's size (the sandbox's suggestion), or the owner's standing setting naming it."),
	carry: object$1({ tokens: number$3().optional().describe("The context resuming the session re-reads. Absent where nothing measured it.") }).optional().describe("Present where the session can be resumed as it is."),
	trim: object$1({
		tokens: number$3().describe("The estimated context a trimmed copy of the session starts from."),
		cleared: number$3().describe("How many older tool outputs trimming clears.")
	}).optional().describe("Present where this runtime's session can be trimmed: a Claude Code session the sandbox holds."),
	summary: object$1({
		tokens: number$3().describe("The estimated context a fresh session opened with the summary starts from."),
		reads: number$3().optional().describe("The estimated tokens the summarising model reads once to write it.")
	}).optional().describe("Present where a model is set for hand-off summaries (Sandbox ▸ Agent ▸ Jobs)."),
	chosen: HandoffModeSchema.optional().describe("The hand-off a person picked for this held turn, which every later send of it uses.")
});
object$1({
	conversationId: string$2().min(1).describe("Which conversation's held turn."),
	handoff: HandoffModeSchema.describe("How the next send of the held turn continues the conversation.")
});
var FreshPaysSchema = _enum$1(["now", "cold"]).describe("Whether its next message would be cheaper in a fresh session of the same conversation (`startFresh` on the turn): `now` when its context is large enough that re-reading it on every call costs more than starting over, `cold` when that is only true once its prompt cache has expired (`promptCache`). Absent where starting fresh would not pay, for a home conversation (it starts fresh by itself) and for one running on another machine.");
var StartFreshSchema = literal(true).describe("Answer this message in a fresh session of the same conversation: every message stays in the chat, but the model starts from a summary or the latest messages and where the work stands instead of re-reading all of it. Worth it on a conversation whose `freshPays` says so. Ignored by a conversation with no session to leave, and by a message said into a turn already running.");
object$1({
	mode: HandoffModeSchema,
	tokens: number$3().optional().describe("The context the continuing session starts from, estimated."),
	from: number$3().optional().describe("What carrying the session whole would have re-read."),
	cleared: number$3().optional().describe("Older tool outputs a trimmed copy cleared."),
	model: string$2().optional().describe("The model that wrote the summary."),
	fellBack: boolean$2().optional(),
	reason: string$2().optional().describe("Why the requested hand-off could not be built.")
});
object$1({
	why: _enum$1([
		"budget",
		"cold",
		"asked",
		"cleared"
	]).describe("Why the conversation went on in a fresh session: it outgrew the budget (`budget`), it had grown past half of it while its prompt cache was already cold (`cold`), its person asked (`asked`), or its person cleared its history (`cleared`)."),
	from: number$3().optional().describe("The context the old session had grown to, in tokens. Absent where nothing measured it."),
	model: string$2().optional().describe("The model that wrote the summary the fresh session opened with."),
	summarized: boolean$2().describe("Whether a summary was written; false where the fresh session opened with the recent conversation alone.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/agent.js
var AgentProviderSchema = string$2().min(1);
object$1({ provider: _enum$1(NATIVE_PROVIDERS) });
var AgentHarnessSchema = _enum$1([
	"native",
	"claude-code",
	"codex",
	"opencode",
	"pi",
	"muse",
	"vendor"
]);
var RepoBaseSchema = object$1({
	repo: string$2(),
	base: string$2().min(1)
});
var EditorContextSchema = object$1({
	file: string$2().min(1).describe("The file open in the editor, as a workspace path."),
	startLine: number$3().int().min(1).optional().describe("First line of the selection, counting from one. Leave both out when the whole file is the context."),
	endLine: number$3().int().min(1).optional().describe("Last line of the selection, counting from one."),
	selection: string$2().max(2e4).optional().describe("The selected text itself. Cut it down before sending if it is long: this is context, not an upload.")
});
var ConversationIdSchema = string$2().regex(CONVERSATION_ID);
var AgentOriginSchema = object$1({
	automationId: string$2(),
	provider: string$2(),
	channelId: string$2().optional(),
	threadId: string$2().optional(),
	author: string$2().optional()
});
var PermissionModeSchema = _enum$1([
	"default",
	"plan",
	"bypassPermissions"
]);
var ForkOfSchema = object$1({
	conversationId: ConversationIdSchema.describe("The conversation this one was cut from."),
	keep: number$3().int().nonnegative().describe("How many of that conversation's messages to copy in before this turn runs."),
	files: _enum$1(["then", "now"]).describe("Which files the fork opens on: \"now\" is the workspace as it stands, \"then\" is the files as they were at the cut, which needs a private copy.")
});
var AgentTurnFieldsSchema = object$1({
	prompt: string$2().describe("What to say to the agent. May be empty if you are only attaching files."),
	errand: TurnErrandSchema.optional().describe("What the words are for, when the app or the sandbox composed them rather than a person typing them: a land conflict to resolve, a failed CI run to fix. Shown as the sandbox's words, not yours. Leave it out for your own words."),
	messageId: string$2().min(1).max(128).optional().describe("Your id for this message. Sending again under an id the sandbox already took is answered with what it did with it the first time, never a second delivery. Leave it out and the sandbox names the message itself."),
	title: string$2().max(80).optional().describe("A title for a conversation this turn is opening. Ignored for a conversation that already has one."),
	attachments: array$1(string$2().min(1)).max(20).optional().describe("Files to hand the agent along with the prompt, as workspace paths. Upload them first."),
	mentions: array$1(string$2().min(1)).max(20).optional().describe("Workspace paths the prompt mentions with `@`. Unlike attachments, one that escapes the workspace or names no file is ignored rather than refused."),
	agent: AgentProviderSchema.optional().describe("Which model provider serves this turn. Leave it out for Claude."),
	harness: AgentHarnessSchema.optional().describe("Which agentic loop runs the turn. Leave it out to use each provider's own."),
	account: string$2().optional().describe("Which of that provider's connected accounts pays for the turn. Leave it out to continue on the account the conversation runs on, or, for its first turn on this provider, to take whichever account can serve with the most room. To move a running conversation, use `switchAccount`."),
	accountPicked: boolean$2().optional().describe("Set when a person picked `account` by hand for this turn: it runs there even where the sandbox's records call that account's allowance spent or its access refused, and the provider's own answer decides. Leave it out to let the sandbox move the turn off an account its records say cannot serve."),
	actsAs: entryId.optional().describe("Which role the turn speaks as out in the world. Not the same as which account pays for it."),
	sessionId: string$2().optional().describe("Resume this provider session instead of starting a fresh one."),
	conversationId: ConversationIdSchema.optional().describe("The conversation this turn belongs to. You choose it, it survives model switches, and it is how you address the conversation later. Naming one that does not exist opens it."),
	isolated: boolean$2().optional().describe("Work in this conversation's own private copy of the repos rather than the shared tree, so several agents can work at once. Needs a conversation id."),
	startIn: string$2().max(200).optional().describe("Which folder the conversation opens in, relative to the workspace root; the project it belongs to. Decided on the first turn. A role that names its own start folder wins."),
	placement: AgentPlacementSchema.optional().describe("Where this conversation runs: this sandbox (leave it out), or a paired runner by id. Decided on the first turn; later turns follow the conversation."),
	worktreeBase: array$1(RepoBaseSchema).min(1).max(50).optional().describe("Pin a new private copy to these exact commits instead of today's workspace. Used when several agents must start from identical files."),
	autoLand: boolean$2().optional().describe("Whether this turn's work merges into the workspace when it finishes. Overrides the conversation's own setting for this turn only."),
	runRole: RunRoleSchema.optional().describe("What started this turn, when it was not a person typing: which of the sandbox's per-job model lists answers for it, one of the jobs every sandbox has known (`pipeline-fix`, `loop-iteration`). A job an extension declares goes in `job`. Only used when the turn names no model of its own."),
	job: ModelRoleSchema.optional().describe("The same as `runRole` for any job, one an enabled extension declares included (`nightly-audit`); wins over `runRole`. A sandbox from before 2026-11-26 ignores it."),
	origin: AgentOriginSchema.optional().describe("Set by the sandbox alone: this turn opened a conversation on behalf of a message from outside rather than a person."),
	forkOf: ForkOfSchema.optional().describe("Where this conversation was cut from, on its first turn only. Only the client knows this, so only the client can say it."),
	...workStartFields,
	startFresh: StartFreshSchema.optional(),
	model: string$2().optional().describe("Which model to use. Leave it out for the provider's default."),
	unattended: boolean$2().optional().describe("Nobody is watching this turn: a schedule, a queue or another agent started it and no chat is open on it. A question, a plan approval or a held command still raises its card, which waits for the owner, and the agent is told to decide what it can itself first. The sandbox's signed-in accounts stay out of it unless a role carries them."),
	safeguardFallback: boolean$2().optional().describe("When the provider's safety classifier stops this turn, send it again once on the next older model of the same family (Opus 5.5 onto Opus 4.8), without the stopped response, instead of holding it for a person to choose. Leave it out to hold, the default. A re-run the classifier stops again is held."),
	outsideWake: string$2().min(1).optional().describe("Content from outside caused this turn, and what to call the source. It is what makes the sandbox treat the turn as carrying somebody else's words."),
	permissionMode: PermissionModeSchema.optional().describe("How tool calls are gated: ask before each tool, propose a plan first, or run everything. The agent can move itself between these mid-turn."),
	allowedTools: array$1(string$2().min(1)).optional().describe("Narrow the turn to these tools. Leave it out for everything the runtime has. For a turn driven by an outside message this list is the real boundary, because prompt wording is only advice."),
	effort: string$2().optional().describe("How hard the model should think, where the provider offers a choice."),
	thinking: boolean$2().optional().describe("Whether to show the model's reasoning as it works."),
	fast: boolean$2().optional().describe("Ask for the same work at a higher rate for a higher price. A request rather than a promise: the answer says what actually happened."),
	autoPicked: boolean$2().optional().describe("Whether this turn's model was chosen for you by reading the conversation's opening message, rather than picked by hand. Recorded so the choice can be judged later against what you did next."),
	editorContext: EditorContextSchema.optional().describe("What the user has open in their editor, folded into the prompt so that pointing words like \"this\" resolve."),
	sendAt: number$3().int().positive().optional().describe("Hold this message until then (epoch milliseconds) instead of starting a turn now: a time you chose, or the reopen of an allowance you know is spent. It waits in the conversation's queue, where it can be sent early, reworded, rescheduled or removed, and goes by itself at that instant, even for a conversation this message opens or one whose turn is running now. Ignored when already past; at most a month ahead."),
	sendAtReopen: literal(true).optional().describe("Says `sendAt` is the reopen of the allowance this message would be refused by, not a time you chose. Recorded with the booking (the queue's `reopenOf` names the account it waits for), so every window can say the message waits on an allowance, and see when the conversation has moved somewhere with room. Only with `sendAt`."),
	sendAfter: ConversationIdSchema.optional().describe("Hold this message until the conversation named here has finished and all of its work has landed in the workspace, instead of starting a turn now: for work that builds on another agent's. It waits in this conversation's queue, where it can be sent early, reworded, rescheduled or removed. Sent at once when that conversation has nothing running and nothing left to land."),
	sendAfterTurn: literal(true).optional().describe("Says `sendAfter` waits for that conversation's turn to end, not for its work to land: the message goes once that conversation has finished a turn cleanly (nothing running, not stopped on a question, a permission or a failure, no checklist left open, nothing waiting to wake it) with work of its own to look at, whether or not that work has landed. Sent at once when it already rests so. Only with `sendAfter`."),
	conversationAutoLand: boolean$2().optional().describe("Whether this conversation's finished work merges into the workspace by itself from now on: its own answer to the sandbox-wide setting, the one `agents.autoLand` changes later. Read only from the message that opens the conversation, and only from a maintainer. Unlike `autoLand`, it holds for every later turn.")
});
var turnHasWords = (turn) => turn.prompt.trim().length > 0 || (turn.attachments?.length ?? 0) > 0;
var withTurnRules = (fields) => fields.refine((turn) => turn.isolated !== true || turn.conversationId !== void 0, { message: "isolated requires conversationId" }).refine((turn) => turn.worktreeBase === void 0 || turn.isolated === true && turn.conversationId !== void 0, { message: "worktreeBase requires an isolated conversationId" }).refine((turn) => turn.origin === void 0 || turn.conversationId !== void 0, { message: "origin requires conversationId" }).refine((turn) => turn.forkOf === void 0 || turn.conversationId !== void 0, { message: "forkOf requires conversationId" }).refine((turn) => turn.forkOf?.files !== "then" || turn.isolated === true, { message: "forkOf.files \"then\" requires isolated" }).superRefine(freshOfIssues).superRefine(fromBranchIssues).refine((turn) => turn.sendAt === void 0 || turn.sendAfter === void 0, { message: "sendAt and sendAfter are two different holds: name one" }).refine((turn) => turn.sendAfter === void 0 || turn.sendAfter !== turn.conversationId, { message: "a conversation cannot wait for its own work to land" }).refine((turn) => turn.sendAfterTurn === void 0 || turn.sendAfter !== void 0, { message: "sendAfterTurn says what sendAfter waits for: name the conversation in sendAfter" });
var AgentTurnSchema = withTurnRules(AgentTurnFieldsSchema.refine(turnHasWords, { message: "prompt or attachments required" }));
withTurnRules(AgentTurnFieldsSchema);
AgentTurnSchema.safeExtend({
	draft: number$3().int().positive().optional().describe("The revision of your composer draft for this conversation these words were sent from (`agents.drafts`). The sandbox clears that draft as it takes the message, unless it has been written again since. Leave it out to leave your draft as it is."),
	continues: literal(true).optional().describe("Carry the conversation on from where its last turn stopped instead of saying anything: nothing of yours is added to the conversation, and `prompt` is ignored. A turn the sandbox still holds runs again as it was; otherwise the agent is told to continue in its own session. Refused while a turn is running."),
	private: boolean$2().optional().describe("On the message that opens a conversation: start it private (true) or shared (false). Ignored afterwards.")
});
var TurnProfileSchema = AgentTurnFieldsSchema.pick({
	agent: true,
	harness: true,
	account: true,
	model: true,
	effort: true,
	thinking: true,
	fast: true,
	actsAs: true,
	isolated: true,
	unattended: true,
	safeguardFallback: true,
	runRole: true,
	job: true
});
Object.keys(TurnProfileSchema.shape);
var AgentRunPickSchema = object$1({
	agent: string$2().min(1).describe("Which provider."),
	model: string$2().min(1).describe("Which of its models. Both or neither, because a model name only means anything to the provider that serves it."),
	account: string$2().optional().describe("Which connected account of that provider pays, by its daemon-minted id. Leave it out to take whichever account can serve with the most room."),
	harness: AgentHarnessSchema.optional().describe("Which agentic loop runs it. Leave it out to use the provider's own."),
	effort: string$2().optional().describe("How hard that model should think, where it offers a choice. Leave it out to take the model's own default."),
	thinking: boolean$2().optional().describe("Whether this model reasons before it answers, where that is a choice it offers."),
	fast: boolean$2().optional().describe("Ask for this model's work at a higher rate for a higher price. A request rather than a promise.")
}).optional();
var ModelPinSchema = object$1({
	provider: AgentProviderSchema.describe("Which provider serves this work."),
	model: string$2().min(1).describe("Which of its models. Both halves, because a model name only means anything to the provider that serves it."),
	latest: boolean$2().optional().describe("Keep this entry on the newest version of its model: `claude-opus-5-5` with this set runs whichever Opus the provider lists as newest. Leave it out to stay on exactly the model named."),
	account: string$2().optional().describe("Which connected account of that provider pays for this work, by its daemon-minted id. Leave it out to take whichever account can serve with the most room. An entry whose account is spent, failing or no longer connected is stepped over to the next one."),
	effort: string$2().optional().describe("How hard this model should think, where it offers a choice. Leave it out to take the model's own default."),
	thinking: boolean$2().optional().describe("Whether this model reasons before it answers, where that is a choice it offers."),
	fast: boolean$2().optional().describe("Ask for this model's work at a higher rate for a higher price. A request rather than a promise."),
	harness: AgentHarnessSchema.optional().describe("Which agentic loop runs it. Leave it out to use the provider's own.")
});
object$1({ run: string$2().describe("The id of the run that just started. Hand it back when you attach: the stream always opens on the conversation's newest run, so a different id there means another turn has started since.") });
object$1({
	delivered: _enum$1([
		"started",
		"steered",
		"queued"
	]).describe("What became of the message: it started a turn, it was said into the turn already running, or it waits in the conversation's queue for the next one."),
	run: string$2().optional().describe("The run the message is in: the turn it started, or the one it was said into. Hand it back when you attach. Absent while the message waits in the queue."),
	duplicate: literal(true).optional().describe("The sandbox had already taken a message under this id: this is what became of it, and nothing new happened.")
});
var MessageVoiceSchema = _enum$1([
	"person",
	"sandbox",
	"agent"
]);
var QueuedReopenSchema = object$1({
	agent: AgentProviderSchema.describe("The provider whose allowance it waits out."),
	account: string$2().optional().describe("Which of its accounts. Absent when none was named, and every account of the provider read spent.")
});
var QueuedServingSchema = object$1({
	agent: AgentProviderSchema.describe("The provider."),
	harness: AgentHarnessSchema.describe("The agentic loop."),
	model: string$2().optional().describe("The model. Absent when it named none, and takes the conversation's own."),
	effort: string$2().optional().describe("How hard it thinks, where the model offers a choice."),
	account: string$2().optional().describe("The account that pays for it. Absent when it named none, and goes on the conversation's own.")
});
var QueuedMessageSchema = object$1({
	id: string$2().describe("The message's id: what its sender named it, or what the sandbox did."),
	text: string$2().describe("The words, as they will go out."),
	attachments: array$1(string$2()).optional().describe("Files that go with it, as workspace paths."),
	voice: MessageVoiceSchema.describe("Who it is from: a person, the sandbox itself, or another agent."),
	queuedAt: number$3().describe("When it joined the queue, in milliseconds."),
	revision: number$3().int().nonnegative().describe("The queue's revision when this message was last written. An edit or a removal names it, and is refused if the message has changed since."),
	until: number$3().optional().describe("When this message goes out by itself, in milliseconds: it was scheduled for that time. Each message keeps its own booking."),
	after: ConversationIdSchema.optional().describe("The conversation whose finished work must land before this message goes out by itself, in place of `until`."),
	afterTurn: literal(true).optional().describe("Says `after` waits for that conversation's turn to end cleanly with work to look at, not for its work to land (`sendAfterTurn`). Absent on a land booking, and from sandboxes older than the field."),
	reopenOf: QueuedReopenSchema.optional().describe("The allowance this message's `until` waits out: it was booked for that account's reopen, by the composer or by the sandbox holding words it would not send into a spent allowance, rather than for a time somebody chose. Absent on any other booking, and from sandboxes older than the field."),
	serves: QueuedServingSchema.optional().describe("Who serves the turn this message starts: the provider, loop, model, effort and account it was sent under, or was moved to since (`agent.queueReroute`, an account switch). Only on a person's words; the sandbox's and an agent's own go on wherever the conversation runs when they go. Absent from sandboxes older than the field."),
	continues: literal(true).optional().describe("A continuation, not words: when it goes, the conversation carries on from where its last turn stopped, as `agent.run` with `continues` does, and nothing is added to it as anybody's message. `text` is empty. A turn that starts in the conversation before it goes makes it moot, and it is dropped.")
});
var QueuePauseSchema = _enum$1([
	"stopped",
	"refused",
	"scheduled"
]);
var ConversationQueueSchema = object$1({
	items: array$1(QueuedMessageSchema).describe("What waits, in the order it goes out."),
	revision: number$3().int().nonnegative().describe("Moves with every change to the queue, so of two copies the higher is the newer."),
	paused: QueuePauseSchema.optional().describe("Why the messages with no booking of their own do not go out by themselves: somebody stopped the turn, or the turn they started was refused before it ran. Resuming lets them go, and so does sending another message. `scheduled` holds nothing: it says messages are booked, and `until` or `after` is the soonest of their bookings, for clients older than per-message bookings. When any message carries its own `until` or `after`, read those instead."),
	until: number$3().optional().describe("The soonest booked message's time, in milliseconds. Only on a queue paused as `scheduled`; each message carries its own."),
	after: ConversationIdSchema.optional().describe("The conversation the first booked message waits for, when none waits for a time. Only on a queue paused as `scheduled`, in place of `until`.")
});
ConversationQueueSchema.extend({ unopened: boolean$2().optional().describe("True when the message was the only thing in a conversation it had opened by being scheduled: no turn ran and nothing else waits. The conversation went with it, so its card is off the board and its id is free to open again. Absent otherwise, and from sandboxes older than the field.") });
object$1({
	run: string$2().optional().describe("The turn the waiting messages started. Absent when a turn was already running, and they go after it."),
	queue: ConversationQueueSchema.optional().describe("The queue the release left: what still waits once the turn took what it could. Absent from sandboxes older than the field."),
	reason: string$2().optional().describe("Why nothing went out though messages still wait, in a sentence: a spent allowance whose window is shut, a recovery the sandbox runs first, a paused queue. Absent when something went out, when they simply go after a running turn, and from sandboxes older than the field.")
});
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
	const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array, separator = "|") {
	return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
	if (typeof value === "bigint") return value.toString();
	return value;
}
function cached(getter) {
	return { get value() {
		{
			const value = getter();
			Object.defineProperty(this, "value", { value });
			return value;
		}
	} };
}
function nullish(input) {
	return input === null || input === void 0;
}
function cleanRegex(source) {
	const start = source.startsWith("^") ? 1 : 0;
	const end = source.endsWith("$") ? source.length - 1 : source.length;
	return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
	const ratio = val / step;
	const roundedRatio = Math.round(ratio);
	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
	return ratio - roundedRatio;
}
function assignProp(target, prop, value) {
	Object.defineProperty(target, prop, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
function mergeDefs(...defs) {
	const mergedDescriptors = {};
	for (const def of defs) {
		const descriptors = Object.getOwnPropertyDescriptors(def);
		Object.assign(mergedDescriptors, descriptors);
	}
	return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
	return JSON.stringify(str);
}
function slugify(input) {
	return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
	return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__*/ cached(() => {
	if (globalConfig.jitless) return false;
	if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
	try {
		new Function("");
		return true;
	} catch (_) {
		return false;
	}
});
function isPlainObject(o) {
	if (isObject(o) === false) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return true;
	const prot = ctor.prototype;
	if (isObject(prot) === false) return false;
	if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
	return true;
}
function shallowClone(o) {
	if (isPlainObject(o)) return { ...o };
	if (Array.isArray(o)) return [...o];
	if (o instanceof Map) return new Map(o);
	if (o instanceof Set) return new Set(o);
	return o;
}
var propertyKeyTypes = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
	const cl = new inst._zod.constr(def ?? inst._zod.def);
	if (!def || params?.parent) cl._zod.parent = inst;
	return cl;
}
function normalizeParams(_params) {
	const params = _params;
	if (!params) return {};
	if (typeof params === "string") return { error: () => params };
	if (params?.message !== void 0) {
		if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		params.error = params.message;
	}
	delete params.message;
	if (typeof params.error === "string") return {
		...params,
		error: () => params.error
	};
	return params;
}
function stringifyPrimitive(value) {
	if (typeof value === "bigint") return value.toString() + "n";
	if (typeof value === "string") return `"${value}"`;
	return `${value}`;
}
function optionalKeys(shape) {
	return Object.keys(shape).filter((k) => {
		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
	});
}
var NUMBER_FORMAT_RANGES = /*@__PURE__*/ (() => ({
	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
function pick(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	return clone(schema, mergeDefs(schema._zod.def, {
		get shape() {
			const newShape = {};
			for (const key of Reflect.ownKeys(mask)) {
				if (!Object.prototype.hasOwnProperty.call(currDef.shape, key)) throw new Error(`Unrecognized key: "${String(key)}"`);
				if (!mask[key]) continue;
				assignProp(newShape, key, currDef.shape[key]);
			}
			assignProp(this, "shape", newShape);
			return newShape;
		},
		checks: []
	}));
}
function omit(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	return clone(schema, mergeDefs(schema._zod.def, {
		get shape() {
			const newShape = { ...schema._zod.def.shape };
			for (const key of Reflect.ownKeys(mask)) {
				if (!Object.prototype.hasOwnProperty.call(currDef.shape, key)) throw new Error(`Unrecognized key: "${String(key)}"`);
				if (!mask[key]) continue;
				delete newShape[key];
			}
			assignProp(this, "shape", newShape);
			return newShape;
		},
		checks: []
	}));
}
function extend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to extend: expected a plain object");
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) {
		const existingShape = schema._zod.def.shape;
		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return clone(schema, mergeDefs(schema._zod.def, { get shape() {
		const _shape = {
			...schema._zod.def.shape,
			...shape
		};
		assignProp(this, "shape", _shape);
		return _shape;
	} }));
}
function safeExtend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return clone(schema, mergeDefs(schema._zod.def, { get shape() {
		const _shape = {
			...schema._zod.def.shape,
			...shape
		};
		assignProp(this, "shape", _shape);
		return _shape;
	} }));
}
function merge(a, b) {
	if (!b?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	return clone(a, mergeDefs(a._zod.def, {
		get shape() {
			const _shape = {
				...a._zod.def.shape,
				...b._zod.def.shape
			};
			assignProp(this, "shape", _shape);
			return _shape;
		},
		get catchall() {
			return b._zod.def.catchall;
		},
		checks: b._zod.def.checks ?? []
	}));
}
function partial(Class, schema, mask, name = "partial") {
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
	return clone(schema, mergeDefs(schema._zod.def, {
		get shape() {
			const oldShape = schema._zod.def.shape;
			const shape = { ...oldShape };
			if (mask) for (const key of Reflect.ownKeys(mask)) {
				if (!Object.prototype.hasOwnProperty.call(oldShape, key)) throw new Error(`Unrecognized key: "${String(key)}"`);
				if (!mask[key]) continue;
				shape[key] = Class ? new Class({
					type: "optional",
					innerType: oldShape[key]
				}) : oldShape[key];
			}
			else for (const key of Reflect.ownKeys(oldShape)) shape[key] = Class ? new Class({
				type: "optional",
				innerType: oldShape[key]
			}) : oldShape[key];
			assignProp(this, "shape", shape);
			return shape;
		},
		checks: []
	}));
}
function required(Class, schema, mask) {
	return clone(schema, mergeDefs(schema._zod.def, { get shape() {
		const oldShape = schema._zod.def.shape;
		const shape = { ...oldShape };
		if (mask) for (const key of Reflect.ownKeys(mask)) {
			if (!Object.prototype.hasOwnProperty.call(shape, key)) throw new Error(`Unrecognized key: "${String(key)}"`);
			if (!mask[key]) continue;
			shape[key] = new Class({
				type: "nonoptional",
				innerType: oldShape[key]
			});
		}
		else for (const key of Reflect.ownKeys(oldShape)) shape[key] = new Class({
			type: "nonoptional",
			innerType: oldShape[key]
		});
		assignProp(this, "shape", shape);
		return shape;
	} }));
}
function aborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
	return false;
}
function explicitlyAborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
	return false;
}
function prefixIssues(path, issues) {
	return issues.map((iss) => {
		var _a;
		(_a = iss).path ?? (_a.path = []);
		iss.path.unshift(path);
		return iss;
	});
}
function unwrapMessage(message) {
	return typeof message === "string" ? message : message?.message;
}
function attachSchema(issues, start, inst) {
	var _a;
	for (let i = start; i < issues.length; i++) (_a = issues[i]).schema ?? (_a.schema = inst);
}
function finalizeIssue(iss, ctx, config) {
	var _a;
	const traits = iss.inst?._zod?.traits;
	if (traits?.has("$ZodType")) {
		if (traits.has("$ZodCheck")) (_a = iss).schema ?? (_a.schema = iss.inst);
		else iss.schema = iss.inst;
	}
	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
	const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
	const { inst: _inst, schema: _schema, continue: _continue, input: _input, ...rest } = iss;
	rest.path ?? (rest.path = []);
	rest.message = message;
	if (ctx?.reportInput) rest.input = _input;
	return rest;
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
	const units = str.length;
	if (!highSurrogate.test(str)) return units;
	let count = units;
	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
		count--;
		i++;
	}
	return count;
}
function getLengthableOrigin(input) {
	if (Array.isArray(input)) return "array";
	if (typeof input === "string") return "string";
	return "unknown";
}
function parsedType(data) {
	const t = typeof data;
	switch (t) {
		case "number": return Number.isNaN(data) ? "nan" : "number";
		case "object": {
			if (data === null) return "null";
			if (Array.isArray(data)) return "array";
			const obj = data;
			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) return obj.constructor.name;
		}
	}
	return t;
}
function issue(...args) {
	const [iss, input, inst] = args;
	if (typeof iss === "string") return {
		message: iss,
		code: "custom",
		input,
		inst
	};
	return { ...iss };
}
/**
* Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
*
* Call this from a `proto` initializer, which runs once per prototype — never per instance.
*/
function members(proto, table) {
	for (const key in table) {
		const desc = Object.getOwnPropertyDescriptor(table, key);
		if (desc.get) Object.defineProperty(proto, key, {
			...desc,
			enumerable: false
		});
		else defineBound(proto, key, desc.value);
	}
}
/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own(inst, key, value, enumerable = true) {
	Object.defineProperty(inst, key, {
		configurable: true,
		writable: true,
		enumerable,
		value
	});
	return value;
}
/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide(inst, key, value) {
	return own(inst, key, value, false);
}
function defineBound(proto, key, fn) {
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			return this == null ? fn : own(this, key, fn.bind(this));
		},
		set(value) {
			own(this, key, value);
		}
	});
}
/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim(inst, sentinel) {
	const proto = Object.getPrototypeOf(inst);
	return sentinel in proto ? void 0 : proto;
}
var installing;
var broke = false;
var breaker = {
	configurable: true,
	get() {
		broke = true;
	}
};
/**
* Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
* constructor, computed from the internals object itself and cached there on
* first read. One accessor per constructor rather than one per instance.
*/
function defineLazyInternal(inst, key, compute) {
	const proto = Object.getPrototypeOf(inst._zod);
	if (key in proto && installing !== inst._zod) {
		installing = void 0;
		return;
	}
	installing = inst._zod;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			Object.defineProperty(this, key, breaker);
			const outer = broke;
			broke = false;
			try {
				const value = compute(this);
				if (broke) delete this[key];
				else Object.defineProperty(this, key, {
					configurable: true,
					writable: true,
					value
				});
				broke = broke || outer;
				return value;
			} catch (err) {
				delete this[key];
				broke = broke || outer;
				throw err;
			}
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				value
			});
		}
	});
}
/**
* Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
* data property. One accessor per constructor rather than one per instance, because an own accessor
* puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
*/
function installLazyProp(inst, key, make, enumerable) {
	const proto = claim(inst, key);
	if (!proto) return;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			const desc = {
				configurable: true,
				writable: true,
				enumerable,
				value: void 0
			};
			Object.defineProperty(this, key, desc);
			desc.value = make(this);
			Object.defineProperty(this, key, desc);
			return desc.value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				enumerable,
				value
			});
		}
	});
}
/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
var CONSTANT_CATCH = "~constantCatch";
/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch(value) {
	const fn = () => value;
	fn[CONSTANT_CATCH] = true;
	return fn;
}
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/core.js
var _a$1;
var _zodDesc$1 = {
	value: void 0,
	enumerable: false
};
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
	const E = _E;
	if (E) {
		const saved = E.stackTraceLimit;
		if (typeof saved === "number") {
			try {
				E.stackTraceLimit = 0;
			} catch {
				_E = null;
				return new Definition();
			}
			try {
				return new Definition();
			} finally {
				E.stackTraceLimit = saved;
			}
		}
	}
	return new Definition();
}
function $constructor(name, initializer, proto, params) {
	const zodProto = {};
	function Internals(def) {
		this.def = def;
		this.constr = _;
		this.traits = /* @__PURE__ */ new Set();
	}
	Internals.prototype = zodProto;
	const protoMembers = proto;
	const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
	function init(inst, def) {
		if (!inst._zod) {
			_zodDesc$1.value = new Internals(def);
			try {
				Object.defineProperty(inst, "_zod", _zodDesc$1);
			} finally {
				_zodDesc$1.value = void 0;
			}
		}
		if (inst._zod.traits.has(name)) return;
		inst._zod.traits.add(name);
		initializer(inst, def);
		if (initialized) {
			const own = Object.getPrototypeOf(inst);
			const ctorProto = inst._zod.constr.prototype;
			let up = own;
			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
			const target = up ?? own;
			if (!initialized.has(target)) {
				initialized.add(target);
				members(target, protoMembers);
			}
		}
		const proto = _.prototype;
		for (const k in proto) {
			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
			if (!(k in inst)) inst[k] = proto[k].bind(inst);
		}
	}
	const Parent = params?.Parent ?? Object;
	class Definition extends Parent {}
	Object.defineProperty(Definition, "name", { value: name });
	function _(def) {
		const inst = params?.Parent ? newError(Definition) : this;
		init(inst, def);
		const deferred = inst._zod.deferred;
		if (deferred) {
			for (const fn of deferred) fn();
			inst._zod.deferred = void 0;
		}
		const pp = globalThis.__zod_globalConfig?.postProcessor;
		if (pp) pp(inst);
		return inst;
	}
	Object.defineProperty(_, "init", { value: init });
	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
		if (params?.Parent && inst instanceof params.Parent) return true;
		return inst?._zod?.traits?.has(name);
	} });
	Object.defineProperty(_, "name", { value: name });
	return _;
}
var $ZodAsyncError = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
var $ZodEncodeError = class extends Error {
	constructor(name) {
		super(`Encountered unidirectional transform during encode: ${name}`);
		this.name = "ZodEncodeError";
	}
};
(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
	if (newConfig) Object.assign(globalConfig, newConfig);
	return globalConfig;
}
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/errors.js
function _getMessage() {
	const internals = this._zod;
	internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
	return internals.message;
}
function _setMessage(value) {
	this._zod.message = value;
}
var _messageDesc = {
	get: _getMessage,
	set: _setMessage,
	enumerable: true,
	configurable: true
};
var _zodDesc = {
	value: void 0,
	enumerable: false
};
var _issuesDesc = {
	value: void 0,
	enumerable: false
};
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer$1 = (inst, def) => {
	inst.name = "$ZodError";
	_zodDesc.value = inst._zod;
	Object.defineProperty(inst, "_zod", _zodDesc);
	_issuesDesc.value = def;
	Object.defineProperty(inst, "issues", _issuesDesc);
	_zodDesc.value = void 0;
	_issuesDesc.value = void 0;
	Object.defineProperty(inst, "message", _messageDesc);
	const proto = Object.getPrototypeOf(inst);
	if (!_installedToString.has(proto)) {
		_installedToString.add(proto);
		Object.defineProperty(proto, "toString", {
			configurable: true,
			enumerable: false,
			get() {
				const value = () => this.message;
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
				return value;
			},
			set(value) {
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
			}
		});
	}
};
var $ZodError = $constructor("$ZodError", initializer$1);
var $ZodRealError = $constructor("$ZodError", initializer$1, void 0, { Parent: Error });
/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
* ("toString", "constructor") would otherwise read through to the prototype, and assigning
* "__proto__" would hit the setter instead of creating a key. */
function node(obj, key, make) {
	if (!Object.prototype.hasOwnProperty.call(obj, key)) {
		if (key === "__proto__") Object.defineProperty(obj, key, {
			value: make(),
			writable: true,
			enumerable: true,
			configurable: true
		});
		else obj[key] = make();
	}
	return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
	const fieldErrors = {};
	const formErrors = [];
	for (const sub of error.issues) if (sub.path.length > 0) node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
	else formErrors.push(mapper(sub));
	return {
		formErrors,
		fieldErrors
	};
}
function formatError(error, mapper = (issue) => issue.message) {
	const fieldErrors = { _errors: [] };
	const processError = (error, path = []) => {
		for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
		else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else {
			const fullpath = [...path, ...issue.path];
			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
			else {
				let curr = fieldErrors;
				let i = 0;
				while (i < fullpath.length) {
					const el = fullpath[i];
					const terminal = i === fullpath.length - 1;
					if (el === "_errors") {
						if (terminal) curr._errors.push(mapper(issue));
						i++;
						continue;
					}
					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {
						value: { _errors: [] },
						enumerable: true,
						writable: true,
						configurable: true
					});
					const node = curr[el];
					if (terminal) node._errors.push(mapper(issue));
					curr = node;
					i++;
				}
			}
		}
	};
	processError(error);
	return fieldErrors;
}
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
	return {
		callee: params?.callee ?? callee,
		Err: params?.Err
	};
}
var _parse = (_Err) => {
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, _params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
var _parseAsync = (_Err) => {
	const fn = async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: false
	} : { async: false };
	const result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length ? {
		success: false,
		error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
	} : {
		success: true,
		data: result.value
	};
};
var safeParse$1 = /* @__PURE__*/ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true
	} : { async: true };
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length ? {
		success: false,
		error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
	} : {
		success: true,
		data: result.value
	};
};
var safeParseAsync$1 = /* @__PURE__*/ _safeParseAsync($ZodRealError);
var _encode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return parse(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _decode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		return parse(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _encodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _decodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
	return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
	return _safeParseAsync(_Err)(schema, value, _ctx);
};
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/regexes.js
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
	return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
/** Returns a regex for validating an RFC 9562/4122 UUID.
*
* @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
var uuid = (version) => {
	if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
	return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
/** Practical email validation */
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji$1 = `^[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
	return new RegExp(_emoji$1, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
/** Anchors a pattern source. The interpolation lives here rather than at the call site because
* esbuild will not drop a `@__PURE__` call whose own argument interpolates a variable, but it
* will drop `anchor(dateSource)`. Keeping it inline pinned `date` into every bundle. */
function anchor(source) {
	return new RegExp(`^${source}$`);
}
var date = /*@__PURE__*/ anchor(dateSource);
function timeSource(args) {
	const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
	return typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time(args) {
	return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
	const opts = ["Z"];
	if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
	const qualified = `${timeSource({
		precision: args.precision,
		seconds: true
	})}(?:${opts.join("|")})`;
	const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
	return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string$1 = (params) => {
	const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
	return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number$1 = /^-?\d+(?:\.\d+)?$/;
var boolean$1 = /^(?:true|false)$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/checks.js
var $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
	var _a;
	inst._zod ?? (inst._zod = {});
	inst._zod.def = def;
	(_a = inst._zod).onattach ?? (_a.onattach = []);
});
/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
var _whenHasLength = (payload) => {
	const val = payload.value;
	return !nullish(val) && val.length !== void 0;
};
var numericOriginMap = {
	number: "number",
	bigint: "bigint",
	object: "date"
};
var $ZodCheckLessThan = /*@__PURE__*/ $constructor("$ZodCheckLessThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
		if (def.value < curr) {
			if (def.inclusive) bag.maximum = def.value;
			else bag.exclusiveMaximum = def.value;
		}
	});
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_big",
			maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckGreaterThan = /*@__PURE__*/ $constructor("$ZodCheckGreaterThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
		if (def.value > curr) {
			if (def.inclusive) bag.minimum = def.value;
			else bag.exclusiveMinimum = def.value;
		}
	});
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_small",
			minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMultipleOf = /*@__PURE__*/ $constructor("$ZodCheckMultipleOf", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.onattach.push((inst) => {
		var _a;
		(_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
	});
	inst._zod.check = (payload) => {
		if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
		if (typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;
		payload.issues.push({
			origin: typeof payload.value,
			code: "not_multiple_of",
			divisor: def.value,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckNumberFormat = /*@__PURE__*/ $constructor("$ZodCheckNumberFormat", (inst, def) => {
	$ZodCheck.init(inst, def);
	def.format = def.format || "float64";
	const isInt = def.format?.includes("int");
	const origin = isInt ? "int" : "number";
	const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		bag.format = def.format;
		bag.minimum = minimum;
		bag.maximum = maximum;
		if (isInt) bag.pattern = integer;
	});
	inst._zod.check = (payload) => {
		const input = payload.value;
		if (isInt) {
			if (!Number.isInteger(input)) {
				payload.issues.push({
					expected: origin,
					format: def.format,
					code: "invalid_type",
					continue: false,
					input,
					inst
				});
				return;
			}
			if (!Number.isSafeInteger(input)) {
				if (input > 0) payload.issues.push({
					input,
					code: "too_big",
					maximum: Number.MAX_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				else payload.issues.push({
					input,
					code: "too_small",
					minimum: Number.MIN_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				return;
			}
		}
		if (input < minimum) payload.issues.push({
			origin: "number",
			input,
			code: "too_small",
			minimum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
		if (input > maximum) payload.issues.push({
			origin: "number",
			input,
			code: "too_big",
			maximum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.onattach.push((inst) => {
		const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
		if (def.maximum < curr) inst._zod.bag.maximum = def.maximum;
	});
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units > def.maximum ? codePointLength(input) : units) <= def.maximum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_big",
			maximum: def.maximum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.onattach.push((inst) => {
		const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
		if (def.minimum > curr) inst._zod.bag.minimum = def.minimum;
	});
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_small",
			minimum: def.minimum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		bag.minimum = def.length;
		bag.maximum = def.length;
		bag.length = def.length;
	});
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
		if (length === def.length) return;
		const origin = getLengthableOrigin(input);
		const tooBig = length > def.length;
		payload.issues.push({
			origin,
			...tooBig ? {
				code: "too_big",
				maximum: def.length
			} : {
				code: "too_small",
				minimum: def.length
			},
			inclusive: true,
			exact: true,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckStringFormat = /*@__PURE__*/ $constructor("$ZodCheckStringFormat", (inst, def) => {
	var _a, _b;
	$ZodCheck.init(inst, def);
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		bag.format = def.format;
		if (def.pattern) {
			bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
			bag.patterns.add(def.pattern);
		}
	});
	if (def.pattern) (_a = inst._zod).check ?? (_a.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: def.format,
			input: payload.value,
			...def.pattern ? { pattern: def.pattern.toString() } : {},
			inst,
			continue: !def.abort
		});
	});
	else (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /*@__PURE__*/ $constructor("$ZodCheckRegex", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: payload.value,
			pattern: def.pattern.toString(),
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckLowerCase = /*@__PURE__*/ $constructor("$ZodCheckLowerCase", (inst, def) => {
	def.pattern ?? (def.pattern = lowercase);
	$ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /*@__PURE__*/ $constructor("$ZodCheckUpperCase", (inst, def) => {
	def.pattern ?? (def.pattern = uppercase);
	$ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /*@__PURE__*/ $constructor("$ZodCheckIncludes", (inst, def) => {
	$ZodCheck.init(inst, def);
	const escapedRegex = escapeRegex(def.includes);
	const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
	def.pattern = pattern;
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
		bag.patterns.add(pattern);
	});
	inst._zod.check = (payload) => {
		if (payload.value.includes(def.includes, def.position)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: def.includes,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckStartsWith = /*@__PURE__*/ $constructor("$ZodCheckStartsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
		bag.patterns.add(pattern);
	});
	inst._zod.check = (payload) => {
		if (payload.value.startsWith(def.prefix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: def.prefix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckEndsWith = /*@__PURE__*/ $constructor("$ZodCheckEndsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.onattach.push((inst) => {
		const bag = inst._zod.bag;
		bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
		bag.patterns.add(pattern);
	});
	inst._zod.check = (payload) => {
		if (payload.value.endsWith(def.suffix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: def.suffix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		payload.value = def.tx(payload.value);
	};
});
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/doc.js
var Doc = class {
	constructor(args = [], closed = {}) {
		this.content = [];
		this.indent = 0;
		this.args = args;
		this.closed = closed;
	}
	indented(fn) {
		this.indent += 1;
		fn(this);
		this.indent -= 1;
	}
	write(arg) {
		if (typeof arg === "function") {
			arg(this, { execution: "sync" });
			arg(this, { execution: "async" });
			return;
		}
		const lines = arg.split("\n").filter((x) => x);
		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
		for (const line of dedented) this.content.push(line);
	}
	compile() {
		const F = Function;
		const content = this?.content ?? [``];
		return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`)(...Object.values(this.closed));
	}
};
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/versions.js
var version = {
	major: 4,
	minor: 5,
	patch: 4
};
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/schemas.js
var $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
	var _a;
	inst ?? (inst = {});
	inst._zod.def = def;
	inst._zod.bag = inst._zod.bag || {};
	inst._zod.version = version;
	const defChecks = inst._zod.def.checks;
	const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
	if (checks.length === 0) {
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred?.push(() => {
			inst._zod.run = inst._zod.parse;
		});
	} else {
		const runChecks = (payload, checks, ctx) => {
			if (payload.memo) return payload;
			let isAborted = aborted(payload);
			let asyncResult;
			for (const ch of checks) {
				if (ch._zod.def.when) {
					if (explicitlyAborted(payload)) continue;
					if (!ch._zod.def.when(payload)) continue;
				} else if (isAborted) continue;
				const currLen = payload.issues.length;
				const _ = ch._zod.check(payload);
				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
					await _;
					if (payload.issues.length === currLen) return;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				});
				else {
					if (payload.issues.length === currLen) continue;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				}
			}
			if (asyncResult) return asyncResult.then(() => {
				return payload;
			});
			return payload;
		};
		const handleCanaryResult = (canary, payload, ctx) => {
			if (aborted(canary)) {
				canary.aborted = true;
				return canary;
			}
			const checkResult = runChecks(payload, checks, ctx);
			if (checkResult instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
			}
			return inst._zod.parse(checkResult, ctx);
		};
		inst._zod.run = (payload, ctx) => {
			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
			if (ctx.direction === "backward") {
				const canary = inst._zod.parse({
					value: payload.value,
					issues: []
				}, {
					...ctx,
					skipChecks: true
				});
				if (canary instanceof Promise) return canary.then((canary) => {
					return handleCanaryResult(canary, payload, ctx);
				});
				return handleCanaryResult(canary, payload, ctx);
			}
			const result = inst._zod.parse(payload, ctx);
			if (result instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return result.then((result) => runChecks(result, checks, ctx));
			}
			return runChecks(result, checks, ctx);
		};
	}
}, {
	get "~standard"() {
		return hide(this, "~standard", standardProps(this));
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	}
});
/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
var toStandardResult = (r) => r.success ? { value: r.data } : { issues: r.error?.issues };
function standardProps(inst) {
	return {
		validate: (value) => {
			try {
				return toStandardResult(safeParse$1(inst, value));
			} catch (_) {
				return safeParseAsync$1(inst, value).then(toStandardResult);
			}
		},
		vendor: "zod",
		version: 1
	};
}
var $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string$1(inst._zod.bag);
	inst._zod.parse = (payload, _) => {
		if (def.coerce) try {
			payload.value = String(payload.value);
		} catch (_) {}
		if (typeof payload.value === "string") return payload;
		payload.issues.push({
			expected: "string",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
var $ZodStringFormat = /*@__PURE__*/ $constructor("$ZodStringFormat", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	$ZodString.init(inst, def);
});
var $ZodGUID = /*@__PURE__*/ $constructor("$ZodGUID", (inst, def) => {
	def.pattern ?? (def.pattern = guid);
	$ZodStringFormat.init(inst, def);
});
var $ZodUUID = /*@__PURE__*/ $constructor("$ZodUUID", (inst, def) => {
	if (def.version) {
		const v = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[def.version];
		if (v === void 0) throw new Error(`Invalid UUID version: "${def.version}"`);
		def.pattern ?? (def.pattern = uuid(v));
	} else def.pattern ?? (def.pattern = uuid());
	$ZodStringFormat.init(inst, def);
});
var $ZodEmail = /*@__PURE__*/ $constructor("$ZodEmail", (inst, def) => {
	def.pattern ?? (def.pattern = email);
	$ZodStringFormat.init(inst, def);
});
/** Parses a URL for `$ZodURL`, applying the one guard the URL constructor cannot express. Returns the parsed URL, or a code naming the stage that rejected it — the runtime needs that distinction to pick an issue note, and compiled code only needs to know it is not a URL. */
function parseURLObject(trimmed, def) {
	if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) return 1;
	try {
		return new URL(trimmed);
	} catch {
		return 2;
	}
}
var asciiTabOrNewline = /[\t\n\r]/g;
/** The URL parser deletes every ASCII tab, LF and CR from its input before it parses, so `new URL("https://exa\nmple.com")` reports on `example.com`. Applying the same deletion to the returned value closes the half of that divergence which can move the host; the parser's other rewrite, stripping C0 controls at the edges, cannot. */
function stripTabAndNewline(value) {
	return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
	hostname.lastIndex = 0;
	return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
	protocol.lastIndex = 0;
	return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL = /*@__PURE__*/ $constructor("$ZodURL", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		try {
			const trimmed = payload.value.trim();
			const url = parseURLObject(trimmed, def);
			if (url === 1) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === 2) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (def.hostname && !urlHostnameOk(url, def.hostname)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: def.hostname.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			if (def.protocol && !urlProtocolOk(url, def.protocol)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: def.protocol.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
			return;
		} catch (_) {
			payload.issues.push({
				code: "invalid_format",
				format: "url",
				input: payload.value,
				inst,
				continue: !def.abort
			});
		}
	};
});
var $ZodEmoji = /*@__PURE__*/ $constructor("$ZodEmoji", (inst, def) => {
	def.pattern ?? (def.pattern = emoji());
	$ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /*@__PURE__*/ $constructor("$ZodNanoID", (inst, def) => {
	if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);
	def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
	$ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var $ZodCUID = /*@__PURE__*/ $constructor("$ZodCUID", (inst, def) => {
	def.pattern ?? (def.pattern = cuid);
	$ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /*@__PURE__*/ $constructor("$ZodCUID2", (inst, def) => {
	def.pattern ?? (def.pattern = cuid2);
	$ZodStringFormat.init(inst, def);
});
var $ZodULID = /*@__PURE__*/ $constructor("$ZodULID", (inst, def) => {
	def.pattern ?? (def.pattern = ulid);
	$ZodStringFormat.init(inst, def);
});
var $ZodXID = /*@__PURE__*/ $constructor("$ZodXID", (inst, def) => {
	def.pattern ?? (def.pattern = xid);
	$ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /*@__PURE__*/ $constructor("$ZodKSUID", (inst, def) => {
	def.pattern ?? (def.pattern = ksuid);
	$ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /*@__PURE__*/ $constructor("$ZodISODateTime", (inst, def) => {
	def.pattern ?? (def.pattern = datetime(def));
	$ZodStringFormat.init(inst, def);
	if (def.local || def.precision === -1) {
		inst._zod.bag.laxFormat = true;
		inst._zod.onattach.push((s) => {
			s._zod.bag.laxFormat = true;
		});
	}
});
var $ZodISODate = /*@__PURE__*/ $constructor("$ZodISODate", (inst, def) => {
	def.pattern ?? (def.pattern = date);
	$ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /*@__PURE__*/ $constructor("$ZodISOTime", (inst, def) => {
	def.pattern ?? (def.pattern = time(def));
	$ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /*@__PURE__*/ $constructor("$ZodISODuration", (inst, def) => {
	def.pattern ?? (def.pattern = duration);
	$ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /*@__PURE__*/ $constructor("$ZodIPv4", (inst, def) => {
	def.pattern ?? (def.pattern = ipv4);
	$ZodStringFormat.init(inst, def);
	inst._zod.bag.format = `ipv4`;
});
/** An IPv6 address is written with hex digits, colons and dots, and nothing else. The guard is what makes the check below an IPv6 check: `new URL("http://[...]")` parses an authority, not an address, so `@` and `\` re-delimit it and `"::@1\\"` validates against the host `0.0.0.1`. The URL parser also deletes ASCII tab, LF and CR rather than failing, which is how `"::1\n"` validated as `::1`. */
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
	if (!ipv6Alphabet.test(value)) return false;
	try {
		new URL(`http://[${value}]`);
		return true;
	} catch {
		return false;
	}
}
var $ZodIPv6 = /*@__PURE__*/ $constructor("$ZodIPv6", (inst, def) => {
	def.pattern ?? (def.pattern = ipv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.bag.format = `ipv6`;
	inst._zod.check = (payload) => {
		if (!isValidIPv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCIDRv4 = /*@__PURE__*/ $constructor("$ZodCIDRv4", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv4);
	$ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
	const parts = value.split("/");
	if (parts.length !== 2) return false;
	const [address, prefix] = parts;
	if (!prefix) return false;
	const prefixNum = Number(prefix);
	if (`${prefixNum}` !== prefix) return false;
	if (prefixNum < 0 || prefixNum > 128) return false;
	return isValidIPv6(address);
}
var $ZodCIDRv6 = /*@__PURE__*/ $constructor("$ZodCIDRv6", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidCIDRv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
function isValidBase64(data) {
	if (data === "") return true;
	if (/\s/.test(data)) return false;
	if (data.length % 4 !== 0) return false;
	try {
		atob(data);
		return true;
	} catch {
		return false;
	}
}
var $ZodBase64 = /*@__PURE__*/ $constructor("$ZodBase64", (inst, def) => {
	def.pattern ?? (def.pattern = base64);
	$ZodStringFormat.init(inst, def);
	inst._zod.bag.contentEncoding = "base64";
	inst._zod.check = (payload) => {
		if (isValidBase64(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
function isValidBase64URL(data) {
	if (!base64url.test(data)) return false;
	const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
	return isValidBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
}
var $ZodBase64URL = /*@__PURE__*/ $constructor("$ZodBase64URL", (inst, def) => {
	def.pattern ?? (def.pattern = base64url);
	$ZodStringFormat.init(inst, def);
	inst._zod.bag.contentEncoding = "base64url";
	inst._zod.check = (payload) => {
		if (isValidBase64URL(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodE164 = /*@__PURE__*/ $constructor("$ZodE164", (inst, def) => {
	def.pattern ?? (def.pattern = e164);
	$ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
	try {
		const tokensParts = token.split(".");
		if (tokensParts.length !== 3) return false;
		const [header] = tokensParts;
		if (!header) return false;
		const parsedHeader = JSON.parse(atob(header));
		if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT") return false;
		if (!parsedHeader.alg) return false;
		if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
		return true;
	} catch {
		return false;
	}
}
var $ZodJWT = /*@__PURE__*/ $constructor("$ZodJWT", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidJWT(payload.value, def.alg)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = inst._zod.bag.pattern ?? number$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Number(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
		const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
		payload.issues.push({
			expected: "number",
			code: "invalid_type",
			input,
			inst,
			...received ? { received } : {}
		});
		return payload;
	};
});
var $ZodNumberFormat = /*@__PURE__*/ $constructor("$ZodNumberFormat", (inst, def) => {
	$ZodCheckNumberFormat.init(inst, def);
	$ZodNumber.init(inst, def);
});
var $ZodBoolean = /*@__PURE__*/ $constructor("$ZodBoolean", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = boolean$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Boolean(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "boolean") return payload;
		payload.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
var $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload) => payload;
});
var $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		payload.issues.push({
			expected: "never",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
function handleArrayResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
var $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				expected: "array",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
		const proms = [];
		for (let i = 0; i < input.length; i++) {
			const item = input[i];
			const result = def.element._zod.run({
				value: item,
				issues: []
			}, ctx);
			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
			else handleArrayResult(result, payload, i);
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
});
function handlePropertyResult(result, final, key, input, optin, optout) {
	const isPresent = key in input;
	const isOptionalOut = optout === "optional";
	if (!isPresent && isOptionalOut && optin === "optional") return;
	if (result.issues.length) {
		if (optin !== void 0 && isOptionalOut && !isPresent) return;
		final.issues.push(...prefixIssues(key, result.issues));
	}
	if (!isPresent && optin === void 0) {
		if (!result.issues.length) final.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [key]
		});
		return;
	}
	if (result.value === void 0) {
		if (isPresent) final.value[key] = void 0;
	} else final.value[key] = result.value;
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
	const keys = Object.keys(def.shape);
	const ownSymbols = Object.getOwnPropertySymbols(def.shape);
	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
	const okeys = optionalKeys(def.shape);
	return {
		...def,
		allKeys,
		symbolKeys,
		keySet: new Set(keys),
		numKeys: keys.length,
		optionalKeys: new Set(okeys)
	};
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
	const unrecognized = [];
	const keySet = def.keySet;
	const _catchall = def.catchall._zod;
	const t = _catchall.def.type;
	const optin = _catchall.optin;
	const optout = _catchall.optout;
	for (const key in input) {
		if (keySet.has(key)) continue;
		if (key === "__proto__") {
			if (t === "never") unrecognized.push(key);
			continue;
		}
		if (t === "never") {
			unrecognized.push(key);
			continue;
		}
		const r = _catchall.run({
			value: input[key],
			issues: []
		}, ctx);
		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
		else handlePropertyResult(r, payload, key, input, optin, optout);
	}
	if (unrecognized.length) payload.issues.push({
		code: "unrecognized_keys",
		keys: unrecognized,
		input,
		inst,
		continue: true
	});
	if (!proms.length) return payload;
	return Promise.all(proms).then(() => {
		return payload;
	});
}
var propShapes = /* @__PURE__ */ new WeakMap();
var $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
	$ZodType.init(inst, def);
	if (!Object.getOwnPropertyDescriptor(def, "shape")?.get) {
		const sh = def.shape;
		propShapes.set(def, sh);
		Object.defineProperty(def, "shape", { get: () => {
			const newSh = { ...sh };
			Object.defineProperty(def, "shape", { value: newSh });
			propShapes.set(def, newSh);
			return newSh;
		} });
	}
	const _normalized = cached(() => normalizeDef(def));
	defineLazyInternal(inst, "propValues", (zod) => {
		const shape = zod.def.shape;
		const propValues = {};
		for (const key in shape) {
			const field = shape[key]._zod;
			if (field.values) {
				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp(propValues, key, /* @__PURE__ */ new Set());
				for (const v of field.values) propValues[key].add(v);
				if (field.optin !== void 0) propValues[key].add(void 0);
			}
		}
		return propValues;
	});
	const isObject$2 = isObject;
	const catchall = def.catchall;
	let value;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$2(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
		const proms = [];
		const shape = value.shape;
		for (const key of value.allKeys) {
			if (key === "__proto__") continue;
			const el = shape[key];
			const optin = el._zod.optin;
			const optout = el._zod.optout;
			const r = el._zod.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
			else handlePropertyResult(r, payload, key, input, optin, optout);
		}
		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
		return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
	};
});
var $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
	$ZodObject.init(inst, def);
	const superParse = inst._zod.parse;
	const _normalized = cached(() => normalizeDef(def));
	const memo = globalConfig.memoizer;
	const generateFastpass = (shape) => {
		const normalized = _normalized.value;
		const syms = normalized.symbolKeys;
		const doc = new Doc(["payload", "ctx"], {
			shape,
			inst,
			memo,
			syms
		});
		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
		const prefixStr = (id, k) => `
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
          }`;
		doc.write(`const input = payload.value;`);
		const ids = Object.create(null);
		let counter = 0;
		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;
		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
		for (const key of normalized.allKeys) {
			if (key === "__proto__") continue;
			const id = ids[key];
			const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
			const isPresent = `${k} in input`;
			const schema = shape[key];
			const optin = schema?._zod?.optin;
			const isOptionalIn = optin !== void 0;
			const isOptionalOut = schema?._zod?.optout === "optional";
			doc.write(`const ${id} = ${parseStr(k)};`);
			if (isOptionalIn && isOptionalOut) {
				const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
				doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
			} else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
			else doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        
        if (${id}.value === undefined) {
          if (${isPresent}) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }

      `);
		}
		doc.write(`payload.value = newResult;`);
		doc.write(`return payload;`);
		return doc.compile();
	};
	let fastpass;
	const isObject$3 = isObject;
	const jit = !globalConfig.jitless;
	const fastEnabled = jit && allowsEval.value;
	const catchall = def.catchall;
	let value;
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$3(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
			if (!fastpass) fastpass = generateFastpass(def.shape);
			payload = fastpass(payload, ctx);
			if (!catchall) return payload;
			return handleCatchall([], input, payload, ctx, value, inst);
		}
		return superParse(payload, ctx);
	};
});
function handleUnionResults(results, final, inst, ctx) {
	for (const result of results) if (result.issues.length === 0) {
		final.value = result.value;
		return final;
	}
	const nonaborted = results.filter((r) => !aborted(r));
	if (nonaborted.length === 1) {
		final.value = nonaborted[0].value;
		return nonaborted[0];
	}
	final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
	});
	return final;
}
var $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
	defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
	defineLazyInternal(inst, "values", (zod) => {
		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		if (zod.def.options.every((o) => o._zod.pattern)) {
			const patterns = zod.def.options.map((o) => o._zod.pattern);
			return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
		}
	});
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else {
				if (result.issues.length === 0) return result;
				results.push(result);
			}
		}
		if (!async) return handleUnionResults(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleUnionResults(results, payload, inst, ctx);
		});
	};
});
var $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		const left = def.left._zod.run({
			value: input,
			issues: []
		}, ctx);
		const right = def.right._zod.run({
			value: input,
			issues: []
		}, ctx);
		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
			return handleIntersectionResults(payload, left, right);
		});
		return handleIntersectionResults(payload, left, right);
	};
});
function mergeValues(a, b) {
	if (a === b) return {
		valid: true,
		data: a
	};
	if (a instanceof Date && b instanceof Date && +a === +b) return {
		valid: true,
		data: a
	};
	if (isPlainObject(a) && isPlainObject(b)) {
		const bKeys = Object.keys(b);
		const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
		const newObj = {
			...a,
			...b
		};
		if (Object.prototype.hasOwnProperty.call(newObj, "__proto__")) delete newObj.__proto__;
		for (const key of sharedKeys) {
			if (key === "__proto__") continue;
			const sharedValue = mergeValues(a[key], b[key]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
			};
			newObj[key] = sharedValue.data;
		}
		return {
			valid: true,
			data: newObj
		};
	}
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return {
			valid: false,
			mergeErrorPath: []
		};
		const newArray = [];
		for (let index = 0; index < a.length; index++) {
			const itemA = a[index];
			const itemB = b[index];
			const sharedValue = mergeValues(itemA, itemB);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
			};
			newArray.push(sharedValue.data);
		}
		return {
			valid: true,
			data: newArray
		};
	}
	return {
		valid: false,
		mergeErrorPath: []
	};
}
function handleIntersectionResults(result, left, right) {
	const unrecKeys = /* @__PURE__ */ new Map();
	let unrecIssue;
	const keyIssues = /* @__PURE__ */ new Map();
	const collect = (iss, side) => {
		let keys;
		if (iss.code === "unrecognized_keys" && !iss.path?.length) {
			unrecIssue ?? (unrecIssue = iss);
			keys = iss.keys;
		} else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
			const k = String(iss.path[0]);
			if (!keyIssues.has(k)) keyIssues.set(k, iss);
			keys = [k];
		} else return false;
		for (const k of keys) {
			if (!unrecKeys.has(k)) unrecKeys.set(k, {});
			unrecKeys.get(k)[side] = true;
		}
		return true;
	};
	for (const iss of left.issues) if (!collect(iss, "l")) result.issues.push(iss);
	for (const iss of right.issues) if (!collect(iss, "r")) result.issues.push(iss);
	const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
	if (bothKeys.length) {
		const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
		if (aggregated.length) result.issues.push({
			...unrecIssue,
			keys: aggregated
		});
		for (const k of bothKeys) if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));
	}
	const merged = mergeValues(left.value, right.value);
	if (!merged.valid) {
		if (aborted(result)) return result;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
	}
	result.value = merged.data;
	return result;
}
var $ZodRecord = /*@__PURE__*/ $constructor("$ZodRecord", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isPlainObject(input)) {
			payload.issues.push({
				expected: "record",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		const proms = [];
		const values = def.keyType._zod.values;
		if (values && !def.partial) {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			const recordKeys = /* @__PURE__ */ new Set();
			for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
				recordKeys.add(typeof key === "number" ? key.toString() : key);
				if (key === "__proto__") continue;
				const keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (keyResult.issues.length) {
					payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			let unrecognized;
			for (const key in input) if (!recordKeys.has(key)) {
				if (def.mode === "loose") {
					if (key === "__proto__") continue;
					payload.value[key] = input[key];
				} else {
					unrecognized = unrecognized ?? [];
					unrecognized.push(key);
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		} else {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			let unrecognized;
			for (const key of Reflect.ownKeys(input)) {
				if (key === "__proto__") continue;
				if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
				let keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (typeof key === "string" && number$1.test(key) && keyResult.issues.length) {
					const retryResult = def.keyType._zod.run({
						value: Number(key),
						issues: []
					}, ctx);
					if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (retryResult.issues.length === 0) keyResult = retryResult;
				}
				if (keyResult.issues.length) {
					if (def.mode === "loose") payload.value[key] = input[key];
					else if (values) {
						unrecognized = unrecognized ?? [];
						unrecognized.push(key);
					} else payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
});
var $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
	$ZodType.init(inst, def);
	const values = getEnumValues(def.entries);
	const valuesSet = new Set(values);
	inst._zod.values = valuesSet;
	const patternValues = values.filter((k) => propertyKeyTypes.has(typeof k));
	inst._zod.pattern = new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (valuesSet.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values,
			input,
			inst
		});
		return payload;
	};
});
var $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "optional";
	globalConfig.memoizer?.guard(inst);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		const _out = def.transform(payload.value, payload);
		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
			payload.value = output;
			return payload;
		});
		if (_out instanceof Promise) throw new $ZodAsyncError();
		payload.value = _out;
		return payload;
	};
});
function handleOptionalResult(payload, result) {
	payload.value = result.issues.length ? void 0 : result.value;
	return payload;
}
var $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	inst._zod.optout = "optional";
	defineLazyInternal(inst, "values", (zod) => {
		const values = zod.def.innerType._zod.values;
		return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === void 0) {
			if (def.innerType._zod.optin !== "defaulted") return payload;
			const result = def.innerType._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) return result.then((result) => handleOptionalResult(payload, result));
			return handleOptionalResult(payload, result);
		}
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
	inst._zod.parse = (payload, ctx) => {
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
	});
	defineLazyInternal(inst, "values", (zod) => {
		return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === null) return payload;
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) {
			payload.value = def.defaultValue;
			/**
			* $ZodDefault returns the default value immediately in forward direction.
			* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
			return payload;
		}
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
		return handleDefaultResult(result, def);
	};
});
function handleDefaultResult(payload, def) {
	if (payload.value === void 0) payload.value = def.defaultValue;
	return payload;
}
var $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) payload.value = def.defaultValue;
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => {
		const v = zod.def.innerType._zod.values;
		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));
		return handleNonOptionalResult(result, inst);
	};
});
function handleNonOptionalResult(payload, inst) {
	if (!payload.issues.length && payload.value === void 0) payload.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: payload.value,
		inst
	});
	return payload;
}
function handleCatchResult(payload, result, def, ctx) {
	if (!result.issues.length) {
		payload.value = result.value;
		if (result.memo) payload.memo = true;
		return payload;
	}
	payload.value = def.catchValue({
		...result,
		value: payload.value,
		error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
		input: payload.value
	});
	return payload;
}
var $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run({
			value: payload.value,
			issues: []
		}, ctx);
		if (result instanceof Promise) return result.then((result) => handleCatchResult(payload, result, def, ctx));
		return handleCatchResult(payload, result, def, ctx);
	};
});
var $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));
			return handlePipeResult(right, def.in, ctx);
		}
		const left = def.in._zod.run(payload, ctx);
		if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));
		return handlePipeResult(left, def.out, ctx);
	};
});
function handlePipeResult(left, next, ctx) {
	if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
		left.aborted = true;
		return left;
	}
	return next._zod.run({
		value: left.value,
		issues: left.issues
	}, ctx);
}
var $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then(handleReadonlyResult);
		return handleReadonlyResult(result);
	};
});
function handleReadonlyResult(payload) {
	if (!payload.memo) payload.value = Object.freeze(payload.value);
	return payload;
}
var $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
	$ZodCheck.init(inst, def);
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _) => {
		return payload;
	};
	inst._zod.check = (payload) => {
		const input = payload.value;
		const r = def.fn(input);
		if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));
		handleRefineResult(r, payload, input, inst);
	};
});
function handleRefineResult(result, payload, input, inst) {
	if (!result) {
		const _iss = {
			code: "custom",
			input,
			inst,
			path: [...inst._zod.def.path ?? []],
			continue: !inst._zod.def.abort
		};
		if (inst._zod.def.params) _iss.params = inst._zod.def.params;
		payload.issues.push(issue(_iss));
	}
}
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
	constructor() {
		super(`Cannot parse a reference cycle that closes through a transform`);
		this.name = "ZodCyclicError";
	}
};
/** Keyed off the context object every schema in one parse call already shares. */
var STATE = "~memo";
var NO_ISSUES = [];
function cloneIssues(issues) {
	return issues.map((iss) => iss.path ? {
		...iss,
		path: iss.path.slice()
	} : { ...iss });
}
var recursive = /*@__PURE__*/ new WeakMap();
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive(inst, stack) {
	const cached = recursive.get(inst);
	if (cached !== void 0) return cached;
	if (stack.has(inst)) return true;
	stack.add(inst);
	let result = false;
	const check = (child) => {
		if (!result && child?._zod && isRecursive(child, stack)) result = true;
	};
	const def = inst._zod.def;
	switch (def.type) {
		case "object":
			for (const key of Reflect.ownKeys(def.shape)) check(def.shape[key]);
			check(def.catchall);
			break;
		case "array":
			check(def.element);
			break;
		case "tuple":
			for (const el of def.items) check(el);
			check(def.rest);
			break;
		case "record":
		case "map":
			check(def.keyType);
			check(def.valueType);
			break;
		case "set":
			check(def.valueType);
			break;
		case "union":
			for (const el of def.options) check(el);
			break;
		case "intersection":
			check(def.left);
			check(def.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			check(def.innerType);
			break;
		case "pipe":
			check(def.in);
			check(def.out);
			break;
		case "function":
			check(def.input);
			check(def.output);
			break;
		case "lazy":
			check(inst._zod.innerType);
			break;
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (const key in def) {
			const desc = Object.getOwnPropertyDescriptor(def, key);
			if (!desc || desc.get) continue;
			const value = desc.value;
			if (!value || typeof value !== "object") continue;
			if (value._zod) check(value);
			else if (Array.isArray(value)) for (const el of value) check(el);
		}
	}
	stack.delete(inst);
	recursive.set(inst, result);
	return result;
}
function bucketFor(state, inst) {
	let bucket = state.buckets.get(inst);
	if (!bucket) {
		bucket = /* @__PURE__ */ new Map();
		state.buckets.set(inst, bucket);
	}
	return bucket;
}
var handoff;
var open = [];
var memo = {
	alloc(_inst, payload, empty) {
		const bucket = handoff;
		if (!bucket) return empty;
		handoff = void 0;
		const entry = {
			value: empty,
			issues: null
		};
		bucket.set(payload.value, entry);
		open.push(entry);
		return empty;
	},
	guard(inst) {
		var _a;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();
				return base(payload, ctx);
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	},
	attach(inst) {
		var _a;
		let isRecursiveInst;
		let lastCtx;
		let lastBucket;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (isRecursiveInst === void 0) {
					isRecursiveInst = isRecursive(inst, /* @__PURE__ */ new Set());
					if (!isRecursiveInst) {
						inst._zod.parse = base;
						if (inst._zod.run === wrapped) inst._zod.run = base;
						return base(payload, ctx);
					}
				}
				const input = payload.value;
				if (input === null || typeof input !== "object") return base(payload, ctx);
				let state = ctx[STATE];
				if (!state) {
					state = {
						buckets: /* @__PURE__ */ new Map(),
						backEdges: void 0
					};
					ctx[STATE] = state;
				}
				let bucket;
				if (lastCtx === ctx) bucket = lastBucket;
				else {
					bucket = bucketFor(state, inst);
					lastCtx = ctx;
					lastBucket = bucket;
				}
				const hit = bucket.get(input);
				if (hit) {
					payload.value = hit.value;
					if (hit.issues) {
						if (hit.issues.length) payload.issues.push(...cloneIssues(hit.issues));
					} else {
						payload.memo = true;
						state.backEdges ?? (state.backEdges = /* @__PURE__ */ new Set());
						state.backEdges.add(hit.value);
					}
					return payload;
				}
				handoff = bucket;
				const depth = open.length;
				const result = base(payload, ctx);
				handoff = void 0;
				const entry = open.length > depth ? open.pop() : void 0;
				if (result instanceof Promise) return result.then((r) => {
					if (entry) entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
					return r;
				});
				if (entry) entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
				return result;
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	}
};
/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer() {
	return memo;
}
/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge(ctx, value) {
	const backEdges = ctx[STATE]?.backEdges;
	return backEdges !== void 0 && value !== null && typeof value === "object" && backEdges.has(value);
}
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/locales/en.js
var error = () => {
	const Sizable = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function getSizing(origin) {
		return Sizable[origin] ?? null;
	}
	const FormatDictionary = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		credit_card: "credit card number",
		jwt: "JWT",
		template_literal: "input"
	};
	const TypeDictionary = { nan: "NaN" };
	function getTypeName(type, input) {
		if (type === "number" && typeof input === "number" && !Number.isFinite(input)) return String(input);
		return TypeDictionary[type] ?? type;
	}
	return (issue) => {
		switch (issue.code) {
			case "invalid_type": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType(issue.input), issue.input)}`;
			case "invalid_value":
				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
				return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
			case "too_big": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
				return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
			}
			case "too_small": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
			}
			case "invalid_format": {
				const _issue = issue;
				if (_issue.format === "starts_with") return `Invalid string: must start with "${_issue.prefix}"`;
				if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
				if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
				if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${issue.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${issue.origin}`;
			case "invalid_union":
				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(" | ")}`;
				if (issue.inclusive === false) return "Invalid input: more than one option matched";
				return "Invalid input";
			case "invalid_element": return `Invalid value in ${issue.origin}`;
			default: return `Invalid input`;
		}
	};
};
function en_default() {
	return { localeError: error() };
}
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/registries.js
var _a;
var $ZodRegistry = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
	}
	add(schema, ..._meta) {
		const meta = _meta[0];
		this._map.set(schema, meta);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
		return this;
	}
	clear() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
		return this;
	}
	remove(schema) {
		const meta = this._map.get(schema);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
		this._map.delete(schema);
		return this;
	}
	get(schema) {
		const p = schema._zod.parent;
		if (p) {
			const pm = { ...this.get(p) ?? {} };
			delete pm.id;
			const f = {
				...pm,
				...this._map.get(schema)
			};
			return Object.keys(f).length ? f : void 0;
		}
		return this._map.get(schema);
	}
	has(schema) {
		return this._map.has(schema);
	}
};
function registry() {
	return new $ZodRegistry();
}
(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/api.js
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
	return new Class({
		type: "string",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
	return new Class({
		type: "string",
		format: "email",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
	return new Class({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v4",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v6",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v7",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
	return new Class({
		type: "string",
		format: "url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _emoji(Class, params) {
	return new Class({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
	return new Class({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link _cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
	return new Class({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
	return new Class({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
	return new Class({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
	return new Class({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
	return new Class({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
	return new Class({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
	return new Class({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
	return new Class({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
	return new Class({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
	return new Class({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
	return new Class({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
	return new Class({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: false,
		local: false,
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
	return new Class({
		type: "string",
		format: "date",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
	return new Class({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
	return new Class({
		type: "string",
		format: "duration",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
	return new Class({
		type: "number",
		checks: [],
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
	return new Class({
		type: "number",
		check: "number_format",
		abort: false,
		format: "safeint",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
	return new Class({
		type: "boolean",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
	return new Class({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
	return new Class({
		type: "never",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
	return new $ZodCheckMultipleOf({
		check: "multiple_of",
		...normalizeParams(params),
		value
	});
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
	return new $ZodCheckMaxLength({
		check: "max_length",
		...normalizeParams(params),
		maximum
	});
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
	return new $ZodCheckMinLength({
		check: "min_length",
		...normalizeParams(params),
		minimum
	});
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
	return new $ZodCheckLengthEquals({
		check: "length_equals",
		...normalizeParams(params),
		length
	});
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
	return new $ZodCheckRegex({
		check: "string_format",
		format: "regex",
		...normalizeParams(params),
		pattern
	});
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
	return new $ZodCheckLowerCase({
		check: "string_format",
		format: "lowercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
	return new $ZodCheckUpperCase({
		check: "string_format",
		format: "uppercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
	return new $ZodCheckIncludes({
		check: "string_format",
		format: "includes",
		...normalizeParams(params),
		includes
	});
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
	return new $ZodCheckStartsWith({
		check: "string_format",
		format: "starts_with",
		...normalizeParams(params),
		prefix
	});
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
	return new $ZodCheckEndsWith({
		check: "string_format",
		format: "ends_with",
		...normalizeParams(params),
		suffix
	});
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
	return new $ZodCheckOverwrite({
		check: "overwrite",
		tx
	});
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
	return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
	return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
	return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
	return new Class({
		type: "array",
		element,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...normalizeParams(_params)
	});
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
	const ch = /* @__PURE__ */ _check((payload) => {
		payload.addIssue = (issue$3) => {
			if (typeof issue$3 === "string") payload.issues.push(issue(issue$3, payload.value, ch._zod.def));
			else {
				const _issue = issue$3;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = ch);
				_issue.continue ?? (_issue.continue = !ch._zod.def.abort);
				payload.issues.push(issue(_issue));
			}
		};
		return fn(payload.value, payload);
	}, params);
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
	const ch = new $ZodCheck({
		check: "custom",
		...normalizeParams(params)
	});
	ch._zod.check = fn;
	return ch;
}
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp(target, key, source[key]);
	return target;
}
function initializeContext(params) {
	let target = params?.target ?? "draft-2020-12";
	if (target === "draft-4") target = "draft-04";
	if (target === "draft-7") target = "draft-07";
	return {
		processors: params.processors ?? {},
		metadataRegistry: params?.metadata ?? globalRegistry,
		target,
		unrepresentable: params?.unrepresentable ?? "throw",
		override: params?.override ?? (() => {}),
		io: params?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: params?.cycles ?? "ref",
		reused: params?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: params?.external ?? void 0
	};
}
/**
* Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
* `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
* custom JSON Schema was written into `json`, in which case the caller must not write its own.
*/
function handleUnrepresentable(schema, ctx, json, params, message) {
	const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
		zodSchema: schema,
		path: params.path,
		message
	}) : ctx.unrepresentable;
	if (result === "any") return false;
	if (result === void 0 || result === "throw") throw new Error(message);
	Object.assign(json, result);
	return true;
}
function process$1(schema, ctx, _params = {
	path: [],
	schemaPath: []
}) {
	var _a;
	const def = schema._zod.def;
	const seen = ctx.seen.get(schema);
	if (seen) {
		seen.count++;
		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
		return seen.schema;
	}
	const result = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: _params.path
	};
	ctx.seen.set(schema, result);
	ctx.sharedDefsExtractedFor = void 0;
	ctx.sharedEmitDoneFor = void 0;
	const overrideSchema = schema._zod.toJSONSchema?.();
	if (overrideSchema) result.schema = overrideSchema;
	else {
		const params = {
			..._params,
			schemaPath: [..._params.schemaPath, schema],
			path: _params.path
		};
		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
		else {
			const _json = result.schema;
			const processor = ctx.processors[def.type];
			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
			processor(schema, ctx, _json, params);
		}
		const parent = schema._zod.parent;
		if (parent) {
			if (!result.ref) result.ref = parent;
			process$1(parent, ctx, params);
			ctx.seen.get(parent).isParent = true;
		}
	}
	const meta = ctx.metadataRegistry.get(schema);
	if (meta) assignProps(result.schema, meta);
	if (ctx.io === "input" && isTransforming(schema)) {
		delete result.schema.examples;
		delete result.schema.default;
	}
	if (ctx.io === "input" && "_prefault" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);
	delete result.schema._prefault;
	return ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
	return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;
	const idToSchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.entries()) {
		const id = ctx.metadataRegistry.get(entry[0])?.id;
		if (id) {
			const existing = idToSchema.get(id);
			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			idToSchema.set(id, entry[0]);
		}
	}
	const makeURI = (entry) => {
		const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
		if (ctx.external) {
			const externalId = ctx.external.registry.get(entry[0])?.id;
			const uriGenerator = ctx.external.uri ?? ((id) => id);
			if (externalId) return { ref: uriGenerator(externalId) };
			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
			entry[1].defId = id;
			return {
				defId: id,
				ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`
			};
		}
		const uriPrefix = `#`;
		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };
		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
		return {
			defId,
			ref: defUriPrefix + encodeJSONPointerSegment(defId)
		};
	};
	const extractToDef = (entry) => {
		if (entry[1].schema.$ref) return;
		const seen = entry[1];
		const { ref, defId } = makeURI(entry);
		seen.def = { ...seen.schema };
		if (defId) seen.defId = defId;
		const schema = seen.schema;
		for (const key in schema) delete schema[key];
		schema.$ref = ref;
	};
	if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (schema === entry[0]) {
			extractToDef(entry);
			continue;
		}
		if (ctx.external) {
			const ext = ctx.external.registry.get(entry[0])?.id;
			if (schema !== entry[0] && ext) {
				extractToDef(entry);
				continue;
			}
		}
		if (ctx.metadataRegistry.get(entry[0])?.id) {
			extractToDef(entry);
			continue;
		}
		if (seen.cycle) {
			extractToDef(entry);
			continue;
		}
		if (seen.count > 1) {
			if (ctx.reused === "ref") {
				extractToDef(entry);
				continue;
			}
		}
	}
	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}
/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion(schema) {
	const options = schema.anyOf;
	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;
	const types = [];
	for (const option of options) {
		if (!option || typeof option !== "object") return;
		compactTypeUnion(option);
		const keys = Object.keys(option);
		if (keys.length !== 1 || keys[0] !== "type") return;
		const type = option.type;
		for (const member of Array.isArray(type) ? type : [type]) {
			if (typeof member !== "string") return;
			if (!types.includes(member)) types.push(member);
		}
	}
	delete schema.anyOf;
	schema.type = types.length === 1 ? types[0] : types;
}
/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
* an annotation like `description` — makes a member unfoldable, so a constraint this does not
* understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
var FOLDABLE_KEYS = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]);
var UNION_KEYS = ["oneOf", "anyOf"];
/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint(member) {
	const extra = member.additionalProperties;
	if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null) return null;
	return Object.keys(extra).length ? extra : null;
}
/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects(members) {
	const objects = [];
	for (const member of members) {
		if (typeof member !== "object" || member.type !== "object") return null;
		for (const key in member) if (!FOLDABLE_KEYS.has(key)) return null;
		objects.push(member);
	}
	const properties = {};
	const required = /* @__PURE__ */ new Set();
	for (const object of objects) {
		for (const key in object.properties) {
			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
			const parts = [];
			for (const other of objects) {
				const part = other.properties?.[key] ?? undeclaredConstraint(other);
				if (part === null || part === void 0) continue;
				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
			}
			assignProp(properties, key, parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts });
		}
		for (const key of object.required ?? []) required.add(key);
	}
	const folded = {
		type: "object",
		properties
	};
	if (required.size) folded.required = [...required];
	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;
	else {
		const constraints = [];
		for (const object of objects) {
			const constraint = undeclaredConstraint(object);
			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
		}
		if (constraints.length === 1) folded.additionalProperties = constraints[0];
		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };
	}
	return folded;
}
/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
* closed object members reject each other's keys and the schema validates nothing. Zod's parser
* pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
* *every* side rejects it — so the emitted schema has to pool them too, and folding the members
* into one object is the encoding that says so on every target.
*
* This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
* machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
* keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection(json) {
	const allOf = json.allOf;
	if (!Array.isArray(allOf) || allOf.length < 2) return;
	for (const key of FOLDABLE_KEYS) if (key in json) return;
	const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
	let folded = null;
	if (!unions.length) folded = foldObjects(allOf);
	else {
		const union = unions[0];
		const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
		if (Object.keys(union).length !== 1) return;
		const rest = allOf.filter((m) => m !== union);
		const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
		if (branches.some((b) => !b)) return;
		folded = { [keyword]: branches };
	}
	if (!folded) return;
	delete json.allOf;
	assignProps(json, folded);
}
function finalize(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const flattenRef = (zodSchema) => {
		const seen = ctx.seen.get(zodSchema);
		if (seen.ref === null) return;
		const schema = seen.def ?? seen.schema;
		const _cached = { ...schema };
		const ref = seen.ref;
		seen.ref = null;
		if (ref) {
			flattenRef(ref);
			const refSeen = ctx.seen.get(ref);
			const refSchema = refSeen.schema;
			if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
				schema.allOf = schema.allOf ?? [];
				schema.allOf.push(refSchema);
			} else assignProps(schema, refSchema);
			assignProps(schema, _cached);
			if (zodSchema._zod.parent === ref) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (!(key in _cached)) delete schema[key];
			}
			if (refSchema.$ref && refSeen.def) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
			}
		}
		const parent = zodSchema._zod.parent;
		if (parent && parent !== ref) {
			flattenRef(parent);
			const parentSeen = ctx.seen.get(parent);
			if (parentSeen?.schema.$ref) {
				schema.$ref = parentSeen.schema.$ref;
				if (parentSeen.def) for (const key in schema) {
					if (key === "$ref" || key === "allOf") continue;
					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
				}
			}
		}
		ctx.override({
			zodSchema,
			jsonSchema: schema,
			path: seen.path ?? []
		});
	};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
		if (ctx.target !== "openapi-3.0") for (const entry of ctx.seen.entries()) compactTypeUnion(entry[1].def ?? entry[1].schema);
		for (const rewrite of ctx.deferred) rewrite();
		if (ctx.intersections.length) {
			const carriers = /* @__PURE__ */ new Map();
			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {
				const allOf = json?.allOf;
				if (!Array.isArray(allOf)) continue;
				const existing = carriers.get(allOf);
				if (existing) existing.push(json);
				else carriers.set(allOf, [json]);
			}
			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection(json);
		}
	}
	const result = {};
	if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
	else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
	else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
	else if (ctx.target === "openapi-3.0") {}
	if (ctx.external?.uri) {
		const id = ctx.external.registry.get(schema)?.id;
		if (!id) throw new Error("Schema is missing an `id` property");
		result.$id = ctx.external.uri(id);
	}
	assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
	const defs = ctx.external?.defs ?? {};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.def && seen.defId) {
			if (seen.def.id === seen.defId) delete seen.def.id;
			assignProp(defs, seen.defId, seen.def);
		}
	}
	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;
	if (ctx.external) {} else if (Object.keys(defs).length > 0) {
		if (ctx.target === "draft-2020-12") result.$defs = defs;
		else result.definitions = defs;
	}
	try {
		const finalized = JSON.parse(JSON.stringify(result));
		Object.defineProperty(finalized, "~standard", {
			value: {
				...schema["~standard"],
				jsonSchema: {
					input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
					output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
				}
			},
			enumerable: false,
			writable: false
		});
		return finalized;
	} catch (_err) {
		throw new Error("Error converting schema to JSON.");
	}
}
function isTransforming(_schema, _ctx) {
	const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
	if (ctx.seen.has(_schema)) return false;
	ctx.seen.add(_schema);
	const def = _schema._zod.def;
	if (def.type === "transform") return true;
	if (def.type === "array") return isTransforming(def.element, ctx);
	if (def.type === "set") return isTransforming(def.valueType, ctx);
	if (def.type === "lazy") return isTransforming(def.getter(), ctx);
	if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") return isTransforming(def.innerType, ctx);
	if (def.type === "intersection") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
	if (def.type === "record" || def.type === "map") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
	if (def.type === "pipe") {
		if (_schema._zod.traits.has("$ZodCodec")) return true;
		return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
	}
	if (def.type === "object") {
		for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;
		return false;
	}
	if (def.type === "union") {
		for (const option of def.options) if (isTransforming(option, ctx)) return true;
		return false;
	}
	if (def.type === "tuple") {
		for (const item of def.items) if (isTransforming(item, ctx)) return true;
		if (def.rest && isTransforming(def.rest, ctx)) return true;
		return false;
	}
	return false;
}
/**
* Creates a toJSONSchema method for a schema instance.
* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
*/
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
	const ctx = initializeContext({
		...params,
		processors
	});
	process$1(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
	const { libraryOptions, target } = params ?? {};
	const ctx = initializeContext({
		...libraryOptions ?? {},
		target,
		io,
		processors
	});
	process$1(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
	const json = _json;
	json.type = "string";
	const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = schema._zod.bag;
	if (typeof minimum === "number") json.minLength = minimum;
	if (typeof maximum === "number") json.maxLength = maximum;
	if (format) {
		json.format = formatMap[format] ?? format;
		if (json.format === "") delete json.format;
		if (format === "time" || laxFormat) delete json.format;
	}
	if (contentEncoding) json.contentEncoding = contentEncoding;
	if (patterns && patterns.size > 0) {
		const patternList = [...patterns];
		if (patternList.length === 1) json.pattern = patternList[0].source;
		else if (patternList.length > 1) json.allOf = [...patternList.map((regex) => ({
			...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: regex.source
		}))];
	}
};
var numberProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
	if (typeof format === "string" && format.includes("int")) json.type = "integer";
	else json.type = "number";
	const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
	const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
	const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
	if (exMin) {
		if (legacy) {
			json.minimum = exclusiveMinimum;
			json.exclusiveMinimum = true;
		} else json.exclusiveMinimum = exclusiveMinimum;
	} else if (typeof minimum === "number") json.minimum = minimum;
	if (exMax) {
		if (legacy) {
			json.maximum = exclusiveMaximum;
			json.exclusiveMaximum = true;
		} else json.exclusiveMaximum = exclusiveMaximum;
	} else if (typeof maximum === "number") json.maximum = maximum;
	if (typeof multipleOf === "number") {
		if (Number.isFinite(multipleOf) && multipleOf !== 0) json.multipleOf = Math.abs(multipleOf);
		else handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${multipleOf} cannot be represented in JSON Schema`);
	}
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
	json.type = "boolean";
};
var neverProcessor = (_schema, _ctx, json, _params) => {
	json.not = {};
};
var enumProcessor = (schema, _ctx, json, _params) => {
	const def = schema._zod.def;
	const values = getEnumValues(def.entries);
	if (values.length === 0) {
		json.not = {};
		return;
	}
	if (values.every((v) => typeof v === "number")) json.type = "number";
	if (values.every((v) => typeof v === "string")) json.type = "string";
	json.enum = values;
};
var customProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const { minimum, maximum } = schema._zod.bag;
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
	json.type = "array";
	json.items = process$1(def.element, ctx, {
		...params,
		path: [...params.path, "items"]
	});
};
function inputOptin(schema) {
	const def = schema._zod.def;
	if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) return inputOptin(def.out);
	if (def.type === "catch") return inputOptin(def.innerType);
	return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const shape = def.shape;
	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) return;
	json.type = "object";
	json.properties = {};
	for (const key in shape) assignProp(json.properties, key, process$1(shape[key], ctx, {
		...params,
		path: [
			...params.path,
			"properties",
			key
		]
	}));
	const allKeys = new Set(Object.keys(shape));
	const requiredKeys = new Set([...allKeys].filter((key) => {
		const field = def.shape[key];
		if (ctx.io === "input") return inputOptin(field) === void 0;
		else return field._zod.optout === void 0;
	}));
	if (requiredKeys.size > 0) json.required = Array.from(requiredKeys);
	if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
	else if (!def.catchall) {
		if (ctx.io === "output") json.additionalProperties = false;
	} else if (def.catchall) json.additionalProperties = process$1(def.catchall, ctx, {
		...params,
		path: [...params.path, "additionalProperties"]
	});
};
var unionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const isExclusive = def.inclusive === false;
	const options = def.options.map((x, i) => process$1(x, ctx, {
		...params,
		path: [
			...params.path,
			isExclusive ? "oneOf" : "anyOf",
			i
		]
	}));
	if (isExclusive) json.oneOf = options;
	else json.anyOf = options;
};
var intersectionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const a = process$1(def.left, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			0
		]
	});
	const b = process$1(def.right, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			1
		]
	});
	const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
	json.allOf = allOf;
	ctx.intersections.push(allOf);
};
/** JSON object keys are always strings, so a numeric record key schema is re-expressed over the
* numeric-string form the record parser matches. Deferred to `finalize`, after the flatten: a key
* behind a wrapper only carries its own `type` before then, and a union key only has its branches.
*
* A numeric bound cannot apply to a property name, so `minimum` and its siblings are dropped rather
* than carried over: keeping them beside `type: "string"` reproduces the match-nothing schema this
* exists to fix. A key that carries one therefore emits wider than the record parses — `z.record(z.number().min(5), V)`
* accepts `"3"` — which is the deliberate trade, since throwing on it would reject an ordinary schema
* outright. */
function stringifyKeyNames(bySchema, json, visited) {
	if (json.$ref) {
		if (visited.has(json)) return json;
		visited.add(json);
		const def = bySchema.get(json)?.def;
		if (!def) return json;
		const inlined = stringifyKeyNames(bySchema, def, visited);
		return inlined === def ? json : inlined;
	}
	for (const keyword of ["anyOf", "oneOf"]) {
		const branches = json[keyword];
		if (!Array.isArray(branches)) continue;
		const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
		if (mapped.some((branch, i) => branch !== branches[i])) json = {
			...json,
			[keyword]: mapped
		};
	}
	const types = Array.isArray(json.type) ? json.type : [json.type];
	const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
	const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
	if (!numericType && !values?.some((v) => typeof v === "number")) return json;
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
	if (rest.enum) rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
	else if (typeof rest.const === "number") rest.const = String(rest.const);
	if (!numericType) return rest;
	rest.type = "string";
	if (!values) rest.pattern = (types.includes("number") ? number$1 : integer).source;
	return rest;
}
/** Every record of one conversion, so the carriers are found in a single pass rather than once per record. */
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
	const bySchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.values()) if (entry.def && !bySchema.has(entry.schema)) bySchema.set(entry.schema, entry);
	const rewrites = /* @__PURE__ */ new Map();
	for (const record of pendingRecords.get(ctx) ?? []) {
		const seen = ctx.seen.get(record);
		const names = (seen?.def ?? seen?.schema)?.propertyNames;
		if (!names || names === true || rewrites.has(names)) continue;
		const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
		if (rewritten !== names) rewrites.set(names, rewritten);
	}
	if (!rewrites.size) return;
	for (const entry of ctx.seen.values()) for (const carrier of [entry.schema, entry.def]) {
		const rewritten = carrier && rewrites.get(carrier.propertyNames);
		if (rewritten) carrier.propertyNames = rewritten;
	}
}
var recordProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "object";
	const keyType = def.keyType;
	const patterns = keyType._zod.bag?.patterns;
	if (def.mode === "loose" && patterns && patterns.size > 0) {
		const valueSchema = process$1(def.valueType, ctx, {
			...params,
			path: [
				...params.path,
				"patternProperties",
				"*"
			]
		});
		json.patternProperties = {};
		for (const pattern of patterns) assignProp(json.patternProperties, pattern.source, valueSchema);
	} else {
		if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
			json.propertyNames = process$1(def.keyType, ctx, {
				...params,
				path: [...params.path, "propertyNames"]
			});
			let pending = pendingRecords.get(ctx);
			if (!pending) {
				pending = [];
				pendingRecords.set(ctx, pending);
				ctx.deferred.push(() => rewriteKeyNames(ctx));
			}
			pending.push(schema);
		}
		json.additionalProperties = process$1(def.valueType, ctx, {
			...params,
			path: [...params.path, "additionalProperties"]
		});
	}
	const keyValues = keyType._zod.values;
	const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
	if (keyValues && !def.partial && !omittableOnInput) {
		const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
		if (validKeyValues.length > 0) json.required = validKeyValues.map(String);
	}
};
var nullableProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const inner = process$1(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	if (ctx.target === "openapi-3.0") {
		seen.ref = def.innerType;
		json.nullable = true;
	} else json.anyOf = [inner, { type: "null" }];
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	process$1(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
* A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
* unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
var UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
	let unrepresentable = false;
	const serialized = JSON.stringify(value, (_, val) => {
		if (typeof val !== "bigint") return val;
		unrepresentable = true;
		return null;
	});
	if (!unrepresentable) return JSON.parse(serialized);
	handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
	return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	process$1(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	process$1(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	if (ctx.io !== "input") return;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	process$1(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	let catchValue;
	try {
		catchValue = def.catchValue(void 0);
	} catch {
		handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	const inIsTransform = def.in._zod.traits.has("$ZodTransform");
	const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
	process$1(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	process$1(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	process$1(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
	Object.defineProperty(proto, key, {
		configurable: true,
		enumerable: false,
		get() {
			const value = make(this);
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
			return value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
		}
	});
}
var initializer = (inst, issues) => {
	$ZodError.init(inst, issues);
	inst.name = "ZodError";
	const proto = Object.getPrototypeOf(inst);
	if (_installedErrorProtos.has(proto)) return;
	_installedErrorProtos.add(proto);
	_lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
	_lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
	_lazyMethod(proto, "addIssue", (self) => (issue) => {
		self.issues.push(issue);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	_lazyMethod(proto, "addIssues", (self) => (issues) => {
		self.issues.push(...issues);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	Object.defineProperty(proto, "isEmpty", {
		configurable: true,
		enumerable: false,
		get() {
			return this.issues.length === 0;
		}
	});
};
var ZodRealError = /*@__PURE__*/ $constructor("ZodError", initializer, void 0, { Parent: Error });
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/classic/parse.js
var parse = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
//#endregion
//#region node_modules/.pnpm/zod@4.5.4/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
	if (!globalConfig.localeError) config(en_default());
}
function _ensureDefaultMemoizer() {
	if (!globalConfig.memoizer) config({ memoizer: memoizer() });
}
var ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
	_ensureDefaultLocale();
	$ZodType.init(inst, def);
	inst.def = def;
	inst.type = def.type;
	return inst;
}, {
	check(...chks) {
		const def = this.def;
		return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
			check: ch,
			def: { check: "custom" },
			onattach: []
		} } : ch)] }), { parent: true });
	},
	with(...chks) {
		return this.check(...chks);
	},
	clone(def, params) {
		return clone(this, def, params);
	},
	brand() {
		return this;
	},
	register(reg, meta) {
		reg.add(this, meta);
		return this;
	},
	refine(check, params) {
		return this.check(refine(check, params));
	},
	superRefine(refinement, params) {
		return this.check(superRefine(refinement, params));
	},
	overwrite(fn) {
		return this.check(/* @__PURE__ */ _overwrite(fn));
	},
	optional() {
		return optional(this);
	},
	exactOptional() {
		return exactOptional(this);
	},
	nullable() {
		return nullable(this);
	},
	nullish() {
		return optional(nullable(this));
	},
	nonoptional(params) {
		return nonoptional(this, params);
	},
	array() {
		return array(this);
	},
	or(arg) {
		return union([this, arg]);
	},
	and(arg) {
		return intersection(this, arg);
	},
	transform(tx) {
		return pipe(this, transform(tx));
	},
	default(d) {
		return _default(this, d);
	},
	prefault(d) {
		return prefault(this, d);
	},
	catch(params) {
		return _catch(this, params);
	},
	pipe(target) {
		return pipe(this, target);
	},
	readonly() {
		return readonly(this);
	},
	describe(description) {
		const cl = this.clone();
		globalRegistry.add(cl, { description });
		return cl;
	},
	meta(...args) {
		if (args.length === 0) return globalRegistry.get(this);
		const cl = this.clone();
		globalRegistry.add(cl, args[0]);
		return cl;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(fn, ...args) {
		return args.length === 0 ? fn(this) : fn(this, ...args);
	},
	get "~standard"() {
		return hide(this, "~standard", {
			...standardProps(this),
			jsonSchema: {
				input: createStandardJSONSchemaMethod(this, "input"),
				output: createStandardJSONSchemaMethod(this, "output")
			}
		});
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	},
	parse: function _parse(data, params) {
		return parse(this, data, params, { callee: _parse });
	},
	parseAsync: async function _parseAsync(data, params) {
		return await parseAsync(this, data, params, { callee: _parseAsync });
	},
	safeParse(data, params) {
		return safeParse(this, data, params);
	},
	async safeParseAsync(data, params) {
		return safeParseAsync(this, data, params);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(value) {
		own(this, "spa", value);
	},
	encode: function _encode(data, params) {
		return encode(this, data, params, { callee: _encode });
	},
	decode: function _decode(data, params) {
		return decode(this, data, params, { callee: _decode });
	},
	encodeAsync: async function _encodeAsync(data, params) {
		return await encodeAsync(this, data, params, { callee: _encodeAsync });
	},
	decodeAsync: async function _decodeAsync(data, params) {
		return await decodeAsync(this, data, params, { callee: _decodeAsync });
	},
	safeEncode(data, params) {
		return safeEncode(this, data, params);
	},
	safeDecode(data, params) {
		return safeDecode(this, data, params);
	},
	async safeEncodeAsync(data, params) {
		return safeEncodeAsync(this, data, params);
	},
	async safeDecodeAsync(data, params) {
		return safeDecodeAsync(this, data, params);
	},
	toJSONSchema(params) {
		return createToJSONSchemaMethod(this, {})(params);
	},
	get description() {
		return globalRegistry.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
});
/** @internal */
var _ZodString = /*@__PURE__*/ $constructor("_ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
	const bag = inst._zod.bag;
	inst.format = bag.format ?? null;
	inst.minLength = bag.minimum ?? null;
	inst.maxLength = bag.maximum ?? null;
}, {
	regex(...args) {
		return this.check(/* @__PURE__ */ _regex(...args));
	},
	includes(...args) {
		return this.check(/* @__PURE__ */ _includes(...args));
	},
	startsWith(...args) {
		return this.check(/* @__PURE__ */ _startsWith(...args));
	},
	endsWith(...args) {
		return this.check(/* @__PURE__ */ _endsWith(...args));
	},
	min(...args) {
		return this.check(/* @__PURE__ */ _minLength(...args));
	},
	max(...args) {
		return this.check(/* @__PURE__ */ _maxLength(...args));
	},
	length(...args) {
		return this.check(/* @__PURE__ */ _length(...args));
	},
	nonempty(...args) {
		return this.check(/* @__PURE__ */ _minLength(1, ...args));
	},
	lowercase(params) {
		return this.check(/* @__PURE__ */ _lowercase(params));
	},
	uppercase(params) {
		return this.check(/* @__PURE__ */ _uppercase(params));
	},
	trim() {
		return this.check(/* @__PURE__ */ _trim());
	},
	normalize(...args) {
		return this.check(/* @__PURE__ */ _normalize(...args));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ _toLowerCase());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ _toUpperCase());
	},
	slugify() {
		return this.check(/* @__PURE__ */ _slugify());
	}
});
var ZodString = /*@__PURE__*/ $constructor("ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	_ZodString.init(inst, def);
}, {
	email(params) {
		return this.check(/* @__PURE__ */ _email(ZodEmail, params));
	},
	url(params) {
		return this.check(/* @__PURE__ */ _url(ZodURL, params));
	},
	jwt(params) {
		return this.check(/* @__PURE__ */ _jwt(ZodJWT, params));
	},
	emoji(params) {
		return this.check(/* @__PURE__ */ _emoji(ZodEmoji, params));
	},
	guid(params) {
		return this.check(/* @__PURE__ */ _guid(ZodGUID, params));
	},
	uuid(params) {
		return this.check(/* @__PURE__ */ _uuid(ZodUUID, params));
	},
	uuidv4(params) {
		return this.check(/* @__PURE__ */ _uuidv4(ZodUUID, params));
	},
	uuidv6(params) {
		return this.check(/* @__PURE__ */ _uuidv6(ZodUUID, params));
	},
	uuidv7(params) {
		return this.check(/* @__PURE__ */ _uuidv7(ZodUUID, params));
	},
	nanoid(params) {
		return this.check(/* @__PURE__ */ _nanoid(ZodNanoID, params));
	},
	cuid(params) {
		return this.check(/* @__PURE__ */ _cuid(ZodCUID, params));
	},
	cuid2(params) {
		return this.check(/* @__PURE__ */ _cuid2(ZodCUID2, params));
	},
	ulid(params) {
		return this.check(/* @__PURE__ */ _ulid(ZodULID, params));
	},
	base64(params) {
		return this.check(/* @__PURE__ */ _base64(ZodBase64, params));
	},
	base64url(params) {
		return this.check(/* @__PURE__ */ _base64url(ZodBase64URL, params));
	},
	xid(params) {
		return this.check(/* @__PURE__ */ _xid(ZodXID, params));
	},
	ksuid(params) {
		return this.check(/* @__PURE__ */ _ksuid(ZodKSUID, params));
	},
	ipv4(params) {
		return this.check(/* @__PURE__ */ _ipv4(ZodIPv4, params));
	},
	ipv6(params) {
		return this.check(/* @__PURE__ */ _ipv6(ZodIPv6, params));
	},
	cidrv4(params) {
		return this.check(/* @__PURE__ */ _cidrv4(ZodCIDRv4, params));
	},
	cidrv6(params) {
		return this.check(/* @__PURE__ */ _cidrv6(ZodCIDRv6, params));
	},
	e164(params) {
		return this.check(/* @__PURE__ */ _e164(ZodE164, params));
	},
	datetime(params) {
		return this.check(/* @__PURE__ */ _isoDateTime(ZodISODateTime, params));
	},
	date(params) {
		return this.check(/* @__PURE__ */ _isoDate(ZodISODate, params));
	},
	time(params) {
		return this.check(/* @__PURE__ */ _isoTime(ZodISOTime, params));
	},
	duration(params) {
		return this.check(/* @__PURE__ */ _isoDuration(ZodISODuration, params));
	}
});
function string(params) {
	return /* @__PURE__ */ _string(ZodString, params);
}
var ZodStringFormat = /*@__PURE__*/ $constructor("ZodStringFormat", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	_ZodString.init(inst, def);
});
var ZodISODateTime = /*@__PURE__*/ $constructor("ZodISODateTime", (inst, def) => {
	$ZodISODateTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodISODate = /*@__PURE__*/ $constructor("ZodISODate", (inst, def) => {
	$ZodISODate.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodISOTime = /*@__PURE__*/ $constructor("ZodISOTime", (inst, def) => {
	$ZodISOTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodISODuration = /*@__PURE__*/ $constructor("ZodISODuration", (inst, def) => {
	$ZodISODuration.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodEmail = /*@__PURE__*/ $constructor("ZodEmail", (inst, def) => {
	$ZodEmail.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodGUID = /*@__PURE__*/ $constructor("ZodGUID", (inst, def) => {
	$ZodGUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodUUID = /*@__PURE__*/ $constructor("ZodUUID", (inst, def) => {
	$ZodUUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodURL = /*@__PURE__*/ $constructor("ZodURL", (inst, def) => {
	$ZodURL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodEmoji = /*@__PURE__*/ $constructor("ZodEmoji", (inst, def) => {
	$ZodEmoji.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodNanoID = /*@__PURE__*/ $constructor("ZodNanoID", (inst, def) => {
	$ZodNanoID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var ZodCUID = /*@__PURE__*/ $constructor("ZodCUID", (inst, def) => {
	$ZodCUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /*@__PURE__*/ $constructor("ZodCUID2", (inst, def) => {
	$ZodCUID2.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodULID = /*@__PURE__*/ $constructor("ZodULID", (inst, def) => {
	$ZodULID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodXID = /*@__PURE__*/ $constructor("ZodXID", (inst, def) => {
	$ZodXID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodKSUID = /*@__PURE__*/ $constructor("ZodKSUID", (inst, def) => {
	$ZodKSUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /*@__PURE__*/ $constructor("ZodIPv4", (inst, def) => {
	$ZodIPv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /*@__PURE__*/ $constructor("ZodIPv6", (inst, def) => {
	$ZodIPv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /*@__PURE__*/ $constructor("ZodCIDRv4", (inst, def) => {
	$ZodCIDRv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /*@__PURE__*/ $constructor("ZodCIDRv6", (inst, def) => {
	$ZodCIDRv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodBase64 = /*@__PURE__*/ $constructor("ZodBase64", (inst, def) => {
	$ZodBase64.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /*@__PURE__*/ $constructor("ZodBase64URL", (inst, def) => {
	$ZodBase64URL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodE164 = /*@__PURE__*/ $constructor("ZodE164", (inst, def) => {
	$ZodE164.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodJWT = /*@__PURE__*/ $constructor("ZodJWT", (inst, def) => {
	$ZodJWT.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodNumber = /*@__PURE__*/ $constructor("ZodNumber", (inst, def) => {
	$ZodNumber.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
	const bag = inst._zod.bag;
	inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
	inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
	inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? .5);
	inst.isFinite = true;
	inst.format = bag.format ?? null;
}, {
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt(value, params));
	},
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	int(params) {
		return this.check(int(params));
	},
	safe(params) {
		return this.check(int(params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt(0, params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte(0, params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt(0, params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte(0, params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	step(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	finite() {
		return this;
	}
});
function number(params) {
	return /* @__PURE__ */ _number(ZodNumber, params);
}
var ZodNumberFormat = /*@__PURE__*/ $constructor("ZodNumberFormat", (inst, def) => {
	$ZodNumberFormat.init(inst, def);
	ZodNumber.init(inst, def);
});
function int(params) {
	return /* @__PURE__ */ _int(ZodNumberFormat, params);
}
var ZodBoolean = /*@__PURE__*/ $constructor("ZodBoolean", (inst, def) => {
	$ZodBoolean.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean(params) {
	return /* @__PURE__ */ _boolean(ZodBoolean, params);
}
var ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
	$ZodUnknown.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => void 0;
});
function unknown() {
	return /* @__PURE__ */ _unknown(ZodUnknown);
}
var ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
	$ZodNever.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
	return /* @__PURE__ */ _never(ZodNever, params);
}
var ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodArray.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
	inst.element = def.element;
}, {
	min(n, params) {
		return this.check(/* @__PURE__ */ _minLength(n, params));
	},
	nonempty(params) {
		return this.check(/* @__PURE__ */ _minLength(1, params));
	},
	max(n, params) {
		return this.check(/* @__PURE__ */ _maxLength(n, params));
	},
	length(n, params) {
		return this.check(/* @__PURE__ */ _length(n, params));
	},
	unwrap() {
		return this.element;
	}
});
function array(element, params) {
	return /* @__PURE__ */ _array(ZodArray, element, params);
}
var ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodObjectJIT.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
	installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
	keyof() {
		return _enum(Object.keys(this._zod.def.shape));
	},
	catchall(catchall) {
		return this.clone({
			...this._zod.def,
			catchall
		});
	},
	passthrough() {
		return this.clone({
			...this._zod.def,
			catchall: unknown()
		});
	},
	loose() {
		return this.clone({
			...this._zod.def,
			catchall: unknown()
		});
	},
	strict() {
		return this.clone({
			...this._zod.def,
			catchall: never()
		});
	},
	strip() {
		return this.clone({
			...this._zod.def,
			catchall: void 0
		});
	},
	extend(incoming) {
		return extend(this, incoming);
	},
	safeExtend(incoming) {
		return safeExtend(this, incoming);
	},
	merge(other) {
		return merge(this, other);
	},
	pick(mask) {
		return pick(this, mask);
	},
	omit(mask) {
		return omit(this, mask);
	},
	partial(...args) {
		return partial(ZodOptional, this, args[0]);
	},
	exactPartial(...args) {
		return partial(ZodExactOptional, this, args[0], "exactPartial");
	},
	required(...args) {
		return required(ZodNonOptional, this, args[0]);
	}
});
function object(shape, params) {
	return new ZodObject({
		type: "object",
		shape: shape ?? {},
		...normalizeParams(params)
	});
}
var ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
	$ZodUnion.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
	inst.options = def.options;
});
function union(options, params) {
	return new ZodUnion({
		type: "union",
		options,
		...normalizeParams(params)
	});
}
var ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
	$ZodIntersection.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
	return new ZodIntersection({
		type: "intersection",
		left,
		right
	});
}
var ZodRecord = /*@__PURE__*/ $constructor("ZodRecord", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodRecord.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
	inst.keyType = def.keyType;
	inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
	if (!valueType || !valueType._zod) return new ZodRecord({
		type: "record",
		keyType: string(),
		valueType: keyType,
		...normalizeParams(valueType)
	});
	return new ZodRecord({
		type: "record",
		keyType,
		valueType,
		...normalizeParams(params)
	});
}
var ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
	$ZodEnum.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
	inst.enum = def.entries;
	inst.options = Object.values(def.entries);
	const keys = new Set(Object.keys(def.entries));
	inst.extract = (values, params) => {
		const newEntries = {};
		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
	inst.exclude = (values, params) => {
		const newEntries = { ...def.entries };
		for (const value of values) if (keys.has(value)) delete newEntries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
});
function _enum(values, params) {
	return new ZodEnum({
		type: "enum",
		entries: Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values,
		...normalizeParams(params)
	});
}
var ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTransform.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
	inst._zod.parse = (payload, _ctx) => {
		if (_ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		payload.addIssue = (issue$2) => {
			if (typeof issue$2 === "string") payload.issues.push(issue(issue$2, payload.value, def));
			else {
				const _issue = issue$2;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = inst);
				payload.issues.push(issue(_issue));
			}
		};
		const output = def.transform(payload.value, payload);
		if (output instanceof Promise) return output.then((output) => {
			payload.value = output;
			return payload;
		});
		payload.value = output;
		return payload;
	};
});
function transform(fn) {
	return new ZodTransform({
		type: "transform",
		transform: fn
	});
}
var ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
	return new ZodOptional({
		type: "optional",
		innerType
	});
}
var ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
	$ZodExactOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
	return new ZodExactOptional({
		type: "optional",
		innerType
	});
}
var ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
	$ZodNullable.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
	return new ZodNullable({
		type: "nullable",
		innerType
	});
}
var ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
	$ZodDefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
	return new ZodDefault({
		type: "default",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
var ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
	$ZodPrefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
	return new ZodPrefault({
		type: "prefault",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
var ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
	$ZodNonOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
	return new ZodNonOptional({
		type: "nonoptional",
		innerType,
		...normalizeParams(params)
	});
}
var ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
	$ZodCatch.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
	return new ZodCatch({
		type: "catch",
		innerType,
		catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
	});
}
var ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
	$ZodPipe.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
	inst.in = def.in;
	inst.out = def.out;
});
function pipe(in_, out) {
	return new ZodPipe({
		type: "pipe",
		in: in_,
		out
	});
}
var ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
	$ZodReadonly.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
	return new ZodReadonly({
		type: "readonly",
		innerType
	});
}
var ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
	$ZodCustom.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
	return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
	return /* @__PURE__ */ _superRefine(fn, params);
}
//#endregion
//#region src/wire.ts
var IssueKindSchema$1 = _enum([
	`crash`,
	`report`,
	`detection`
]);
var IssueBreadcrumbSchema$1 = object({
	at: number(),
	kind: string().max(40),
	message: string().max(300)
});
var IssueReporterSchema$1 = object({
	email: string().max(320).optional(),
	name: string().max(200).optional()
});
var CONTEXT_KEYS_MAX$1 = 20;
var IssueContextSchema$1 = record(string().max(60), string().max(300)).refine((context) => Object.keys(context).length <= CONTEXT_KEYS_MAX$1, { message: `at most ${CONTEXT_KEYS_MAX$1} context entries` });
var IssueReportSchema$1 = object({
	kind: IssueKindSchema$1,
	message: string().min(1).max(1e3),
	stack: string().max(2e4).optional(),
	url: string().max(2e3).optional(),
	release: string().max(200).optional(),
	userAgent: string().max(400).optional(),
	description: string().max(5e3).optional(),
	reporter: IssueReporterSchema$1.optional(),
	breadcrumbs: array(IssueBreadcrumbSchema$1).max(40).optional(),
	context: IssueContextSchema$1.optional(),
	fingerprint: string().max(200).optional()
});
var IssueIngestSchema$1 = object({
	report: IssueReportSchema$1,
	clientId: string().min(1).max(200)
});
var IssueStatusSchema = _enum([
	`open`,
	`investigating`,
	`resolved`,
	`ignored`
]);
var IssueRunSchema = object({
	conversationId: string(),
	at: number(),
	atCount: number()
});
var IssueSenderSchema$1 = object({
	sandboxId: string().max(40),
	sandboxName: string().max(120),
	project: string().max(200),
	conversationId: string().max(120).optional(),
	person: string().max(254).optional(),
	crossesOrg: object({
		from: object({
			id: string().max(64),
			name: string().max(120)
		}).optional(),
		to: object({
			id: string().max(64),
			name: string().max(120)
		}).optional()
	}).optional()
});
var ISSUE_ID = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,59}$/;
var IssueSchema = object({
	kind: IssueKindSchema$1,
	title: string().min(1).max(300),
	culprit: string().max(300).optional(),
	automationId: string().regex(ISSUE_ID),
	origin: string().max(400).optional(),
	firstSeen: number(),
	lastSeen: number(),
	count: number(),
	status: IssueStatusSchema.default(`open`),
	statusAt: number().optional(),
	release: string().max(200).optional(),
	sample: IssueReportSchema$1,
	firedAt: number().optional(),
	runs: array(IssueRunSchema).max(20).optional(),
	sender: IssueSenderSchema$1.optional()
});
var IssueStatusInputSchema = object({ status: _enum([
	`open`,
	`resolved`,
	`ignored`
]) });
var InvestigateRequestSchema = object({
	pick: AgentRunPickSchema,
	mode: _enum([`continue`, `start-over`]).optional(),
	sendAt: number().int().positive().optional(),
	sendAtReopen: boolean().optional()
});
var INVESTIGATE_JOB = `issues-investigate`;
var investigationTitle = (issue) => `Investigate: ${issue.title}`.slice(0, 80);
var IssuesConfigSchema$1 = object({
	dailyReportMax: number().int().positive().optional(),
	escalateAfter: number().int().positive().optional(),
	antiBot: _enum([`pow`]).optional(),
	title: string().optional(),
	prompt: string().optional(),
	thanks: string().optional(),
	askEmail: boolean().optional(),
	accent: string().optional(),
	captureCrashes: boolean().optional()
}).loose();
var AccountReportFiledSchema$1 = object({
	report: IssueReportSchema$1.extend({ kind: _enum([`crash`, `detection`]) }),
	times: number().int().min(1).max(1e4),
	sender: IssueSenderSchema$1
});
//#endregion
//#region src/server/fingerprint.ts
var DIGEST_CHARS = 16;
var digest = (parts) => createHash("sha256").update(parts.join("\0")).digest("hex").slice(0, DIGEST_CHARS);
var FRAMES = 5;
var MESSAGE_MAX = 200;
var messageClass = (message) => message.slice(0, 800).replaceAll(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, "<id>").replaceAll(/"[^"]*"/g, "\"<v>\"").replaceAll(/'[^']*'/g, "'<v>'").replaceAll(/https?:\/\/[^\s"')]+/gi, (url) => `<url:${pathOf(url)}>`).replaceAll(/\b[0-9a-f]{8,}\b/gi, "<hex>").replaceAll(/\d+/g, "#").replaceAll(/\s+/g, " ").trim().slice(0, MESSAGE_MAX);
var pathOf = (candidate) => {
	const withoutQuery = candidate.split(/[?#]/)[0] ?? candidate;
	const scheme = /^[a-z][a-z0-9+.-]*:\/\/[^/]+(?<path>\/.*)?$/i.exec(withoutQuery);
	return scheme === null ? withoutQuery : scheme.groups?.["path"] ?? "/";
};
var hashToken = (token) => {
	if (token.length < 6) return false;
	if (/^[0-9a-f]{6,}$/i.test(token)) return true;
	return token.length >= 8 && /\d/.test(token) && /[a-z]/i.test(token) && !/^[a-z]+\d+$/i.test(token);
};
var deHash = (file) => {
	const slash = file.lastIndexOf("/");
	const dir = slash === -1 ? "" : file.slice(0, slash + 1);
	const base = file.slice(slash + 1);
	const dot = base.lastIndexOf(".");
	const stem = dot <= 0 ? base : base.slice(0, dot);
	const extension = dot <= 0 ? "" : base.slice(dot);
	const kept = stem.split(/([.-])/).filter((token) => !hashToken(token)).join("").replaceAll(/[.-]{2,}/g, ".").replace(/^[.-]+/, "").replace(/[.-]+$/, "");
	return `${dir}${kept === "" ? base : `${kept}${extension}`}`;
};
var V8_FRAME = /^at\s+(?:(?<fn>.+?)\s+\()?(?<loc>[^()]+?)\)?$/;
var AT_FRAME = /^(?<fn>.*?)@(?<loc>.+)$/;
var framePartsOf = (text) => {
	const match = V8_FRAME.exec(text) ?? AT_FRAME.exec(text);
	return match === null ? void 0 : {
		fn: (match.groups?.["fn"] ?? "").trim(),
		loc: (match.groups?.["loc"] ?? "").trim()
	};
};
var frameOf = (line) => {
	const parts = framePartsOf(line.trim());
	if (parts === void 0) return;
	const file = deHash(pathOf(parts.loc.replace(/:\d+(?::\d+)?$/, "")));
	return parts.fn === "" && file === "" ? void 0 : `${parts.fn}@${file}`;
};
var framesOf = (stack) => {
	const frames = [];
	for (const line of stack.split("\n")) {
		const frame = frameOf(line);
		if (frame !== void 0) frames.push(frame);
		if (frames.length === FRAMES) break;
	}
	return frames;
};
var VENDOR = /\/(?:node_modules|vendor|chunk-vendors|~partytown)\//;
var culpritOf = (stack) => {
	if (stack === void 0) return;
	const frames = framesOf(stack);
	return frames.find((frame) => !VENDOR.test(frame)) ?? frames[0];
};
var fingerprintOf = (automationId, report, unique) => {
	if (report.fingerprint !== void 0) return digest([
		automationId,
		"custom",
		report.fingerprint
	]);
	if (report.kind === "report") return digest([
		automationId,
		"report",
		unique
	]);
	const frames = report.stack === void 0 ? [] : framesOf(report.stack);
	const where = frames.length > 0 ? frames : [pathOf(report.url ?? "")];
	return digest([
		automationId,
		report.kind,
		messageClass(report.message),
		...where
	]);
};
var TITLE_MAX$1 = 300;
var titleOf = (report) => {
	const line = (report.kind === "report" ? report.description ?? report.message : report.message).replaceAll(/\s+/g, " ").trim();
	return (line === "" ? report.message : line).slice(0, TITLE_MAX$1);
};
//#endregion
//#region src/server/intakes.ts
var ISSUES_PROVIDER = `issues`;
var AutomationsSchema = object({ automations: array(object({
	id: string(),
	enabled: boolean(),
	prompt: string().optional(),
	trigger: object({
		kind: string(),
		provider: string().optional(),
		allowedOrigins: array(string()).optional(),
		channelId: string().optional(),
		eventType: string().optional()
	}).loose(),
	issues: IssuesConfigSchema$1.optional()
}).loose()) });
var FRESH_MS = 5e3;
/** The intakes as the daemon lists them, re-read once they are a few seconds old. */
var daemonIntakes = (daemon, now = Date.now) => {
	let cached;
	const read = async () => AutomationsSchema.parse(await daemon.json(`/automations`)).automations.flatMap((automation) => automation.trigger.kind === `listener` && automation.trigger.provider === ISSUES_PROVIDER ? [{
		id: automation.id,
		enabled: automation.enabled,
		prompt: automation.prompt ?? ``,
		allowedOrigins: automation.trigger.allowedOrigins ?? [],
		eventType: automation.trigger.eventType,
		channelId: automation.trigger.channelId,
		config: automation.issues ?? {}
	}] : []);
	const all = () => {
		if (cached === void 0 || now() - cached.at > FRESH_MS) {
			const intakes = read();
			cached = {
				at: now(),
				intakes
			};
			intakes.catch(() => {
				if (cached?.intakes === intakes) cached = void 0;
			});
		}
		return cached.intakes;
	};
	return {
		all,
		get: async (id) => (await all()).find((intake) => intake.id === id)
	};
};
var wakeWanted = (intake, kind, origin) => intake.enabled && (intake.eventType === void 0 || intake.eventType === kind) && (intake.channelId === void 0 || intake.channelId === origin);
//#endregion
//#region src/server/intake.ts
var DEFAULT_TITLE = `Report a problem`;
var DEFAULT_PROMPT = `What went wrong?`;
var DEFAULT_THANKS = `Thanks, we have it. We will look into it.`;
var DEFAULT_ACCENT = `#e47100`;
var publicConfigOf = (intake) => ({
	automationId: intake.id,
	title: intake.config.title ?? DEFAULT_TITLE,
	prompt: intake.config.prompt ?? DEFAULT_PROMPT,
	thanks: intake.config.thanks ?? DEFAULT_THANKS,
	askEmail: intake.config.askEmail ?? false,
	accent: intake.config.accent ?? DEFAULT_ACCENT,
	captureCrashes: intake.config.captureCrashes ?? true,
	antiBot: intake.config.antiBot ?? `off`
});
/** Records one arrival, and wakes the intake's agent when it is new or has grown past its step. Answers the issue's id. */
var fileArrival = async (deps, arrival) => {
	const id = fingerprintOf(arrival.scope, arrival.report, randomUUID());
	const outcome = await deps.store.record({
		id,
		automationId: arrival.automationId,
		report: arrival.report,
		origin: arrival.origin,
		sender: arrival.sender,
		times: arrival.times,
		now: deps.now(),
		escalateAfter: arrival.intake?.config.escalateAfter ?? 10
	});
	const { intake } = arrival;
	if (intake !== void 0 && wakeWanted(intake, arrival.report.kind, arrival.origin) && (outcome.fresh || outcome.escalated)) deps.wake(intake, outcome.issue, outcome.fresh ? `new` : `recurring`, arrival.origin, arrival.network).catch((error) => {
		deps.log(`waking an agent on issue ${id} (intake ${intake.id}) failed: ${error instanceof Error ? error.message : String(error)}`);
	});
	return id;
};
var dailyLimits = (now) => {
	const days = /* @__PURE__ */ new Map();
	return (intakeId, max) => {
		const day = new Date(now()).toISOString().slice(0, 10);
		const current = days.get(intakeId);
		const counted = current?.day === day ? current : {
			day,
			count: 0
		};
		counted.count += 1;
		days.set(intakeId, counted);
		return counted.count > max;
	};
};
var json$1 = (body, status = 200) => Response.json(body, { status });
var sdkServer = (extensionDir) => {
	let cached;
	return async (request) => {
		try {
			if (cached === void 0) {
				const body = await readFile(join(extensionDir, `dist`, `sdk.js`), `utf8`);
				cached = {
					body,
					etag: `"${createHash(`sha256`).update(body).digest(`hex`).slice(0, 32)}"`
				};
			}
		} catch {
			return new Response(`console.error("[intentic] the bug reporter bundle is missing from the issues extension");`, {
				status: 500,
				headers: { "content-type": `application/javascript; charset=utf-8` }
			});
		}
		const headers = {
			"cache-control": `no-cache`,
			etag: cached.etag
		};
		if (request.headers.get(`if-none-match`) === cached.etag) return new Response(null, {
			status: 304,
			headers
		});
		return new Response(cached.body, { headers: {
			...headers,
			"content-type": `application/javascript; charset=utf-8`
		} });
	};
};
var ingestOf = async (request) => {
	const raw = await request.json().catch(() => void 0);
	const parsed = IssueIngestSchema$1.safeParse(raw);
	return parsed.success ? parsed.data : json$1({ error: `invalid report body` }, 400);
};
/** The public routes' handler: what the daemon's door let through, by the declared route it landed on. */
var intakeRoutes = (deps) => {
	const sdk = sdkServer(deps.extensionDir);
	const overDaily = dailyLimits(deps.now);
	const config = async (intake, verified) => {
		const { origin } = verified;
		const allowed = origin === void 0 || intake.allowedOrigins.includes(origin);
		if (origin !== void 0) deps.installs.record(intake.id, origin, allowed, deps.now());
		return allowed ? json$1(publicConfigOf(intake)) : json$1({ error: `origin not allowed` }, 403);
	};
	const report = async (intake, request, verified, proven) => {
		const body = await ingestOf(request);
		if (body instanceof Response) return body;
		if (body.report.kind === `report` && intake.config.antiBot === `pow` && !proven) return json$1({ error: `bot check failed` }, 403);
		if (proven && verified.proofOfWork?.caller !== body.clientId) return json$1({ error: `bot check failed` }, 403);
		if (overDaily(intake.id, intake.config.dailyReportMax ?? 2e3)) return json$1({ error: `this intake has reached today's limit` }, 429);
		return json$1({
			ok: true,
			id: await fileArrival(deps, {
				intake,
				automationId: intake.id,
				scope: intake.id,
				report: body.report,
				origin: verified.origin,
				network: verified.network
			})
		});
	};
	return async (request, verified) => {
		if (verified.route === `sdk.js`) return sdk(request);
		const intake = verified.automationId === void 0 ? void 0 : await deps.intakes.get(verified.automationId);
		if (intake === void 0) return json$1({ error: `no bug intake with that id` }, 404);
		switch (verified.route) {
			case `*/config`: return config(intake, verified);
			case `*/report`: return report(intake, request, verified, false);
			case `*/written`: return report(intake, request, verified, true);
			default: return;
		}
	};
};
//#endregion
//#region src/server/account.ts
var ACCOUNT_REPORT_HANDLER = `account-report`;
var ACCOUNT_REPORTS_ID = `account`;
var accountReports = (deps) => {
	const overDaily = dailyLimits(deps.now);
	return async (fire) => {
		const filed = AccountReportFiledSchema$1.parse(JSON.parse(fire.payload ?? `null`));
		const intake = (await deps.intakes.all()).find((each) => each.enabled);
		const automationId = intake?.id ?? ACCOUNT_REPORTS_ID;
		if (overDaily(automationId, intake?.config.dailyReportMax ?? 2e3)) throw new Error(`this sandbox has reached today's limit for reports`);
		await fileArrival(deps, {
			intake,
			automationId,
			scope: `${automationId}\u0000${filed.sender.project}`,
			report: filed.report,
			sender: filed.sender,
			times: filed.times
		});
	};
};
//#endregion
//#region src/server/installs.ts
var FILE = `installs.json`;
var OLD_FILE = `.intentic/records/issue-installs.json`;
var ProbeSchema = object({
	allowed: boolean(),
	lastSeenAt: number(),
	loads: number()
});
var InstallsSchema = record(string(), record(string(), ProbeSchema));
var FLUSH_MS = 3e4;
var MAX_ORIGINS_PER_INTAKE = 20;
var newestFirst = (origins) => Object.entries(origins).toSorted(([, a], [, b]) => b.lastSeenAt - a.lastSeenAt);
var merged = (into, heard) => {
	const next = { ...into };
	for (const [intakeId, origins] of Object.entries(heard)) {
		const all = { ...next[intakeId] };
		for (const [origin, probe] of Object.entries(origins)) all[origin] = {
			...probe,
			loads: probe.loads + (all[origin]?.loads ?? 0)
		};
		next[intakeId] = Object.fromEntries(newestFirst(all).slice(0, MAX_ORIGINS_PER_INTAKE));
	}
	return next;
};
var installsStore = (api, log) => {
	const document = api.document(FILE, {
		parse: (raw) => InstallsSchema.safeParse(raw).data,
		fallback: () => ({})
	});
	let heard = {};
	let timer;
	const adopt = async () => {
		const old = join(api.workspaceRoot, OLD_FILE);
		const text = await readFile(old, `utf8`).catch(() => void 0);
		if (text === void 0) return;
		let kept = {};
		try {
			kept = InstallsSchema.parse(JSON.parse(text));
		} catch {}
		await document.update((all) => merged(kept, all));
		await rm(old, { force: true });
	};
	const ready = adopt().catch((error) => log(`the install probes kept before could not be carried over: ${String(error)}`));
	const flush = async () => {
		clearTimeout(timer);
		timer = void 0;
		await ready;
		const batch = heard;
		heard = {};
		if (Object.keys(batch).length > 0) await document.update((all) => merged(all, batch));
	};
	return {
		record: (intakeId, origin, allowed, now) => {
			heard = merged(heard, { [intakeId]: { [origin]: {
				allowed,
				lastSeenAt: now,
				loads: 1
			} } });
			timer ??= setTimeout(() => {
				flush().catch((error) => log(`writing the install probes failed: ${String(error)}`));
			}, FLUSH_MS);
			timer.unref();
		},
		list: async (intakeId) => {
			await ready;
			return newestFirst(merged(await document.read(), heard)[intakeId] ?? {}).map(([origin, probe]) => ({
				origin,
				...probe
			}));
		},
		flush
	};
};
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/policy/failure-codes.js
var FAILURE_CODES = {
	"session-not-found": {
		kind: "cutShort",
		course: "bare"
	},
	rate_limit: {
		kind: "limit",
		course: "limit"
	},
	"codex-advisory": {
		kind: "advisory",
		course: "note"
	},
	"codex-reauth": {
		kind: "signedOut",
		course: "bare"
	},
	"acp-auth-required": {
		kind: "signedOut",
		course: "bare"
	},
	"claude-reauth": {
		kind: "signedOut",
		course: "door"
	},
	"claude-token-refused": {
		kind: "signedOut",
		course: "remint"
	},
	"claude-not-entitled": {
		kind: "access",
		course: "door",
		anotherModelClears: true
	},
	"account-not-entitled": {
		kind: "access",
		course: "bare"
	},
	"account-not-allowed": {
		kind: "access",
		course: "door",
		anotherModelClears: true
	},
	"account-not-verified": {
		kind: "access",
		course: "bare",
		anotherModelClears: true
	},
	"provider-outage": {
		kind: "outage",
		course: "outage"
	},
	"trial-unavailable": {
		kind: "outage",
		course: "door",
		anotherModelClears: true
	},
	"trial-model-unavailable": {
		kind: "model",
		course: "door",
		anotherModelClears: true
	},
	"trial-exhausted": {
		kind: "limit",
		course: "door",
		anotherModelClears: true
	},
	"unknown-command": {
		kind: "command",
		course: "door"
	},
	"grok-model-invalid": {
		kind: "model",
		course: "bare"
	},
	"codex-model-invalid": {
		kind: "model",
		course: "bare"
	},
	"model-unavailable": {
		kind: "model",
		course: "door",
		anotherModelClears: true
	},
	"key-refused": {
		kind: "key",
		course: "door",
		anotherModelClears: true
	},
	"context-window-too-small": {
		kind: "contextFull",
		course: "door",
		anotherModelClears: true
	},
	"model-helper-only": {
		kind: "model",
		course: "door",
		anotherModelClears: true
	},
	"endpoint-gone": {
		kind: "model",
		course: "door",
		anotherModelClears: true
	},
	"effort-invalid": {
		kind: "settings",
		course: "door",
		anotherModelClears: true
	},
	"request-refused": {
		kind: "settings",
		course: "bare"
	},
	"privacy-unshielded": {
		kind: "privacy",
		course: "door"
	},
	"tools-unenforced": {
		kind: "held",
		course: "door"
	},
	"agent-domain-refused": {
		kind: "held",
		course: "door"
	},
	standby: {
		kind: "held",
		course: "door"
	},
	"privacy-instructions": {
		kind: "privacy",
		course: "door"
	},
	"context-overflow": {
		kind: "contextFull",
		course: "overflow"
	},
	"subscription-required": {
		kind: "access",
		course: "bare"
	},
	"agent-busy": {
		kind: "held",
		course: "bare"
	},
	"sandbox-memory-low": {
		kind: "held",
		course: "door"
	},
	"workspace-setup": {
		kind: "held",
		course: "door"
	},
	"workspace-broken": {
		kind: "held",
		course: "door",
		repeats: true
	},
	"sandbox-disk-low": {
		kind: "held",
		course: "door"
	},
	"turn-cap": {
		kind: "cutShort",
		course: "carry"
	},
	"harness-incomplete": {
		kind: "cutShort",
		course: "carry"
	},
	"engine-version-floor": {
		kind: "update",
		course: "door"
	},
	"safeguard-flagged": {
		kind: "flagged",
		course: "flagged"
	}
};
new Map(Object.entries(FAILURE_CODES));
var codesWhere = (test) => new Set(Object.entries(FAILURE_CODES).flatMap(([code, traits]) => test(traits) ? [code] : []));
var TURNED_AWAY = codesWhere((traits) => traits.course === "door");
codesWhere((traits) => traits.anotherModelClears === true);
var turnedAwayCode = (code) => code !== void 0 && TURNED_AWAY.has(code);
codesWhere((traits) => traits.repeats === true);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/project-delivery.js
var DeliveredFileSchema = strictObject({
	path: string$2().min(1).describe("Folder-relative, `/`-separated, never `.`, `..`, a drive or a backslash."),
	kind: _enum$1([
		"added",
		"modified",
		"deleted"
	]),
	base: string$2().nullable(),
	next: string$2().nullable(),
	executable: boolean$2().optional()
});
strictObject({
	remoteDir: string$2().min(1),
	files: array$1(DeliveredFileSchema),
	landing: strictObject({
		agentId: string$2().min(1),
		title: string$2().optional()
	})
});
var DeliveryConflictReasonSchema = _enum$1([
	"edited",
	"link",
	"outside",
	"missing-git"
]);
object$1({
	point: string$2().optional(),
	folder: string$2(),
	applied: array$1(string$2()),
	merged: array$1(object$1({
		path: string$2(),
		content: string$2()
	})),
	already: array$1(string$2()),
	conflicts: array$1(object$1({
		path: string$2(),
		reason: DeliveryConflictReasonSchema
	}))
});
var LandingDeliverySchema = object$1({
	state: _enum$1([
		"delivered",
		"partial",
		"waiting",
		"failed",
		"too-large"
	]),
	at: number$3().describe("When this state was reached, in milliseconds."),
	project: string$2(),
	folder: string$2().optional().describe("The folder on the owner's computer, as its machine reported it."),
	applied: number$3().int().nonnegative().describe("Files written, merged ones included."),
	conflicts: array$1(object$1({
		path: string$2(),
		reason: DeliveryConflictReasonSchema
	})),
	point: string$2().optional().describe("The machine's restore point taken before writing."),
	reason: string$2().optional().describe("Why it failed or waits, in a sentence.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/agent-next.js
var AgentNextSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("rerun"),
		at: number$3().describe("When the held turn goes again, in milliseconds: its allowance's reopen, or the next pass for a move. Already past means any moment now."),
		onto: string$2().optional().describe("The account the owner's answer to the limit is moving it to. Absent when it goes again where it was refused.")
	}),
	object$1({ kind: literal("room") }).describe("A message, or a turn the sandbox kept, held because memory ran short: it goes once memory has stayed free a while."),
	object$1({
		kind: literal("send"),
		at: number$3().describe("When the soonest booked message goes, in milliseconds."),
		count: number$3().int().min(1).describe("How many messages are booked to go by themselves.")
	}),
	object$1({
		kind: literal("land"),
		after: string$2().describe("The conversation whose landed work the first booked message waits for."),
		turn: literal(true).optional().describe("Set when that message waits for the conversation's turn to end cleanly with work to look at, not for its work to land (AgentTurn `sendAfterTurn`)."),
		count: number$3().int().min(1).describe("How many messages are booked to go by themselves.")
	})
]);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/share.js
var ShareDetailSchema = _enum$1(["messages", "everything"]);
var ShareTurnsSchema = array$1(string$2().min(1).max(200)).min(1).max(5e3).describe("The turns to share, each named by the id of the row it opens with (`share.turns` lists them). Absent shares the whole conversation; a turn missing from the record is skipped.");
var ShareTurnSchema = object$1({
	id: string$2().describe("The id of the row the turn opens with, which is what a share's `turns` names."),
	text: string$2().describe("What opens it, usually the prompt: its first words on one line."),
	at: number$3().optional().describe("When the prompt was sent, in milliseconds. Absent on a turn that opens on the agent."),
	rows: number$3().describe("How many rows the turn holds, the prompt included.")
});
object$1({ id: string$2().min(1).describe("Which conversation.") });
object$1({ turns: array$1(ShareTurnSchema).describe("Every turn on record, oldest first.") });
object$1({ shares: array$1(object$1({
	id: string$2().describe("The share's own id, minted fresh each time, so sharing one conversation twice gives two links. Deliberately not the conversation's id, which is memorable by design and would make a page's address guessable."),
	conversationId: string$2().describe("Which conversation it was taken from."),
	title: string$2().describe("The title on the page, which is the sharer's choice rather than the conversation's own."),
	detail: ShareDetailSchema.describe("How much travels: the two speakers' words alone, or the whole record including the agent's work and thinking, which necessarily publishes the code and command output in it."),
	sharedAt: number$3().describe("When the snapshot was taken, in milliseconds. A share is frozen, so this dates what a recipient can see rather than when the conversation happened."),
	messages: number$3().describe("How many messages are behind the link."),
	turns: ShareTurnsSchema.optional(),
	url: string$2().optional().describe("The page's address. Absent on a sandbox with nowhere to publish to.")
})).describe("Every conversation currently published as a page.") });
object$1({
	conversationId: string$2().min(1).describe("Which conversation to publish."),
	title: string$2().min(1).max(80).describe("The title for the page. The conversation's own name is only what a dialog would open with."),
	detail: ShareDetailSchema.describe("How much to publish. Two levels rather than a set of switches, because every extra toggle is another thing to get wrong about a link that cannot be recalled."),
	turns: ShareTurnsSchema.optional()
});
object$1({ id: string$2().min(1).describe("Which share to re-take. Its link stays the same, which matters because it has already been sent.") });
object$1({ id: string$2().min(1).describe("Which share to take down.") });
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/browser-tools.js
var BrowserDownloadSchema = object$1({
	id: string$2().describe("Stable for the life of the download: what the routes below take."),
	name: string$2().describe("The file's name, as the site suggested it."),
	url: string$2().describe("Where it came from. A printed page is the page's own address."),
	state: _enum$1([
		"progress",
		"done",
		"canceled",
		"failed"
	]).describe("Still arriving, finished, stopped by you, or broken off by the browser or the site."),
	receivedBytes: number$3().describe("How much has arrived so far."),
	totalBytes: number$3().optional().describe("How big it is, when the site said. Absent for a size nobody announced."),
	startedAt: number$3().describe("When it started, in milliseconds."),
	finishedAt: number$3().optional().describe("When it finished, failed or was stopped, in milliseconds.")
});
var BrowserFileChooserSchema = object$1({
	id: string$2().describe("Which ask this is: what the answer names."),
	pageId: string$2().describe("Which page asked."),
	multiple: boolean$2().describe("The page takes several files at once."),
	accept: array$1(string$2()).optional().describe("What the page says it takes: extensions (.pdf) and media types (image/*), as its accept attribute lists them.")
});
var BrowserPermissionSchema = _enum$1([
	"notifications",
	"geolocation",
	"camera",
	"microphone",
	"clipboard-read"
]);
BrowserPermissionSchema.options;
var PermissionSettingSchema = _enum$1([
	"allow",
	"block",
	"ask"
]);
var BrowserPermissionAskSchema = object$1({
	id: string$2().describe("Which ask this is: what the answer names."),
	pageId: string$2().describe("Which page asked."),
	origin: string$2().describe("The site asking, as scheme://host[:port]: what a decision is remembered for."),
	permission: BrowserPermissionSchema.describe("What it asks for."),
	unavailable: literal(true).optional().describe("The sandbox has nothing to give: no camera or microphone. The page was already told no; this says it happened.")
});
var WindowParams = { name: string$2().describe("Which browser window.") };
object$1({ id: string$2().describe("Which download.") });
object$1({
	ticket: string$2().describe("Opens the download's file once, for a few minutes, at the browser downloads file route."),
	expiresAt: number$3().describe("When the ticket stops working, in milliseconds.")
});
object$1({
	id: string$2().describe("Which download."),
	folder: string$2().optional().describe("The workspace folder to save it in, relative to the workspace root. Absent saves into `downloads/`, made if missing.")
});
object$1({ path: string$2().describe("Where it was saved, relative to the workspace root. A name already taken gets a number added.") });
object$1({
	...WindowParams,
	chooser: string$2().describe("Which ask: the file chooser's id from the window's state."),
	uploads: array$1(string$2()).optional().describe("The uploads to hand the page, by the ids they were uploaded under. Absent or empty cancels, as closing the picker does.")
});
object$1({
	...WindowParams,
	pageId: string$2().describe("The page they were dropped on."),
	x: number$3().describe("Where, in the page's own CSS pixels from its top-left corner."),
	y: number$3().describe("Where, in the page's own CSS pixels from its top-left corner."),
	uploads: array$1(string$2()).min(1).describe("The uploads dropped, by the ids they were uploaded under.")
});
var GeolocationSchema = object$1({
	latitude: number$3().min(-90).max(90),
	longitude: number$3().min(-180).max(180),
	accuracy: number$3().min(0).describe("How sure, in metres.")
});
object$1({
	...WindowParams,
	ask: string$2().describe("Which ask: its id from the window's state."),
	setting: _enum$1(["allow", "block"]).describe("The answer, remembered for the site."),
	location: GeolocationSchema.optional().describe("Your own location, for a site allowed to know it: what the page is then told it is.")
});
object$1({
	...WindowParams,
	origin: string$2().describe("The site, as scheme://host[:port].")
});
object$1({
	origin: string$2().describe("The site."),
	permissions: array$1(object$1({
		permission: BrowserPermissionSchema,
		setting: PermissionSettingSchema
	})).describe("Every permission this browser answers, with the site's standing answer for each."),
	location: boolean$2().describe("Your location is shared with this window, for the sites allowed it.")
});
object$1({
	...WindowParams,
	origin: string$2().describe("The site, as scheme://host[:port]."),
	permission: BrowserPermissionSchema,
	setting: PermissionSettingSchema.describe("Allow, block, or ask again next time."),
	location: GeolocationSchema.optional().describe("Your own location, when allowing a site to know it.")
});
object$1({
	...WindowParams,
	pageId: string$2().describe("Which tab.")
});
object$1({ pageId: string$2().optional().describe("The tab the source opened in, once the window lists it.") });
object$1({
	path: string$2().describe("Where Chromium's own DevTools for the page are served, relative to the sandbox's address: a frame opens it as is. Carries its own ticket, so it works without a header."),
	socket: string$2().describe("The page's DevTools socket, relative to the sandbox's address: what the frontend is told to connect to (its `ws=` or `wss=`)."),
	expiresAt: number$3().describe("When the ticket stops working, in milliseconds.")
});
var BrowserRecordingSchema = object$1({
	startedAt: number$3().describe("When it started, in milliseconds."),
	maxSeconds: number$3().describe("The longest it runs: it stops by itself then, and is listed with the downloads all the same.")
});
object$1(WindowParams);
object$1({
	id: string$2().regex(/^[A-Za-z0-9_-]{8,64}$/u).describe("An id the uploader picks, the same for every part of one file."),
	name: string$2().min(1).max(255).describe("The file's own name, which the page sees.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/subagent-wait.js
var SubagentWaitAccountSchema = object$1({
	name: string$2().describe("The account, by the name its owner gave it."),
	leftPercent: number$3().optional().describe("What is left of the allowance window that holds the child back. Absent when nothing has read it."),
	reopensAt: number$3().optional().describe("When that window reopens, in milliseconds."),
	running: number$3().describe("How many agents spend the account now."),
	most: number$3().optional().describe("The most agents it takes at once just now, where that is what holds the child back rather than how much is left.")
});
var place = object$1({
	at: number$3(),
	of: number$3()
}).optional().describe("Where it stands in line, when others wait for the same room.");
var SubagentWaitSchema = discriminatedUnion("on", [
	object$1({
		on: literal("allowance"),
		accounts: array$1(SubagentWaitAccountSchema).describe("Each account it could run on, and why not now. Empty when all of them are spent."),
		at: number$3().optional().describe("When it tries again by itself, in milliseconds, where the whole provider is spent until then.")
	}),
	object$1({
		on: literal("siblings"),
		ids: array$1(string$2()).describe("The subagents it starts after."),
		stuck: array$1(string$2()).optional().describe("Those of them that will not finish by themselves: they failed, or their work waits for the parent.")
	}),
	object$1({
		on: literal("seat"),
		running: number$3().optional().describe("How many of its parent's subagents run now."),
		most: number$3().optional().describe("The most of them that may run at once.")
	}),
	object$1({
		on: literal("memory"),
		freeBytes: number$3().optional().describe("Memory free when it began to wait."),
		needBytes: number$3().describe("Memory it needs to start."),
		place
	}),
	object$1({
		on: literal("disk"),
		place
	}),
	object$1({
		on: literal("owner"),
		sandbox: string$2().optional().describe("The sandbox whose owner has to allow it, when it was handed to another one.")
	}),
	object$1({ on: literal("turn") }),
	object$1({ on: literal("restart") })
]);
object$1({ sessions: array$1(object$1({
	name: string$2().describe("Its id, and what the close route takes."),
	label: string$2().optional().describe("What to call it on screen."),
	kind: _enum$1([
		"shell",
		"panel",
		"agent",
		"job",
		"process"
	]).describe("What sort of thing it is: a terminal somebody opened, a repository's dev server, where an agent's commands run, a job the sandbox started, or a background process that is watched rather than typed into."),
	running: boolean$2().describe("Whether it is alive. A finished one-shot job leaves a dead shell behind, which reads as false and is how it gets swept up."),
	activityAt: number$3().describe("When it last produced output, in milliseconds. Zero means it did not say, which is unknown rather than 1970."),
	exitCode: number$3().optional().describe("How the last thing in it ended. Absent while that pane is still alive."),
	command: string$2().optional().describe("What is running in it right now. Absent when it is sitting at a prompt. Not a second spelling of whether it is alive: this says whether anything is happening, which is what a close button should ask about before it ends something."),
	extensionId: string$2().optional().describe("Which extension declared this process, when one did."),
	processName: string$2().optional().describe("Which of that extension's processes it is, which together with the id above addresses its start and stop routes."),
	help: object$1({
		requestId: string$2().describe("What to send back when you answer, through the agent reply route."),
		message: string$2().describe("What the agent needs, in its own words."),
		requestedAt: number$3().describe("When it asked, in milliseconds.")
	}).optional().describe("The agent has stopped at something only a person can clear, and is waiting at this terminal. Present only while it is waiting.")
})).describe("Every live surface the sandbox is holding, in one list, because the question they all answer is the same one.") });
object$1({ name: string$2().describe("Which terminal.") });
object$1({ closeAt: number$3().describe("When the terminal is ended for good, in milliseconds. Until then it is hidden but still running, and reopening brings it back as it was.") });
object$1({ reopened: boolean$2().describe("It was still waiting to be ended and is back. False once it has been ended, or when it was never closed.") });
object$1({
	killed: boolean$2().describe("Something was running in front and was killed. False when the shell was already at its prompt."),
	command: string$2().optional().describe("What was killed, by its process name.")
});
object$1({
	name: string$2().describe("Which terminal."),
	lines: number$2().min(1).max(1e5).default(2e4).describe("How far back to ask for. Clamped to the history that actually exists.")
});
object$1({
	name: string$2().describe("Which terminal this is from."),
	text: string$2().describe("The history, oldest line first, with wrapped lines rejoined so a copied address or path comes back whole."),
	lines: number$3().describe("How many lines you got."),
	truncated: boolean$2().describe("It stopped because you asked for that many, not because the history ran out.")
});
var BrowserPageSchema = object$1({
	id: string$2().describe("Stable for the life of the page, which is what lets a tab survive a refresh of this list. Its address changes as the agent navigates and its position changes when a sibling closes."),
	title: string$2().optional().describe("The page's title. Absent mid-navigation, which is exactly when a tab still has to be drawn."),
	url: string$2().describe("Where it is. On the browser's error page, the address that failed to load."),
	active: boolean$2().describe("The tab the window has in front, which is what its picture shows; for a closed browser, the one it ended on. Exactly one page has this."),
	loading: boolean$2().optional().describe("It is on its way somewhere: a navigation in flight, or its page still loading. Absent once it has finished."),
	navigation: object$1({
		url: string$2().describe("The address being fetched now; each redirect along the way replaces it."),
		since: number$3().describe("When the navigation set off, in milliseconds.")
	}).optional().describe("A navigation that has set off and not arrived yet: where it is waiting, and for how long. Absent once it arrives or fails."),
	error: string$2().optional().describe("Why the last navigation failed, in the browser's own words (net::ERR_CONNECTION_TIMED_OUT), while the page shows its error page."),
	canGoBack: boolean$2().optional().describe("Its history has a page before this one to go back to."),
	canGoForward: boolean$2().optional().describe("Its history has a page after this one to go forward to."),
	favicon: string$2().optional().describe("The page's icon as a small data: URL, fetched inside the sandbox so drawing it asks nothing of the site. Absent when the page has none, it has not loaded yet, or its icon was too large to send."),
	audible: boolean$2().optional().describe("It is playing sound now. Absent where the window cannot tell, and from an older daemon."),
	muted: boolean$2().optional().describe("Its sound is muted. Absent where the window cannot tell, and from an older daemon.")
});
var BrowserClosedTabSchema = object$1({
	id: string$2().describe("What the reopen route takes to bring this one back rather than the newest."),
	url: string$2().describe("Where it was when it closed."),
	title: string$2().optional().describe("Its title when it closed. Absent when it had none."),
	favicon: string$2().optional().describe("Its icon when it closed, as the open tab carried it."),
	closedAt: number$3().describe("When it closed, in milliseconds.")
});
object$1({ sessions: array$1(object$1({
	name: string$2().describe("Its id, and what the close route takes."),
	seq: number$3().optional().describe("Rises with every change to this window; of two copies of it, the one with the higher number is the newer."),
	label: string$2().describe("What to call it on screen: the open page's title, or its site, or which browser this is."),
	server: string$2().describe("Which browser drives it: the credential-free one, or a signed-in account's. The difference between a throwaway page and one logged in as you, which is worth saying out loud."),
	running: boolean$2().describe("Whether it is still open. A closed one is listed for a while with the pages it had, as the record of where the agent went."),
	activityAt: number$3().describe("When it last did anything, in milliseconds."),
	finishedAt: number$3().optional().describe("When it closed, in milliseconds. Absent while it is open."),
	help: object$1({
		requestId: string$2().describe("What to send back when you answer, through the agent reply route."),
		message: string$2().describe("What the agent needs, in its own words."),
		requestedAt: number$3().describe("When it asked, in milliseconds.")
	}).optional().describe("The agent has hit something only a person can clear: a captcha, a password it does not hold, a check on your phone. Present only while it is waiting."),
	dialog: object$1({
		pageId: string$2().describe("Which page opened it."),
		kind: _enum$1([
			"alert",
			"confirm",
			"prompt",
			"beforeunload"
		]).describe("What it asks: an alert wants dismissing, a confirm a yes or no, a prompt a text."),
		message: string$2().describe("What the page says."),
		defaultValue: string$2().optional().describe("A prompt's prefilled answer.")
	}).optional().describe("A dialog a page has open and is waiting on. You or the agent answers it; present only while it is open."),
	downloads: array$1(BrowserDownloadSchema).optional().describe("This window's profile's recent downloads, newest first. Absent for a window whose downloads this browser does not keep."),
	fileChooser: BrowserFileChooserSchema.optional().describe("A page asked for files and is waiting; present only while it is."),
	permissionAsk: BrowserPermissionAskSchema.optional().describe("A site asked for a permission and is waiting on the answer; present only while it is."),
	recording: BrowserRecordingSchema.optional().describe("The window's picture is being recorded; present only while it is."),
	pages: array$1(BrowserPageSchema).describe("Every page it has open, in the order its tab strip shows them. A browser holds several at once, which is the reason it is listed apart from the terminals."),
	closed: array$1(BrowserClosedTabSchema).optional().describe("Tabs closed in this window while it ran, newest first: what Reopen closed tab brings back. Absent when there are none."),
	own: boolean$2().optional().describe("Your own window, opened from the browser view rather than by an agent. Yours to use whenever it is open; no agent drives it."),
	runner: string$2().optional().describe("The runner this window is open on, for a conversation that runs there. Absent means this sandbox."),
	owner: string$2().optional().describe("The conversation whose agent opened it. While that conversation has a turn running the agent may act in this window at any moment; once it has not, the window is yours to use.")
})).describe("Every browser the agents have running, open or recently closed.") });
object$1({ name: string$2().describe("Which browser.") });
object$1({
	name: string$2().describe("Which browser."),
	pageId: string$2().describe("Which of its tabs: a page id from the roster.")
});
object$1({
	url: string$2().optional().describe("Where the new tab goes. Absent opens a blank tab, the way a browser's own new tab does."),
	runner: string$2().optional().describe("Open the tab in this runner's own window instead of this sandbox's. Absent means this sandbox.")
});
object$1({
	name: string$2().describe("The window it opened in: what the browser view, the live picture and the close route take."),
	pageId: string$2().optional().describe("The tab it opened, once the window has it. Absent when the tab had not appeared in time.")
});
object$1({
	name: string$2().describe("Which browser."),
	closedId: string$2().optional().describe("Which closed tab, from the window's `closed` list. Absent brings back the one closed last.")
});
object$1({
	name: string$2().describe("Which browser."),
	pageId: string$2().describe("Which of its tabs."),
	index: number$3().int().min(0).describe("Where it goes among the window's open tabs, counted from the first; past the end is the end.")
});
var BrowserPageActionSchema = _enum$1([
	"reload",
	"duplicate",
	"mute",
	"unmute"
]);
object$1({
	name: string$2().describe("Which browser."),
	pageId: string$2().describe("Which of its tabs."),
	action: BrowserPageActionSchema.describe("Reload it, open a copy of it beside it, or silence or unsilence it.")
});
var DesktopWindowSchema = object$1({
	id: string$2().describe("The window, as the desktop's window manager names it. Open a picture of it alone by passing this to the desktop view."),
	app: string$2().describe("The program it belongs to, as the system names it (`xterm`, `Code`), not what a person calls it."),
	title: string$2().describe("What its title bar says. Empty for a window that has none."),
	focused: boolean$2().describe("Whether it has the keyboard: typing on the desktop goes to this window.")
});
var DesktopStateSchema = object$1({
	running: boolean$2().describe("Whether the desktop is up. It starts the first time anyone looks at it, you or an agent, and stays up until the sandbox restarts."),
	display: string$2().optional().describe("The X display it is, present while it runs: a program started with DISPLAY set to this opens its window there."),
	windows: number$3().int().nonnegative().optional().describe("How many windows are open on it. None is an empty desktop. Absent while it is not running, or when it has no window manager to ask."),
	list: array$1(DesktopWindowSchema).optional().describe("Each window open on it, absent when it is not running or has no window manager to ask.")
});
var RunnerDesktopSchema = object$1({
	runner: string$2().describe("The runner whose desktop this is."),
	state: DesktopStateSchema.describe("Its desktop, as the runner says.")
});
DesktopStateSchema.extend({ runners: array$1(RunnerDesktopSchema).optional().describe("Each connected runner's desktop, for the conversations that run there. Absent when this sandbox has no runner connected.") });
var SubagentKindSchema = _enum$1([
	"subagent",
	"spawned",
	"linked"
]);
var SubagentStatusSchema = _enum$1([
	"pending",
	"running",
	"blocked",
	"completed",
	"failed",
	"killed",
	"paused"
]);
var SubagentVerificationSchema = object$1({
	state: _enum$1([
		"verified",
		"unproven",
		"failing",
		"no-code"
	]).describe("Whether anything proved its work: a check passed after its last edit, it changed code and nothing checked it, a check ran and failed, or it changed no code at all."),
	paths: array$1(string$2()).optional().describe("The code files it changed, most recent last. The first few; the record holds the rest."),
	check: string$2().optional().describe("The command that spoke: the one that cleared it, or the one that failed. Named rather than summarised, so a targeted test is not read as the whole suite.")
});
var SubagentSdkRecordSchema = object$1({
	sessionId: string$2().describe("The provider session the subagent ran in."),
	agentId: string$2().describe("The runtime's own id for the subagent, which names its record beside that session.")
});
object$1({ sessions: array$1(object$1({
	id: string$2().describe("The id of the tool call that started it (an SDK child) or the child's own conversation id (a spawned one); either way both sides already hold it, so a card links to its subagent with the id it has and the subagent points back the same way."),
	kind: SubagentKindSchema.describe("How it was started: in-process by the runtime's own Agent/Task tool, spawned by the daemon as a conversation of its own, on any provider, or handed to another of the owner's sandboxes over a link, where it runs and lands. It changes where its record is read from and what else can be done with it, never what it is."),
	conversationId: string$2().describe("The conversation whose turn started it, and the way back to the chat it belongs to."),
	agentType: string$2().optional().describe("What kind of subagent it is."),
	description: string$2().optional().describe("What it was asked to do, in one line."),
	model: string$2().optional().describe("Which model it runs on: the exact id its provider served once its own record says so, where the call that started it named only an alias or nothing."),
	effort: string$2().optional().describe("How hard it was told to think: its own definition's tier, else the one it inherited from its parent's turn."),
	provider: string$2().optional().describe("Which provider serves it, for a subagent spawned across providers."),
	spawnDepth: number$3().optional().describe("How deep in the chain it sits, where one means the turn itself started it. A subagent can start subagents, and a flat list that could not say so would read as though the turn started all of them."),
	background: boolean$2().optional().describe("The parent carried on working instead of waiting for it. Such a subagent is otherwise invisible until its result lands, sometimes minutes later."),
	status: SubagentStatusSchema.describe("How it is going. Blocked means it needs an answer, which a parent and an operator act on differently from it simply working."),
	startedAt: number$3().describe("When it started, in milliseconds."),
	endedAt: number$3().optional().describe("When it finished, in milliseconds. Absent while it works."),
	activityAt: number$3().describe("When it last did anything, in milliseconds."),
	tokens: number$3().optional().describe("What it has spent. Its own, so a parent's cost and the sum of its subagents' are two different true numbers."),
	toolUses: number$3().optional().describe("How many tools it has used."),
	lastTool: string$2().optional().describe("The last one it reached for."),
	summary: string$2().optional().describe("Its report: what it concluded, without opening its record. The question a finished subagent gets read for."),
	error: string$2().optional().describe("Why it failed, when it did."),
	waits: SubagentWaitSchema.optional().catch(void 0).describe("On one that is pending, what it waits on, as figures to draw. Its summary says the same in words, for the agent that started it."),
	verification: SubagentVerificationSchema.optional().describe("Whether anything proved the work its report describes."),
	linked: object$1({
		link: string$2().describe("The link card it went through: the agent's name for that sandbox."),
		sandbox: string$2().describe("What that sandbox is called."),
		sandboxId: string$2().optional().describe("That sandbox's id on the owner's account, when the card knows it."),
		conversationId: string$2().describe("The conversation it opened there."),
		via: literal("person").optional().describe("Handed over as the person the asking conversation acts for, not over a link card: that person is in the conversation there and reads it, and nothing waits for that sandbox's owner to allow it."),
		contact: string$2().optional().describe("Handed to a contact, not over a link card: the contact's id here. A task waiting for its owner is allowed on this sandbox's contact over there, on its Messages tab; `conversationId` is empty until the far side says which conversation it opened.")
	}).optional().describe("For a task handed to another sandbox: which one, and the conversation it runs in there.")
})).describe("The subagents conversations the caller can see have started, in-process and spawned alike: every one still working, and the most recent that have settled. Working ones first, then the most recently active.") });
var KeyringPublicKeySchema = string$2().regex(/^[A-Za-z0-9_-]{43}$/u).describe("A raw 32-byte public key, base64url without padding.");
var KeyringPqPublicKeySchema = string$2().regex(/^[A-Za-z0-9_-]{2134}$/u).describe("An hkem/1 public key: the X25519 key beside it, then an ML-KEM-1024 encapsulation key, 1600 bytes, base64url without padding.");
var KeyringSignPqPublicKeySchema = string$2().regex(/^[A-Za-z0-9_-]{3499}$/u).describe("An hsig/1 public key: the Ed25519 key beside it, then an ML-DSA-87 key, 2624 bytes, base64url without padding.");
var KEYRING_SIG_PQ_RE = /^[A-Za-z0-9_-]{6255}$/u;
var KEYRING_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]{0,127}$/u;
var isVaultKey = (key) => !(key in Object.prototype) && key !== "prototype";
var KeyringSecretNameSchema = string$2().regex(KEYRING_NAME_RE).refine(isVaultKey, "not a name Object.prototype already has (`constructor`, `__proto__`, `toString`, ...)").describe("The secret's name, as a reference to it carries it: a letter or underscore, then letters, digits or `_`.");
var KeyringShareModeSchema = _enum$1([
	"each-use",
	"while-here",
	"copy"
]).describe("How the keyring answers this sandbox: `each-use` asks the person at the computer every time (Windows Hello, or the keyring's passphrase); `while-here` answers unasked while the keyring is unlocked, for as long as the unlock lasts; `copy` keeps a copy in the sandbox, so it works with the computer off, which makes it an ordinary sandbox secret.");
var KeyringProgramSchema = string$2().min(1).max(260).refine((value) => !/[\0\r\n]/u.test(value), "one program per entry, no line breaks").describe("A program, by its executable's file name (`FortiClient.exe`, `mstsc.exe`, `ssh`) or its whole path.");
var KeyringPackageSchema = string$2().regex(/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+$/u).max(255).describe("An Android app, by its package name (`com.fortinet.forticlient`).");
var KeyringSourceSchema = _enum$1([
	"keyring",
	"bitwarden",
	"1password",
	"keepassxc"
]).describe("Where the value itself is read from when it is used: the keyring's own vault, or a password manager the keyring reads it from.");
var KeyringPointerSchema = object$1({
	name: KeyringSecretNameSchema,
	mode: KeyringShareModeSchema,
	kind: _enum$1(["password", "text"]).describe("A password, typed only into a password field unless `anyField` says otherwise; or text, typed anywhere a program on the list has focus."),
	programs: array$1(KeyringProgramSchema).max(32).describe("Programs on this computer it may be typed into without asking. Empty: typing it into any window asks the person at the computer."),
	packages: array$1(KeyringPackageSchema).max(32).describe("Android apps on a phone attached to this computer it may be typed into."),
	hosts: array$1(string$2().min(1).max(253)).max(32).describe("Sites it may be typed into or sent to, exact or `*.domain`, the same shape as a sandbox secret's host guard."),
	anyField: boolean$2().describe("Whether it may be typed into a field the program does not mark as a password field."),
	source: KeyringSourceSchema,
	updatedAt: number$3().describe("When the entry last changed, in milliseconds.")
});
var KeyringDeviceKeysSchema = object$1({
	seal: KeyringPublicKeySchema.describe("Seals a value this keyring is asked to type. Its private half sits beside the vault, readable while locked."),
	inbox: KeyringPublicKeySchema.describe("Seals a value sent to be kept. Its private half is inside the vault, so nothing reads an inbox item until a person unlocks it."),
	sealPq: KeyringPqPublicKeySchema.optional().describe("`seal` with its post-quantum half. Absent from a keyring older than 2026-12-01, and stripped by a machine agent that old."),
	inboxPq: KeyringPqPublicKeySchema.optional().describe("`inbox` with its post-quantum half. Absent from a keyring older than 2026-12-01, and stripped by a machine agent that old.")
});
object$1({
	sign: KeyringPublicKeySchema.describe("Verifies the grants this sandbox signs (Ed25519)."),
	seal: KeyringPublicKeySchema.describe("What a value released to this sandbox is sealed to (X25519)."),
	sealPq: KeyringPqPublicKeySchema.optional().describe("`seal` with its post-quantum half (hkem/1). Absent from a sandbox older than 2026-12-01."),
	signPq: KeyringSignPqPublicKeySchema.optional().describe("`sign` with its post-quantum half (hsig/1: Ed25519 and ML-DSA-87), which verifies a grant's `sigPq`. Absent from a sandbox older than 2026-12-01.")
});
var KeyringRememberSchema = object$1({
	browser: boolean$2().describe("Sign-ins in a browser with the Intentic extension."),
	terminal: boolean$2().describe("ssh, sudo and git prompts on this computer, and git's credential helper."),
	apps: boolean$2().describe("Password fields in programs on this computer, typed once into the keyring's own box."),
	phone: boolean$2().describe("The paired phone's autofill."),
	sandbox: boolean$2().describe("Prompts that hide what is typed, in a sandbox terminal the person types into.")
});
object$1({
	keyring: object$1({
		version: string$2().describe("The keyring's own release."),
		locked: boolean$2().describe("Whether the vault is locked. Locked, `while-here` entries ask like `each-use` ones."),
		unlockedUntil: number$3().optional().describe("When the current unlock ends, in milliseconds. Absent while locked."),
		unlock: array$1(_enum$1([
			"hello",
			"passphrase",
			"polkit"
		])).describe("How a person unlocks it here: Windows Hello, the keyring's passphrase (its recovery key), or polkit's own check on Linux."),
		keys: KeyringDeviceKeysSchema.optional().describe("Absent until the keyring is set up: there is no vault, so no inbox to seal a value to."),
		pendingInbox: number$3().int().nonnegative().describe("Values sent to be kept that wait for the next unlock."),
		pendingCaptures: number$3().int().nonnegative().optional().describe("Credentials seen in use while locked, kept sealed until the next unlock. Absent from a keyring older than 2026-10-19."),
		remember: KeyringRememberSchema.optional().describe("Which sources the person let the keyring remember passwords from, so a collector knows whether to send one. Absent before setup and from an older keyring."),
		helloAddable: boolean$2().optional().describe("Windows Hello signs here but the vault was set up without it, so it asks for the recovery key: `add-hello` turns Hello on."),
		masterPassword: boolean$2().optional().describe("The person set a master password, asked for instead of the recovery key where Hello or polkit cannot answer."),
		recentlyDeleted: number$3().int().nonnegative().optional().describe("Removed entries kept in Recently deleted, which `undo-remove` puts back."),
		grantSigs: array$1(string$2().min(1).max(64)).max(32).optional().describe("The signature suites this keyring checks on a grant's `sigPq` (`hsig/1`). Absent from a keyring older than 2026-12-01, and stripped by a machine agent that old: a sandbox sends `sigPq` only where this lists hsig/1.")
	}).optional().describe("The keyring on this computer. Absent when none is installed or it does not answer."),
	pointers: array$1(KeyringPointerSchema).describe("The entries shared with the sandbox asking. Names and rules only, never values."),
	reason: string$2().optional().describe("Why there is no keyring to speak of, in words, when there is not.")
});
var KeyringLaneSchema = _enum$1([
	"shell",
	"code",
	"browser",
	"desktop"
]).describe("Where in the sandbox a released value goes: a command, a script, a page in a sandbox browser, a window on the sandbox's desktop.");
var KeyringGrantTargetSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("sandbox"),
		lane: KeyringLaneSchema
	}),
	object$1({
		kind: literal("window"),
		programs: array$1(KeyringProgramSchema).max(32),
		anyField: boolean$2(),
		countdownSeconds: number$3().int().min(0).max(10).optional()
	}),
	object$1({
		kind: literal("android"),
		serial: string$2().min(1).max(128),
		packages: array$1(KeyringPackageSchema).max(32)
	}),
	object$1({
		kind: literal("relay"),
		sealTo: KeyringPublicKeySchema,
		toMachine: string$2().min(1).max(128)
	})
]);
var KEYRING_NONCE_RE = /^[A-Za-z0-9_-]{22}$/u;
object$1({
	v: literal(1),
	sandbox: string$2().url().describe("The sandbox's own address: which share this grant spends, and whose signing key verifies it."),
	secret: KeyringSecretNameSchema,
	target: KeyringGrantTargetSchema,
	purpose: _enum$1(["agent", "owner"]).describe("Whether an agent asked for this use, or the owner did from the editor's Type into…."),
	conversation: string$2().max(200).optional().describe("The conversation the use is for, shown in the keyring's prompt and its record."),
	detail: string$2().min(1).max(300).describe("What the use is, in words, for the person answering the prompt: the command's start, the site, the window."),
	nonce: string$2().regex(KEYRING_NONCE_RE).describe("16 random bytes, base64url: a grant answers once."),
	issuedAt: number$3().int(),
	expiresAt: number$3().int()
}).strict();
var SignedKeyringGrantSchema = object$1({
	payload: string$2().min(1).max(8192).describe("The grant's JSON, base64url."),
	sig: string$2().regex(/^[A-Za-z0-9_-]{86}$/u).describe("The sandbox's Ed25519 signature over the grant, base64url."),
	sigPq: string$2().regex(KEYRING_SIG_PQ_RE).optional().describe("The sandbox's hsig/1 signature over the same payload (domain `keyring-grant`), base64url. Required by a keyring once it pinned the sandbox's `signPq`.")
}).strict();
var SealedBoxSchema = object$1({
	v: literal(1),
	epk: KeyringPublicKeySchema.describe("The sender's one-time public key."),
	iv: string$2().regex(/^[A-Za-z0-9_-]{16}$/u),
	tag: string$2().regex(/^[A-Za-z0-9_-]{22}$/u),
	data: string$2().max(65536).regex(/^[A-Za-z0-9_-]*$/u),
	suite: literal("hkem/1").optional().describe("The suite of a post-quantum box: hkem/1, X25519 and ML-KEM-1024. Absent: X25519 alone."),
	kem: string$2().regex(/^[A-Za-z0-9_-]{2091}$/u).optional().describe("The ML-KEM-1024 ciphertext of a post-quantum box, base64url; present exactly when `suite` is.")
}).strict();
var KeyringRefusalCodeSchema = _enum$1([
	"no-keyring",
	"locked",
	"declined",
	"unknown",
	"not-shared",
	"bad-grant",
	"expired",
	"replayed",
	"guard",
	"unavailable",
	"busy",
	"pending"
]).describe("Why: no keyring here; locked with nobody to unlock it; the person said no; no such entry; not shared with this sandbox; a grant that does not verify; one past its time; one already spent; the focused window or field is not one it may go to; its password manager did not answer; another prompt is open; nobody has answered yet, and the request waits in the Passwords app.");
var refusal = object$1({
	ok: literal(false),
	code: KeyringRefusalCodeSchema,
	refusal: string$2().describe("What happened, in words a person can act on.")
});
discriminatedUnion("ok", [object$1({
	ok: literal(true),
	sealed: SealedBoxSchema,
	asked: boolean$2().describe("Whether the person at the computer was asked.")
}), refusal]);
object$1({
	grant: SignedKeyringGrantSchema,
	sealed: SealedBoxSchema.optional()
}).strict();
discriminatedUnion("ok", [object$1({
	ok: literal(true),
	program: string$2().describe("The program it was typed into: its executable's file name, or the Android app's package."),
	field: _enum$1(["password", "text"]).describe("Whether the focused field was a password field."),
	asked: boolean$2().describe("Whether the person at the computer was asked.")
}), refusal]);
object$1({
	name: KeyringSecretNameSchema,
	sealed: SealedBoxSchema,
	mode: KeyringShareModeSchema,
	kind: _enum$1(["password", "text"]),
	programs: array$1(KeyringProgramSchema).max(32),
	hosts: array$1(string$2().min(1).max(253)).max(32),
	sandbox: string$2().url().describe("The sandbox it came from, which it is shared with once taken in.")
}).strict();
discriminatedUnion("ok", [object$1({
	ok: literal(true),
	pending: boolean$2().describe("Whether it waits for the next unlock.")
}), refusal]);
object$1({ copies: array$1(object$1({
	name: KeyringSecretNameSchema,
	sealed: SealedBoxSchema,
	updatedAt: number$3()
})) });
var KeyringSyncPeerSchema = object$1({
	device: string$2().min(1).max(128).describe("The other computer, by its device card."),
	key: KeyringPublicKeySchema.describe("Its keyring's sync key."),
	pairedAt: number$3().describe("When the two were paired, in milliseconds."),
	keyPq: KeyringPqPublicKeySchema.optional().describe("Its sync key's post-quantum half, pinned at pairing or when it first appeared. Absent: none pinned yet.")
});
object$1({
	key: KeyringPublicKeySchema.describe("This keyring's own sync key."),
	keyPq: KeyringPqPublicKeySchema.optional().describe("`key` with its post-quantum half. Absent from a keyring older than 2026-12-01, and stripped by a machine agent that old."),
	peers: array$1(KeyringSyncPeerSchema).describe("The keyrings it keeps in step with."),
	revision: number$3().int().nonnegative().describe("How many changes this keyring has made, for ordering what it sends.")
});
var KeyringSyncItemSchema = object$1({
	from: KeyringPublicKeySchema.describe("The sending keyring's sync key."),
	to: KeyringPublicKeySchema.describe("The receiving keyring's sync key."),
	revision: number$3().int().nonnegative(),
	sealed: SealedBoxSchema.describe("The sender's entries, sealed to the receiver for `sync` with its own revision.")
}).strict();
object$1({
	peer: object$1({
		device: string$2().min(1).max(128),
		key: KeyringPublicKeySchema,
		keyPq: KeyringPqPublicKeySchema.optional()
	}).strict(),
	self: string$2().min(1).max(128)
}).strict();
discriminatedUnion("ok", [object$1({ ok: literal(true) }), refusal]);
object$1({ items: array$1(KeyringSyncItemSchema) });
object$1({ items: array$1(KeyringSyncItemSchema).max(64) }).strict();
object$1({ accepted: number$3().int().nonnegative().describe("How many it took; the rest were not from a paired keyring or did not open.") });
var KeyringOriginSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("site"),
		host: string$2().min(1).max(253).describe("The page's host, `github.com`; never a path.")
	}).strict(),
	object$1({
		kind: literal("program"),
		program: KeyringProgramSchema,
		label: string$2().max(200).optional().describe("The program's own name for people, `FortiClient VPN`, when the window says it.")
	}).strict(),
	object$1({
		kind: literal("package"),
		package: KeyringPackageSchema,
		label: string$2().max(200).optional()
	}).strict(),
	object$1({
		kind: literal("ssh"),
		target: string$2().min(1).max(300).describe("`user@host`, as ssh's prompt names it.")
	}).strict(),
	object$1({
		kind: literal("ssh-key"),
		path: string$2().min(1).max(1e3)
	}).strict(),
	object$1({
		kind: literal("sudo"),
		user: string$2().max(64).optional()
	}).strict(),
	object$1({
		kind: literal("git"),
		url: string$2().min(1).max(500).describe("`https://host`, as git's credential helper or askpass names it.")
	}).strict(),
	object$1({
		kind: literal("prompt"),
		text: string$2().min(1).max(300).describe("The prompt's own words, `Password for npm:`."),
		command: string$2().max(200).optional().describe("The command that asked, `npm login`, when known."),
		sandbox: string$2().url().optional().describe("The sandbox whose terminal asked, for a prompt seen there rather than on this computer.")
	}).strict()
]);
var KeyringCaptureSourceSchema = _enum$1([
	"browser",
	"askpass",
	"git",
	"app",
	"phone",
	"terminal",
	"import",
	"agent",
	"manual"
]).describe("What saw it: the browser extension, an ssh/sudo/git prompt answered through the keyring, git's credential helper, a password field in an app on this computer, the phone's autofill, a sandbox terminal's prompt, an import, an agent's `secrets ask`, or the person adding it by hand.");
object$1({
	origin: KeyringOriginSchema,
	username: string$2().max(256).optional().describe("The account it signs in as, when the form or prompt said. Not a secret."),
	sealed: SealedBoxSchema,
	source: KeyringCaptureSourceSchema,
	via: string$2().min(1).max(200).describe("Who saw it, in words for the title line: `Brave`, `Pixel 8`, `intentic-dev`. Also bound into the seal."),
	kind: _enum$1(["password", "text"]).default("password"),
	title: string$2().max(200).optional().describe("The site's or app's own name, when it said one; the keyring derives one otherwise."),
	at: number$3().int().describe("When it was seen, in milliseconds. Also bound into the seal."),
	failed: boolean$2().optional().describe("The last value captured for this origin and user did not work (ssh asked again, git erased it, the form came back): replace it rather than keep it as history.")
}).strict();
var KeyringCaptureOutcomeSchema = _enum$1([
	"saved",
	"updated",
	"unchanged",
	"pending",
	"skipped"
]).describe("A new entry; a new value for an existing one (the old kept in its history); the same value it already had; kept sealed until the next unlock; not kept, because remembering is off for its source or its origin is on the never-save list.");
discriminatedUnion("ok", [object$1({
	ok: literal(true),
	outcome: KeyringCaptureOutcomeSchema,
	name: KeyringSecretNameSchema.optional().describe("The entry it went to. Absent while pending or skipped."),
	title: string$2().optional().describe("That entry's title, for the 'Saved github.com' notice.")
}), refusal]);
var KeyringNeedSchema = object$1({
	origin: KeyringOriginSchema,
	username: string$2().max(256).optional().describe("The account wanted, when the agent knows it."),
	detail: string$2().min(1).max(300).describe("What it is for, in words for the prompt: `sign in to push the release branch`."),
	conversation: string$2().max(200).optional(),
	purpose: _enum$1(["agent", "owner"]).default("agent"),
	typeOnce: boolean$2().default(false).describe("Nothing matched on any of the owner's computers: offer the person here the keyring's type-once box. Without it, a keyring with no match answers `unknown` at once, so the sandbox can ask the next computer without a box opening on each.")
}).strict();
_enum$1([
	"once",
	"while-here",
	"always",
	"deny"
]).describe("The person's answer: this one use (an `each-use` share), unasked while unlocked, a copy in the sandbox, or no.");
discriminatedUnion("ok", [object$1({
	ok: literal(true),
	pointer: KeyringPointerSchema.describe("The entry now shared with the asking sandbox, as its next `shares` read will also list it."),
	asked: boolean$2(),
	saved: boolean$2().describe("Nothing matched, and the person typed it once into the keyring's own box: a new entry, kept here and shared.")
}), refusal]);
object$1({
	id: string$2().regex(KEYRING_NONCE_RE),
	sandbox: string$2().url(),
	need: KeyringNeedSchema,
	matches: array$1(KeyringSecretNameSchema).describe("The entries that fit, best first. Empty: none yet, the app offers to type one once."),
	at: number$3().int()
});
object$1({
	device: string$2().min(1).max(128).refine(isVaultKey, "not a name Object.prototype already has").describe("The phone, by its device card."),
	label: string$2().min(1).max(200).describe("The phone's name for people, `Pixel 8`."),
	seal: KeyringPublicKeySchema,
	presence: string$2().min(1).max(512).describe("The presence key, X.509 SubjectPublicKeyInfo DER, base64."),
	sealPq: KeyringPqPublicKeySchema.optional().describe("`seal` with its post-quantum half. Sent only to a keyring that listed an `inboxPq` (PhoneKeyring), since an older one refuses the field.")
}).strict();
discriminatedUnion("ok", [object$1({
	ok: literal(true),
	fingerprint: string$2().describe("The keyring's own fingerprint, for the phone to show beside its own.")
}), refusal]);
object$1({
	v: literal(1),
	device: string$2().min(1).max(128),
	origin: KeyringOriginSchema.describe("Where the phone is filling: a `package`, or a `site` for a browser on the phone."),
	username: string$2().max(256).optional(),
	nonce: string$2().regex(KEYRING_NONCE_RE),
	issuedAt: number$3().int(),
	expiresAt: number$3().int(),
	sealPq: KeyringPqPublicKeySchema.optional().describe("The phone's `seal` key with its post-quantum half, for a keyring that has none pinned for it yet.")
}).strict();
object$1({
	payload: string$2().min(1).max(4096).describe("The fill request's JSON, base64url."),
	sig: string$2().min(1).max(256).describe("The presence key's ECDSA P-256 signature (DER) over the payload, base64url.")
}).strict();
discriminatedUnion("ok", [object$1({
	ok: literal(true),
	username: string$2().max(256).optional(),
	sealed: SealedBoxSchema.describe("The value, sealed to the phone's `seal` key for `{ kind: \"phone\" }`."),
	name: KeyringSecretNameSchema,
	title: string$2()
}), refusal]);
var NeedKindSchema = _enum$1([
	...[
		"capability",
		"secret",
		"grant",
		"release",
		"environment",
		"automation",
		"instruction",
		"host-power"
	],
	"claim",
	"route",
	"redirect",
	"deploy",
	"wsl-memory",
	"contact",
	"contact-pair",
	"phone-rules",
	"queued",
	"asked"
]).describe("What is being asked for: a connection, a secret's value, wider reach, a gated credential, a tool in the image, an automation to run unattended, a standing rule written into an AGENTS.md, power settings changed on the computer this sandbox runs on, a project claimed for this sandbox so the owner's other sandboxes report its problems here, a person's leave for this sandbox to act as them in another, a person's message sent on to the sandbox it was meant for, a managed stack let receive the secrets its manifest reads, a smaller WSL VM for the PC this sandbox runs on, another sandbox added or accepted as a contact, one of the owner's own sandboxes made one, a change to what a paired phone is held to, the owner's yes to a call their guardrails queued, or a person's to one a gate asks about on a card of its own.");
var AutomationTargetSchema = discriminatedUnion("kind", [
	object$1({ kind: literal("agent").describe("A new agent, told the prompt and what the check saw.") }),
	object$1({
		kind: literal("conversation").describe("An existing conversation, continued with what the check saw and the prompt."),
		conversationId: string$2().min(1).describe("Which conversation.")
	}),
	object$1({
		kind: literal("assistant").describe(`One person's own assistant, told what happened and the prompt. What it answers reaches their devices; exactly "Nothing to say." sends nothing.`),
		member: string$2().min(1).max(320).describe("Whose, by address.")
	}),
	object$1({ kind: literal("notify").describe("No agent: a notification to the owner with what the check saw.") }),
	object$1({
		kind: literal("extension").describe("No agent: an extension's own code, woken through a handler its backend registered."),
		extension: string$2().min(1).describe("The extension, as publisher.name."),
		handler: string$2().min(1).describe("Which of its handlers, as its manifest's `permissions.fires` names them.")
	})
]);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/issues.js
var IssueKindSchema = _enum$1([
	"crash",
	"report",
	"detection"
]);
var IssueBreadcrumbSchema = object$1({
	at: number$3().describe("When, in milliseconds."),
	kind: string$2().max(40).describe("What sort of thing it was: a console line, a request, a click, a route change."),
	message: string$2().max(300).describe("What it said, already truncated by the SDK.")
});
var IssueReporterSchema = object$1({
	email: string$2().max(320).optional().describe("An address they typed, to reach them about it. Unverified."),
	name: string$2().max(200).optional().describe("A name they typed. Unverified, and never identity.")
});
var CONTEXT_KEYS_MAX = 20;
var IssueContextSchema = record$1(string$2().max(60), string$2().max(300)).refine((context) => Object.keys(context).length <= CONTEXT_KEYS_MAX, { message: `at most ${CONTEXT_KEYS_MAX} context entries` });
var IssueReportSchema = object$1({
	kind: IssueKindSchema.describe("A crash the SDK caught, something a person wrote in, or a problem the SDK noticed on its own."),
	message: string$2().min(1).max(1e3).describe("The error's own message, or the headline of what a person reported."),
	stack: string$2().max(2e4).optional().describe("The stack, verbatim from the browser."),
	url: string$2().max(2e3).optional().describe("Where it happened: the page's address, or a screen name in an app."),
	release: string$2().max(200).optional().describe("Which build it came from: a commit sha or a tag. With it the agent reads your real source rather than minified frames."),
	userAgent: string$2().max(400).optional().describe("What the browser said it was."),
	description: string$2().max(5e3).optional().describe("What the person typed, when a person is the one reporting."),
	reporter: IssueReporterSchema.optional().describe("Who says they are reporting it. Unverified by construction."),
	breadcrumbs: array$1(IssueBreadcrumbSchema).max(40).optional().describe("What happened just before, oldest first."),
	context: IssueContextSchema.optional().describe("Whatever else the app attached: a route, a version, a locale."),
	fingerprint: string$2().max(200).optional().describe("Group by this instead of by the stack, when your app knows better than the stack does.")
});
object$1({
	report: IssueReportSchema,
	clientId: string$2().min(1).max(200).describe("The SDK's own id for this browser. Not a secret: it is what the rate limit counts against."),
	powNonce: string$2().max(400).optional(),
	key: string$2().max(200).optional()
});
var IssueSenderSchema = object$1({
	sandboxId: string$2().max(40).describe("The reporting sandbox's id."),
	sandboxName: string$2().max(120).describe("Its name on your account."),
	address: string$2().max(300).optional().describe("Its address, when the report came as a message from a contact."),
	project: string$2().max(200).describe("The project it reported about, as this sandbox claims it."),
	conversationId: string$2().max(120).optional().describe("The conversation over there that reported it."),
	person: string$2().max(254).optional().describe("The person that conversation acts for, as the platform signed it and this sandbox's roster knows them: attribution only."),
	crossesOrg: object$1({
		from: object$1({
			id: string$2().max(64),
			name: string$2().max(120)
		}).optional(),
		to: object$1({
			id: string$2().max(64),
			name: string$2().max(120)
		}).optional()
	}).optional().describe("Set when the reporting sandbox and this one are not in the same organisation, as the platform signed it: `from` is the reporter's organisation, `to` this sandbox's; a side in none is absent.")
});
var AccountProblemSchema = IssueReportSchema.extend({ kind: _enum$1(["crash", "detection"]) });
object$1({
	report: AccountProblemSchema,
	conversationId: string$2().max(120).optional(),
	times: number$3().int().min(1).max(1e4).optional()
});
object$1({
	report: AccountProblemSchema,
	times: number$3().int().min(1).max(1e4),
	sender: IssueSenderSchema
});
object$1({
	project: string$2().min(1).max(300),
	report: AccountProblemSchema
});
discriminatedUnion("state", [
	object$1({
		state: literal("delivered"),
		to: string$2(),
		id: string$2()
	}),
	object$1({
		state: literal("queued"),
		to: string$2().optional(),
		reason: string$2(),
		times: number$3()
	}),
	object$1({
		state: literal("refused"),
		reason: string$2()
	})
]);
object$1({ waiting: array$1(object$1({
	id: string$2(),
	project: string$2(),
	title: string$2(),
	times: number$3(),
	firstAt: number$3(),
	nextAt: number$3(),
	lastError: string$2().optional()
})) });
object$1({ projects: array$1(string$2()) });
var IssuesConfigSchema = object$1({
	keyFromBrowsers: boolean$2().optional().describe("Deprecated: moved to the listener trigger. Let a browser report with the key alone, rather than only from a site you listed."),
	dailyReportMax: number$3().int().positive().optional().describe("How many reports a day this intake accepts at all."),
	escalateAfter: number$3().int().positive().optional().describe("How many more times a known crash must happen before it wakes an agent again."),
	antiBot: _enum$1(["pow"]).optional().describe("Make a person's browser solve a small puzzle before it accepts a written report."),
	title: string$2().max(80).optional().describe("The dialog's heading."),
	prompt: string$2().max(300).optional().describe("The line above the box they type in."),
	thanks: string$2().max(300).optional().describe("What it says once they have sent it."),
	askEmail: boolean$2().optional().describe("Ask for an address to reply to. Optional for them either way."),
	accent: string$2().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "accent must be a hex colour, e.g. #e47100").optional(),
	captureCrashes: boolean$2().optional().describe("Catch uncaught errors automatically, as well as what people write in.")
});
object$1({
	automationId: string$2(),
	title: string$2(),
	prompt: string$2(),
	thanks: string$2(),
	askEmail: boolean$2(),
	accent: string$2(),
	captureCrashes: boolean$2(),
	antiBot: _enum$1(["pow", "off"])
});
object$1({
	ok: literal(true),
	id: string$2()
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/revisions.js
var RevisionSchema = string$2().min(1).max(64).describe("The revision the record is stored at. It moves whenever anything stored in it does, a hand edit included. Compare it; never read meaning into it.");
OkSchema.extend({ revision: RevisionSchema.optional().describe("The revision the record is stored at after this write: the one the next write from the same copy names. Absent from a sandbox that keeps none.") });
var STALE_WRITE = "stale";
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/time/zone.js
var isZone = (value) => {
	if (value.startsWith("+") || value.startsWith("-")) return false;
	try {
		return Intl.DateTimeFormat("en", { timeZone: value }).resolvedOptions().timeZone !== "";
	} catch {
		return false;
	}
};
var ZoneSchema = string$2().refine(isZone, { message: "Not a zone name ICU knows, e.g. Europe/Warsaw or UTC." });
string$2().regex(/^\d{4}-\d{2}-\d{2}$/, "A calendar day as YYYY-MM-DD.");
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/automation-events.js
var WorkspaceEventKindSchema = _enum$1([
	"turn.settled",
	"agent.landed",
	"deps.broken",
	"deps.fixed"
]);
object$1({
	event: WorkspaceEventKindSchema,
	agentId: string$2(),
	title: string$2().optional(),
	branch: string$2(),
	outcome: _enum$1([
		"landed",
		"conflict",
		"ready",
		"idle",
		"error"
	]),
	pressed: literal(true).optional(),
	repos: array$1(object$1({
		repo: string$2(),
		from: string$2(),
		dir: string$2()
	})),
	deps: object$1({
		project: string$2(),
		command: string$2(),
		exitCode: number$3(),
		attempt: number$3(),
		logTail: string$2()
	}).optional()
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/watch-sources.js
var UrlWatchSourceSchema = object$1({
	kind: literal("url").describe("One web page."),
	url: string$2().url().describe("The page, http or https."),
	select: string$2().min(1).max(500).optional().describe("A regular expression; what it matches (its first group, if it has one) is what is watched rather than the whole page's text.")
});
var RELEASED_KINDS = /* @__PURE__ */ new Set(["npm", "github-release"]);
var WatchSourceSchema = xor([
	object$1({
		kind: literal("npm").describe("A package on the npm registry."),
		package: string$2().min(1).max(214).describe("The package name, scoped or not, like bun or @scope/name."),
		range: string$2().min(1).max(200).optional().describe("A semver range, like >=1.4.3. Passes once a published version satisfies it. Prereleases count only when the range names one."),
		tag: string$2().min(1).max(100).optional().describe("Which dist-tag to read without a range. Absent means latest.")
	}),
	object$1({
		kind: literal("github-release").describe("The newest release of a public GitHub repository."),
		repo: string$2().regex(/^[\w.-]+\/[\w.-]+$/, "repo must look like owner/name").describe("The repository, as owner/name."),
		prereleases: boolean$2().optional().describe("Count prereleases too. Absent means only full releases.")
	}),
	UrlWatchSourceSchema,
	object$1({ kind: string$2().regex(WATCH_KIND_ID).refine((kind) => !RELEASED_KINDS.has(kind), "npm and github-release keep the shape they were released with").describe("A watch kind an enabled extension declares: `automations kinds` lists them, with their parameters.") }).catchall(union$1([string$2().min(1).max(2e3), boolean$2()])).describe("A watch kind an extension declares, its parameters beside `kind` as the kind's fields name them.")
]);
var WatchKindSchema = WatchKindDeclarationSchema.omit({ capabilities: true }).extend({
	extension: string$2().min(1).describe("The extension that declares and checks it, as publisher.name."),
	enabled: boolean$2().describe("Whether that extension is on. A source of a kind whose extension is off fails its check until it is back.")
});
var WebhookSignatureSchema = object$1({
	scheme: _enum$1([
		"github",
		"linear",
		"sentry",
		"stripe",
		"standard-webhooks"
	]).describe("Which provider's signing scheme the sender uses."),
	secret: string$2().regex(/^[A-Za-z_][A-Za-z0-9_]{0,127}$/).describe("The name of the sandbox secret holding the signing secret the provider showed, like GITHUB_WEBHOOK_SECRET. The value itself is never stored here.")
});
var TriggerSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("schedule").describe("On a clock."),
		cron: string$2().min(1).describe("When, in cron notation."),
		tz: ZoneSchema.optional().describe("Which clock the times in the cron mean, as a zone name like Europe/Warsaw. Leave it out to use the sandbox's own setting, which is what you want unless this one chore belongs to a different place."),
		afterSessions: number$3().int().positive().optional().describe("Fire only once at least this many new sessions have been run since the last wake. A due run short of that is skipped, and says how far off it is.")
	}),
	object$1({
		kind: literal("once").describe("At one moment, and then never again."),
		at: number$3().int().positive().describe("The moment it fires, in milliseconds. An absolute instant, so it means the same thing wherever the sandbox runs.")
	}),
	object$1({
		kind: literal("event").describe("When something calls its webhook."),
		dailyMax: number$3().int().positive().optional().describe("How many webhook calls a day may wake the agent, across every caller. Absent is a modest default rather than unlimited."),
		signature: WebhookSignatureSchema.optional().describe("Require the sender's own signature on every call, on top of the webhook's token, and drop redeliveries of a call already taken. Absent accepts any call that carries the token.")
	}),
	object$1({
		kind: literal("listener").describe("When a message arrives from somewhere outside."),
		provider: string$2().min(1).describe("Which service to listen to."),
		channelId: string$2().min(1).optional().describe("Narrow it to one channel or thread."),
		eventType: string$2().min(1).optional().describe("Narrow it to one kind of event."),
		mentioned: boolean$2().optional().describe("Only when the agent is actually addressed, rather than on everything said in earshot."),
		branch: string$2().min(1).optional().describe("Narrow it to one branch, for the sources that have branches. Absent means every branch of the repositories it matches."),
		allowedOrigins: array$1(string$2()).optional().describe("Which websites may reach the public endpoint, the chat widget's or the bug reporter's. Absent or empty admits nobody."),
		keyFromBrowsers: boolean$2().optional().describe("Let a browser on a site you did not list in with this automation's key, rather than only from a site you listed. Off unless you need it.")
	}),
	object$1({
		kind: literal("workspace").describe("When something happens to the files or the repositories."),
		event: WorkspaceEventKindSchema.describe("Which happening."),
		repo: string$2().min(1).optional().describe("Narrow it to one repository. Absent means any of them.")
	})
]);
var FireOnSchema = _enum$1(["pass", "change"]);
var WatchStateSchema = object$1({
	armedAt: number$3().describe("When it was first checked, in milliseconds."),
	checkedAt: number$3().describe("When it was last checked, in milliseconds."),
	value: string$2().optional().describe("What the last passing check saw, cut to a bound. Absent until one has passed."),
	digest: string$2().optional().describe("sha256 of the whole of what the last passing check saw, before any cut."),
	condition: string$2().optional().describe("Which check this state belongs to: a digest of the guard or source it was recorded for."),
	changedAt: number$3().optional().describe("When what it saw last changed, in milliseconds."),
	firedAt: number$3().optional().describe("When it last set something off, in milliseconds."),
	waiting: string$2().optional().describe("What the last check said when it did not pass: what it is still waiting for.")
});
object$1({ source: WatchSourceSchema.describe("The source to check.") });
object$1({
	pass: boolean$2().describe("Whether the check passes now."),
	saw: string$2().describe("What it saw when it passed, or what it is still waiting for when it did not.")
});
var WebchatConfigSchema = object$1({
	access: _enum$1(["public", "google"]).optional().describe("Who may write to it. Absent means anyone, which is the anonymous support box it looks like."),
	requireName: boolean$2().optional().describe("Ask a visitor for a name first. Cosmetic: the name is typed, so it reaches the model as something a stranger said, never as identity."),
	antiBot: _enum$1(["turnstile", "pow"]).optional().describe("How to keep bots out: a third-party check that needs the site's own keys, or a puzzle the sandbox sets and the widget solves, so a site with no such account still has something. Absent leaves the site allowlist and the rate limit as the whole boundary."),
	turnstileSiteKey: string$2().optional().describe("The public half of those keys, which ships to the visitor's browser."),
	turnstileSecret: string$2().optional().describe("The private half, which the sandbox keeps and the widget never sees."),
	googleClientId: string$2().optional().describe("The site's own sign-in client id. It cannot be ours: a sign-in is only issued to an approved origin, and no single client can list every customer's domain."),
	title: string$2().max(80).optional(),
	greeting: string$2().max(500).optional(),
	accent: string$2().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "accent must be a hex colour, e.g. #e47100").optional(),
	position: _enum$1([
		"top-right",
		"top-left",
		"bottom-right",
		"bottom-left"
	]).optional(),
	dailyMessageMax: number$3().int().positive().optional(),
	conversationMessageMax: number$3().int().positive().optional(),
	sessionTtlMinutes: number$3().int().positive().optional(),
	aiDisclosure: boolean$2().optional().describe("Tell visitors, in the panel, that the replies come from an AI. Absent means on."),
	aiDisclosureText: string$2().max(300).optional().describe("Your own wording for that line. Absent uses the built-in one in the visitor's language.")
});
object$1({
	automationId: string$2(),
	title: string$2(),
	greeting: string$2(),
	accent: string$2(),
	position: _enum$1([
		"top-right",
		"top-left",
		"bottom-right",
		"bottom-left"
	]),
	access: _enum$1(["public", "google"]),
	requireName: boolean$2(),
	antiBot: _enum$1([
		"turnstile",
		"pow",
		"off"
	]),
	turnstileSiteKey: string$2().optional(),
	googleClientId: string$2().optional(),
	aiDisclosure: boolean$2(),
	aiDisclosureText: string$2().optional()
});
object$1({
	salt: string$2(),
	difficulty: number$3().int().positive()
});
object$1({
	conversationId: string$2().min(1).max(200),
	content: string$2().min(1),
	displayName: string$2().max(200).optional(),
	idToken: string$2().optional(),
	turnstileToken: string$2().optional(),
	powNonce: string$2().optional(),
	history: array$1(object$1({
		author: string$2().optional(),
		content: string$2()
	})).max(50).optional()
});
object$1({
	replies: array$1(object$1({
		seq: number$3(),
		at: number$3(),
		text: string$2()
	})),
	cursor: number$3()
});
var SendersSchema = object$1({
	rules: array$1(object$1({
		label: string$2().max(60).optional().describe("What to call these people on screen."),
		ids: array$1(string$2().min(1).max(200)).max(200).optional().describe("Sender ids, as the service names them, never display names."),
		groups: array$1(string$2().min(1).max(200)).max(50).optional().describe("Group ids the service reports on a sender, a Discord role. Only for a source whose messages carry them."),
		actsAs: entryId.optional().describe("Which role their wakes speak as. Absent is no role: the full toolbox, reaching no account."),
		runAs: entryId.optional().describe("Which service their wakes act as, in place of the automation's own. Absent means the automation's own service."),
		requireApproval: boolean$2().optional().describe("Hold their wakes for a person, even when the automation itself does not.")
	}).refine((rule) => (rule.ids?.length ?? 0) + (rule.groups?.length ?? 0) > 0, { message: "a sender rule must name at least one id or group" })).max(50).describe("Walked in order; the first rule naming the sender decides."),
	others: _enum$1([
		"allow",
		"hold",
		"ignore"
	]).describe("What a sender no rule names gets: the automation as configured, a hold for a person, or nothing at all.")
});
var AutomationSchema = object$1({
	id: entryId.describe("The automation's id."),
	trigger: TriggerSchema.describe("What sets it off: a schedule, an event in the workspace, a message arriving from outside, or a webhook."),
	guard: string$2().min(1).optional().describe("A command run before the wake that decides whether there is anything to do. Skipped by the guard is often the most useful thing an automation can report. What it prints when it passes goes with the wake; $AUTOMATION_STATE names a file it may keep between runs, and $AUTOMATION_LAST holds what it printed last time it passed."),
	source: WatchSourceSchema.optional().describe("A ready-made check instead of a guard command: a web page, or a kind an enabled extension declares, like an npm package's version or a GitHub repository's newest release."),
	fireOn: FireOnSchema.optional().describe("Fire on every passing check, or only when what the check saw changed since the last one. Absent means every passing check."),
	until: _enum$1(["first-fire"]).optional().describe("Switch it off the first time it fires, for a watch waiting on one thing. Absent means it keeps firing."),
	expiresAt: number$3().int().positive().optional().describe("When it gives up, in milliseconds. Switched off then, and whoever it was for is told it never fired."),
	target: AutomationTargetSchema.optional().describe("What a passing check sets off: a new agent (the default), an existing conversation, or only a notification to the owner."),
	note: string$2().min(1).max(200).optional().describe("One line on what it watches for, like 'Bun 1.4.3 is published'. Shown in its notifications."),
	prompt: string$2().min(1).describe("What the woken agent is told."),
	webchat: WebchatConfigSchema.optional().describe("Settings for the public chat widget, for an automation that answers visitors."),
	issues: IssuesConfigSchema.optional().describe("Settings for the bug reporter, for an automation that takes crash reports from your own sites and apps."),
	allowedTools: array$1(string$2().min(1)).optional().describe("Narrow the woken turn to these tools. For one driven by an outside message this list is the real boundary, because prompt wording is only advice and an empty toolbox is not."),
	setup: string$2().min(1).max(40).optional().describe("Which rung of the model ladder its new agents run on: `low`, `medium`, `high`, or a rung the owner made on Sandbox ▸ Agent ▸ Jobs. Its models are tried in order there, so a spent account does not stop the job, and editing the rung changes every job on it. Kept with that page's placements, not in this file: a save naming one puts the automation's job there, one naming none leaves it where it is, and a new automation saved with none goes on `medium`. The list answers the rung it is on now, absent while it is on none. Not used to continue a conversation, which runs on its own model, or to only notify."),
	models: array$1(ModelPinSchema).min(1).max(10).optional().describe("Superseded by `setup`. A list of models sent with a save is moved onto a rung of the model ladder: the rung already holding exactly these models, or a new one named after the automation, and the automation runs there."),
	account: string$2().optional().describe("Superseded by the rung's own entries, each of which may name the account that pays for it. Sent beside `models` naming one provider, it is kept on that rung's entries."),
	actsAs: entryId.optional().describe("Which role it speaks as. An unwatched turn naming none reaches no signed-in account at all."),
	runAs: entryId.optional().describe("Which service it acts as: whose authority its wakes use, held to that service's access profile. Absent means the sandbox's owner, limited only by its role."),
	senders: SendersSchema.optional().describe("Who may talk to it, and as whom: rules by sender id or group, each naming the role those people get, plus what everyone else gets. Absent admits everyone the trigger's filters do."),
	safeguardFallback: boolean$2().optional().describe("When the provider's safety classifier stops one of its turns, send that turn again once on the next older model of the same family instead of holding it for a person. Off by default: a flagged turn waits until someone chooses."),
	requireApproval: boolean$2().optional().describe("Hold every fire for a person instead of running it. Only a person can release one of those."),
	holdForSeconds: number$3().optional().describe("Hold each fire this long before running it anyway, which is a delay rather than a decision."),
	chore: boolean$2().optional().describe("This automation is a maintenance job, which is what files it under chores rather than among ordinary automations."),
	group: string$2().min(1).max(40).optional().describe("Which shelf of the Automations panel it is filed on, like 'Marketing' or 'Releases'. Automations naming the same group are listed together. Absent files it under its role, or with the code chores."),
	enabled: boolean$2().describe("Whether it fires at all."),
	quarantined: object$1({
		at: number$3().describe("When the sandbox switched it off, in milliseconds."),
		failures: number$3().int().positive().describe("How many runs in a row had failed.")
	}).optional().describe("Set by the sandbox when it switched this automation off itself after that many failed runs in a row; absent on one switched off by hand. Cleared when it is switched back on. A value sent with a save is ignored."),
	createdBy: string$2().optional().describe("Who made it, as the sandbox recorded it: a member's email, agent:<conversation id> for one an agent proposed and a person approved, or extension:<publisher.name> for one an extension saved with its own token. Its notices (a watch firing or ending, a one-time wake done) go to them. Set by the sandbox; a value sent with a save is ignored. Absent on one made before it was kept, whose notices go to the sandbox's owner and maintainers.")
});
object$1({
	approvals: array$1(object$1({
		id: entryId.describe("This waiting item's own id, which approving and rejecting take."),
		automationId: string$2().describe("Which automation it came from."),
		payload: string$2().optional().describe("What set it off, kept whole so an approved wake carries the same thing it would have had. Absent for one on a schedule, which carries nothing."),
		origin: AgentOriginSchema.optional().describe("Where the message came from, kept alongside the payload so an approved wake appears on the board exactly as an automatic one would have."),
		title: string$2().optional().describe("What the conversation would be called."),
		observed: string$2().optional().describe("What the automation's check saw when it passed, kept so the approved wake is told the same thing."),
		conversationId: string$2().optional().describe("The thread this belongs to, when it has one, so approving continues that conversation rather than opening a new one. Without it, one visitor's chat becomes a card per approved message and an agent that meets them again every turn."),
		sessionId: string$2().optional().describe("The provider session that thread last ran on."),
		thread: string$2().optional().describe("Which inbound thread this belongs to, so the approved run continues that thread's memory rather than a fresh one."),
		actsAs: entryId.optional().describe("Which role the approved run speaks as, decided when it was held."),
		runAs: entryId.optional().describe("Which service the approved run acts as, decided when it was held."),
		createdAt: number$3().describe("When it started waiting, in milliseconds."),
		autoRunAt: number$3().optional().describe("When it goes ahead on its own, in milliseconds, for a hold that is only a delay. Absent for one that genuinely waits on a person, and for one the sandbox did not itself queue, which only a person releases.")
	})).describe("Everything waiting for a yes."),
	unreadable: array$1(string$2()).default([]).describe("Files in the queue this sandbox could not read, by name. Each is a held wake that cannot be released until it is fixed or removed.")
});
object$1({ id: string$2().describe("Which waiting item.") });
var AutomationRunSchema = object$1({
	at: number$3(),
	outcome: _enum$1([
		"completed",
		"skipped",
		"error",
		"interrupted",
		"carried"
	]),
	detail: string$2().optional(),
	conversationId: string$2().optional()
});
object$1({ automations: array$1(AutomationSchema.extend({
	revision: RevisionSchema.optional().describe("The revision it is stored at, runs and checks aside, which a save made from this copy names."),
	runs: array$1(AutomationRunSchema),
	nextRun: number$3().optional(),
	watch: WatchStateSchema.optional().describe("What its check saw last and when, for an automation that checks something before it fires."),
	webhookToken: string$2().optional().describe("What a caller presents at /automations/{id}/fire, for an event automation. Shown to a maintainer or the owner only."),
	ingestKey: string$2().optional().describe("What a client with no website origin presents to a bug intake. Shown to a maintainer or the owner only.")
})) });
object$1({ senders: array$1(object$1({
	id: string$2().describe("The sender id the service vouches for, what a rule stores."),
	name: string$2().describe("What they were called on their last message, for display only."),
	groups: array$1(string$2()).optional().describe("The group ids the service reported on their last message, a Discord role list."),
	firstSeenAt: number$3().describe("When they first reached an automation here, in milliseconds."),
	lastSeenAt: number$3().describe("When they last did, in milliseconds."),
	messages: number$3().describe("How many of their messages reached an automation's filters, admitted or not.")
})).describe("Newest first.") });
object$1({ provider: string$2().min(1).describe("Which listener source.") });
object$1({ id: string$2() });
object$1({
	id: string$2(),
	enabled: boolean$2()
});
var TriggerFieldSchema = object$1({
	label: string$2().min(1),
	placeholder: string$2().min(1),
	hint: string$2().min(1).optional()
});
var TriggerSourceSchema = object$1({
	provider: string$2().min(1),
	label: string$2().min(1),
	logo: string$2().min(1).optional(),
	icon: string$2().min(1).optional(),
	events: array$1(object$1({
		value: string$2().min(1),
		label: string$2().min(1)
	})),
	channel: TriggerFieldSchema,
	branchField: TriggerFieldSchema.optional(),
	sender: TriggerFieldSchema.optional(),
	senderGroup: TriggerFieldSchema.optional(),
	mentionLabel: string$2().min(1).optional(),
	starterPrompt: string$2().min(1).optional(),
	strangers: _enum$1([
		"visitor",
		"report",
		"contact"
	]).optional(),
	unanswered: literal(true).optional(),
	requires: array$1(string$2().min(1)).default([]),
	enabled: boolean$2()
});
var TemplateOfferSchema = _enum$1(["create", "configure"]);
var AutomationTemplateSchema = object$1({
	id: string$2().min(1),
	title: string$2().min(1),
	logo: string$2().min(1).optional(),
	icon: string$2().min(1).optional(),
	requires: array$1(string$2().min(1)).default([]),
	trigger: TriggerSchema,
	guard: string$2().min(1).optional(),
	source: WatchSourceSchema.optional(),
	fireOn: FireOnSchema.optional(),
	until: _enum$1(["first-fire"]).optional(),
	target: AutomationTargetSchema.optional(),
	holdForSeconds: number$3().int().positive().optional(),
	prompt: string$2().min(1),
	note: string$2().min(1).optional(),
	setup: string$2().min(1).optional(),
	description: string$2().min(1).optional(),
	offer: TemplateOfferSchema.optional(),
	chore: boolean$2().optional()
});
object$1({
	sources: array$1(TriggerSourceSchema),
	templates: array$1(AutomationTemplateSchema),
	watchKinds: array$1(WatchKindSchema).optional()
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/device-stacks.js
var StackNameSchema = string$2().regex(/^[a-z0-9][a-z0-9_-]{0,62}$/, "lowercase letters, digits, dash and underscore, starting with a letter or digit, at most 63");
var StackContainerStateSchema = _enum$1([
	"running",
	"restarting",
	"paused",
	"exited",
	"created",
	"dead",
	"removing",
	"unknown"
]);
var StackRestartSchema = _enum$1([
	"no",
	"always",
	"unless-stopped",
	"on-failure"
]);
var StackServiceSchema = object$1({
	service: string$2(),
	container: string$2(),
	image: string$2(),
	state: StackContainerStateSchema,
	status: string$2(),
	health: _enum$1([
		"healthy",
		"unhealthy",
		"starting"
	]).optional(),
	ports: array$1(string$2()).optional(),
	restart: StackRestartSchema.optional(),
	startedAt: string$2().optional(),
	exitCode: number$3().optional(),
	finishedAt: string$2().optional()
});
var StackOwnerSchema = object$1({
	sandbox: string$2(),
	you: boolean$2()
});
var DeviceStackSchema = object$1({
	name: StackNameSchema,
	status: string$2(),
	configFiles: array$1(string$2()),
	workingDir: string$2().optional(),
	managed: boolean$2(),
	owner: StackOwnerSchema.optional(),
	sandbox: boolean$2(),
	services: array$1(StackServiceSchema)
});
object$1({
	root: string$2(),
	stacks: array$1(DeviceStackSchema)
});
var StackOpSchema = _enum$1([
	"up",
	"restart",
	"start",
	"stop",
	"pull"
]);
object$1({ output: string$2() });
var STACK_LOG_TAIL_MAX = 5e3;
object$1({ text: string$2() });
var ServiceNameSchema = string$2().min(1);
var ContainerPathSchema = string$2().max(4096).regex(/^\/[^\0]*$/, "an absolute path inside the container without NUL");
strictObject({
	name: StackNameSchema,
	view: _enum$1([
		"stats",
		"config",
		"files",
		"file",
		"diff"
	]),
	service: ServiceNameSchema.optional(),
	path: ContainerPathSchema.optional()
});
object$1({
	at: number$3(),
	services: array$1(object$1({
		service: string$2(),
		container: string$2(),
		cpuPercent: number$3(),
		memoryBytes: number$3(),
		memoryLimitBytes: number$3().optional(),
		netRxBytes: number$3().optional(),
		netTxBytes: number$3().optional(),
		blockReadBytes: number$3().optional(),
		blockWriteBytes: number$3().optional(),
		pids: number$3().optional()
	}))
});
object$1({
	files: array$1(object$1({
		path: string$2(),
		text: string$2(),
		truncated: boolean$2()
	})),
	env: array$1(object$1({
		path: string$2(),
		names: array$1(string$2())
	}))
});
object$1({
	path: ContainerPathSchema,
	entries: array$1(object$1({
		name: string$2(),
		kind: _enum$1([
			"file",
			"dir",
			"link",
			"other"
		]),
		size: number$3().optional(),
		modifiedAt: number$3().optional(),
		target: string$2().optional()
	})).max(1e3),
	truncated: boolean$2()
});
object$1({
	path: ContainerPathSchema,
	size: number$3(),
	binary: boolean$2(),
	text: string$2().optional(),
	truncated: boolean$2()
});
object$1({
	changes: array$1(object$1({
		kind: _enum$1([
			"added",
			"changed",
			"deleted"
		]),
		path: string$2()
	})).max(2e3),
	truncated: boolean$2()
});
var ComposeFilePathSchema = string$2().min(1).max(300).regex(/^(?!\/)(?!.*(?:^|\/)\.\.(?:\/|$))[A-Za-z0-9._/-]+$/, "a path inside the repository, like docker-compose.yml or deploy/compose.yaml");
var DeviceIdSchema = string$2().min(1);
object$1({ id: DeviceIdSchema }).extend({ name: StackNameSchema }).extend({ service: ServiceNameSchema }).extend({ path: ContainerPathSchema });
object$1({
	id: DeviceIdSchema,
	name: StackNameSchema,
	op: StackOpSchema
});
object$1({
	id: DeviceIdSchema,
	name: StackNameSchema,
	tail: number$2().int().positive().max(STACK_LOG_TAIL_MAX).optional()
});
object$1({
	id: DeviceIdSchema,
	name: StackNameSchema,
	repo: string$2().min(1).max(500),
	composeFile: ComposeFilePathSchema.optional()
});
object$1({
	stack: StackNameSchema,
	path: string$2(),
	commit: string$2(),
	output: string$2()
});
var StackDeployModeSchema = _enum$1(["images", "build"]);
var StackRegistryLoginSchema = object$1({
	host: string$2().min(1).max(253).regex(/^[A-Za-z0-9.-]+(?::\d{1,5})?$/, "a registry host, like ghcr.io or registry.gitlab.com"),
	username: string$2().min(1).max(200),
	password: string$2().min(1).max(1e4)
}).strict();
var StackHookSchema = string$2().min(1).max(4e3);
var StackHooksSchema = object$1({
	preDeploy: StackHookSchema.optional(),
	postDeploy: StackHookSchema.optional()
}).strict();
var StackHealthSchema = object$1({
	timeoutSeconds: number$3().int().min(10).max(600).default(180),
	http: array$1(string$2().url().max(2e3)).max(5).default([])
}).strict();
var StackImagePinsSchema = record$1(string$2().min(1).max(200), string$2().min(1).max(500));
object$1({
	source: string$2().min(1),
	name: StackNameSchema,
	composeFile: ComposeFilePathSchema,
	commit: string$2().regex(/^[0-9a-f]{40,64}$/),
	mode: StackDeployModeSchema.optional(),
	env: string$2().max(262144).optional(),
	registries: array$1(StackRegistryLoginSchema).max(10).optional(),
	hooks: StackHooksSchema.optional(),
	health: StackHealthSchema.optional(),
	pins: StackImagePinsSchema.optional(),
	adopt: boolean$2().optional()
}).strict();
var StackImageDigestsSchema = record$1(string$2(), string$2());
var DeployStackToolResultSchema = object$1({
	path: string$2(),
	output: string$2(),
	digests: StackImageDigestsSchema.optional(),
	envDigest: string$2().optional(),
	healthySeconds: number$3().optional()
});
object$1({
	id: DeviceIdSchema,
	name: StackNameSchema,
	repo: string$2().min(1).max(500),
	commit: string$2().regex(/^[0-9a-f]{7,64}$/).optional(),
	composeFile: ComposeFilePathSchema.optional(),
	mode: StackDeployModeSchema,
	env: record$1(string$2().regex(/^[A-Za-z_][A-Za-z0-9_]{0,127}$/), string$2().max(65536)).optional(),
	registries: array$1(StackRegistryLoginSchema).max(10).optional(),
	hooks: StackHooksSchema.optional(),
	health: StackHealthSchema.optional(),
	pins: StackImagePinsSchema.optional(),
	adopt: boolean$2().optional(),
	reason: string$2().max(200).optional()
}).strict();
DeployStackToolResultSchema.extend({
	stack: StackNameSchema,
	commit: string$2(),
	secretNames: array$1(string$2()),
	secretMarks: record$1(string$2(), string$2())
});
object$1({
	disks: array$1(object$1({
		role: _enum$1(["docker", "stacks"]),
		path: string$2(),
		totalBytes: number$3(),
		freeBytes: number$3()
	})),
	memory: object$1({
		totalBytes: number$3(),
		availableBytes: number$3()
	}),
	load: tuple([
		number$3(),
		number$3(),
		number$3()
	]),
	cpus: number$3()
});
object$1({ id: DeviceIdSchema });
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/stack-grants.js
var StackGrantRefSchema = object$1({
	repo: string$2().min(1).max(500),
	stack: StackNameSchema,
	device: string$2().min(1).max(200)
});
var SecretNameSchema = string$2().regex(/^[A-Za-z0-9_./-]{1,200}$/, "a secret's name as `{{secret:NAME}}` writes it");
object$1({ grants: array$1(StackGrantRefSchema.extend({
	secrets: array$1(string$2()),
	grantedBy: string$2().optional(),
	grantedAt: string$2()
})) });
StackGrantRefSchema.extend({ secrets: array$1(SecretNameSchema).min(1).max(100) }).extend({ why: string$2().max(280).optional() });
var DeployNeedSchema = object$1({
	kind: literal("deploy"),
	repo: string$2().min(1).max(500).describe("The repository that declares the stack, workspace-relative."),
	stack: StackNameSchema.describe("The stack's name."),
	device: string$2().min(1).max(200).describe("The computer it deploys to, by its device card: a grant is for that computer alone."),
	deviceName: string$2().max(200).optional().describe("That computer's name, for the card."),
	secrets: array$1(string$2()).describe("The secret names a yes grants it."),
	ungranted: array$1(string$2()).describe("Those it has not been granted yet, when the card was raised.")
});
var DeployNeedAskSchema = object$1({
	kind: literal("deploy"),
	repo: string$2().min(1).max(500),
	stack: StackNameSchema,
	device: string$2().min(1).max(200),
	secrets: array$1(SecretNameSchema).min(1).max(100)
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/host-power.js
var HostPowerFindingSchema = object$1({
	id: string$2().min(1).describe("Which setting or behaviour (POWER_FINDING), as a string so a newer agent's id still parses."),
	power: _enum$1(["ac", "dc"]).optional().describe("The power source it applies to: ac is mains, dc is battery. Absent where that does not matter."),
	afterSeconds: number$3().int().positive().optional().describe("For a timeout: how long without input before it acts, the shortest across power plans."),
	action: string$2().optional().describe("For the lid: what closing it does now, `sleep`, `hibernate` or `shut-down`."),
	window: object$1({
		fromHour: number$3().int().min(0).max(23),
		toHour: number$3().int().min(0).max(23)
	}).optional().describe("For an update restart: the local hours it may happen in, from `fromHour` up to `toHour` (wrapping past midnight)."),
	plans: array$1(string$2()).optional().describe("Windows: the power plans that hold the value, by name. A vendor may switch between them by itself."),
	fixable: boolean$2().describe("Whether the agent's `power-stay-on` op changes it."),
	command: string$2().optional().describe("Where the agent cannot change it: the command a person runs on that computer."),
	offers: array$1(string$2()).optional().describe("The agent ops other than `power-stay-on` that answer it (POWER_REMEDY), as strings so a newer agent's still parses."),
	pausedUntil: number$3().optional().describe("For an update restart: Windows Update is paused until then (epoch ms), so it restarts nothing before it."),
	restartPending: boolean$2().optional().describe("For an update restart: an update is already installed and waiting for a restart, which a pause may not hold off."),
	comesBack: _enum$1(["sign-in", "boot"]).optional().catch(void 0).describe("For an update restart: what starts this computer's sandboxes again after it, somebody signing in or the computer starting."),
	text: string$2().min(1).describe("What it does now, in the agent's words (English), for a reader with none of its own for this id.")
});
object$1({
	at: number$3().describe("When the settings were read, in epoch ms."),
	utcOffsetMinutes: number$3().int().describe("The computer's local time minus UTC, in minutes, when read: what places a finding's local `window` on another clock."),
	battery: boolean$2().optional().describe("Whether the computer has a battery at all."),
	findings: array$1(HostPowerFindingSchema).describe("Everything its OS would do to stop or delay work left running; empty when nothing would.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/wsl-memory.js
var WslMemoryCapSchema = object$1({
	name: string$2().min(1).describe("The sandbox, as ic lists it."),
	memoryBytes: number$3().positive().describe("Its container's memory cap, in bytes.")
});
var WslMemoryFitSchema = object$1({
	at: number$3().describe("When the agent decided, in epoch ms."),
	windowMs: number$3().positive().describe("How long the readings it decided on span, in ms."),
	readings: number$3().int().positive().describe("How many readings that is."),
	totalBytes: number$3().positive().describe("Windows' physical memory."),
	lowLineBytes: number$3().positive().describe("Windows' low line (hostMemoryLowBytes): under it the host counts as short."),
	underLowShare: number$3().min(0).max(1).describe("The share of the readings in which Windows had less available than its low line."),
	availableMedianBytes: number$3().nonnegative().describe("Windows' available memory, the median of the readings."),
	vmMedianBytes: number$3().nonnegative().describe("The VM's footprint in RAM (vmmemWSL's working set), the median of the readings."),
	outsideBytes: number$3().nonnegative().describe("Windows' own use outside the VM (total - available - the VM's working set) at the high percentile the proposal rests on."),
	configuredGb: number$3().positive().optional().describe("`memory=` as `.wslconfig` sets it now, in GB (WSL reads them as GiB). Absent: not set."),
	proposedGb: number$3().int().positive().describe("The `memory=` the agent proposes, in whole GB."),
	atFloor: boolean$2().describe("The proposal is the floor that still runs one sandbox: less would fit Windows, but nothing would run."),
	capsOver: array$1(WslMemoryCapSchema).optional().describe("Sandboxes on this PC whose container cap is larger than the proposal."),
	text: string$2().min(1).describe("What was measured and what is proposed, in the agent's words (English).")
});
object$1({
	configPath: string$2().min(1).describe("The `.wslconfig` the agent reads and would write."),
	configuredGb: number$3().positive().optional().describe("`memory=` in its `[wsl2]` section, in GB. Absent: not set, so WSL gives the VM half the RAM."),
	fit: WslMemoryFitSchema.optional().describe("Present when the VM is too big for this PC: what was measured and the size proposed.")
});
var WslMemoryNeedSchema = object$1({
	kind: literal("wsl-memory"),
	device: string$2().min(1).describe("The connected PC this sandbox runs on, by its device id (Windows' own side)."),
	configPath: string$2().min(1).describe("The `.wslconfig` a yes writes."),
	fit: WslMemoryFitSchema.describe("What was measured and the size proposed, as read when the card was raised.")
});
var RedirectNeedSchema = object$1({
	kind: literal("redirect"),
	target: string$2().min(1).max(40).describe("The target sandbox's tunnel id."),
	targetName: string$2().max(120).describe("Its name, as the platform gave it."),
	address: string$2().max(400).optional().describe("The target's address, as the platform gave it, which the card finds it by."),
	person: string$2().min(1).max(254).describe("Whose words they are, and the only one who can send them on."),
	words: string$2().max(2e4).describe("The message, exactly as the person sent it here."),
	clipped: boolean$2().optional().describe("The message was longer than the card carries, so only its head goes."),
	attachments: number$3().int().min(0).optional().describe("How many files went with it, which stay here."),
	project: string$2().max(400).optional().describe("The project the target was found by, when it was found by its claim.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/policy/secret-hosts.js
var LABEL = String.raw`[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?`;
var SECRET_HOST_PATTERN_RE = new RegExp(String.raw`^(?:\*\.${LABEL}(?:\.${LABEL})+|${LABEL}(?:\.${LABEL})*)$`);
var secretKey = string$2().regex(/^[A-Za-z_][A-Za-z0-9_]*$/).max(128);
object$1({
	key: secretKey.describe("The name to store it under, which is the name a process will find it by."),
	value: string$2().min(1).describe("The value. It goes straight to your sandbox and never through the platform.")
});
object$1({ keys: array$1(string$2()).describe("The names that exist here. Only the names: the values never leave the sandbox.") });
object$1({ key: secretKey.describe("Which secret, by name.") });
object$1({ value: string$2().describe("The value itself. The only place in this API one is ever returned.") });
var SECRET_IMPORT_MAX = 64e3;
var SecretGroupNameSchema = string$2().trim().min(1).max(60).describe("A group's name, as the Secrets page lists it: a project, a service, a stack (`billing`, `Anthropic`, `intentic-platform`).");
var groupOption = SecretGroupNameSchema.optional().describe("The group the Secrets page lists it under: the project, service or stack it belongs to. Left out, the sandbox works one out.");
object$1({
	key: secretKey.describe("The name to store it under: one nothing here holds yet."),
	value: string$2().min(1).max(SECRET_IMPORT_MAX).describe("The value, as read from the command's input. Stored, never echoed or logged."),
	group: groupOption
});
var SECRET_FORMATS = [
	"hex",
	"base64url",
	"alnum"
];
object$1({
	key: secretKey.describe("The name to store it under: a name nothing here holds yet, since a new value would break whatever uses the old one."),
	bytes: number$3().int().min(16).max(128).default(32).describe("How much randomness, in bytes. 32 unless whatever reads it demands a particular length."),
	format: _enum$1(SECRET_FORMATS).default("hex").describe("How it is spelled: `hex` (0-9, a-f), `base64url` (letters, digits, - and _), or `alnum` (letters and digits only, for readers that refuse symbols)."),
	group: groupOption
}).omit({ group: true }).extend({
	key: secretKey.describe("The secret you set to replace, by name. Whatever checks the old value has to be given the new one."),
	format: _enum$1(SECRET_FORMATS).default("alnum").describe("How it is spelled; letters and digits unless a reader demands otherwise.")
});
object$1({
	key: string$2().describe("The name it is stored under."),
	length: number$3().int().describe("How many characters it is, which a reader's validation may care about."),
	stored: literal("sandbox").describe("Where it was kept: the sandbox's own secret store.")
});
var CredentialGateScopeSchema = _enum$1(["use", "conversation"]).describe("How far one release goes: `use` asks again every single time (one click releases exactly one use), `conversation` covers the rest of this conversation and is forgotten when the daemon restarts.");
var CredentialGateKindSchema = _enum$1(["secret", "capability"]).describe("Whether this gate covers one stored secret, by the name a reference carries, or one whole connected capability, by its id.");
var CredentialLaneSchema = _enum$1([
	"shell",
	"code",
	"browser",
	"session",
	"otp",
	"gateway",
	"ssh",
	"device",
	"desktop",
	"mcp"
]).describe("What the credential was about to be used for: a shell command, a script, typing into a page, mounting a connected account, one one-time code, a request the credential gateway attaches it to, a signature the sandbox's ssh agent makes with a held key, typing into a window or phone app on one of the owner's computers, typing into a window on the sandbox's own desktop, or an argument of a tool call to an MCP server the owner connected.");
object$1({ gates: array$1(object$1({
	subject: string$2().min(1).describe("What is gated: a secret's name, or a connected capability's id."),
	kind: CredentialGateKindSchema,
	approvers: array$1(string$2().min(3)).min(1).describe("Exactly who may release it, by email, from the people on the Access roster. Not a seniority floor: nobody outside this list can release it, the owner included, unless the owner is on it."),
	scope: CredentialGateScopeSchema
})).describe("Every gate in force. Names, subjects and approver addresses only: this answer never carries a credential.") });
object$1({ subject: string$2().min(1).describe("Which gate, by the secret name or capability id it covers.") });
object$1({
	subject: string$2().min(1).describe("What to ask for: the secret's name, or the connected capability's id."),
	why: string$2().max(280).optional().describe("One line on what it is for. The only words on the card that are the agent's."),
	conversationId: string$2().optional().describe("Which conversation to raise the card in. The CLI fills this from the running turn.")
});
object$1({
	granted: literal(true).describe("Always true: a refusal is an error with a sentence, never a `false` here."),
	approvedBy: string$2().describe("Who released it."),
	message: string$2().describe("What the grant means in practice, and what to do next.")
});
var SecretHostSchema = string$2().max(253).regex(SECRET_HOST_PATTERN_RE).describe("One host, `api.github.com`, or every host under a domain, `*.github.com` (which does not include github.com itself). Lowercase, no scheme or port.");
var SecretHostSourceSchema = _enum$1([
	"owner",
	"connector",
	"keyring"
]).describe("Who set it: the owner, the connector the credential belongs to (whose guard is on with its own service's hosts until the owner changes it), or the keyring on the computer that holds the secret, whose list is changed there.");
object$1({ guards: array$1(object$1({
	subject: string$2().min(1).describe("Which secret, by the name its reference carries, or which connected capability, by its id."),
	kind: CredentialGateKindSchema,
	guard: boolean$2().describe("On: a use off the list, or whose destination cannot be read, is the owner's guardrails' to answer (`secrets.newHost`: allowed under Comfort, asked under Secure). Off: it never asks."),
	hosts: array$1(SecretHostSchema).max(64).describe("Where it goes without asking while the guard is on. Empty with the guard on: every use asks. Kept while it is off, for turning it back on."),
	source: SecretHostSourceSchema
})).describe("Every secret whose host guard has been set, or that a connector guards by default. One not listed has its guard off. Names and hosts only, never a value.") });
object$1({
	subject: string$2().min(1).describe("Which secret, by name, or which connected capability, by id."),
	kind: CredentialGateKindSchema.optional().describe("Whether the subject is a secret or a capability. Worked out from the name when absent."),
	guard: boolean$2().describe("Whether a use off the list, or whose destination cannot be read, must ask a person first."),
	hosts: array$1(SecretHostSchema).max(64).describe("The whole new list. Turning the guard on or taking hosts away is open to anybody who may use secrets; turning it off or adding a host is the owner's to approve."),
	conversationId: string$2().optional().describe("Which conversation to ask the owner in, when the change needs them. The CLI fills this from the running turn.")
});
object$1({
	guard: boolean$2().describe("Whether the guard is on now."),
	hosts: array$1(string$2()).describe("Where it goes without asking while the guard is on."),
	approvedBy: string$2().optional().describe("Who approved the change, when it needed the owner's click. Absent when nobody had to.")
});
var CredentialDeliveryModeSchema = _enum$1([
	"gateway",
	"raw",
	"direct",
	"ssh-agent"
]).describe("How the agent gets this connection's credential: `gateway` keeps it in the sandbox's credential gateway, which attaches it to each request the agent sends and checks the rules first; `raw` hands it to the agent because the owner chose that for a tool needing the real value; `direct` hands it over because nothing can use it on the agent's behalf (a database, a mail server, an SSH password); `ssh-agent` keeps an SSH key in the sandbox's ssh agent, which signs for the agent's ssh and never hands the key over.");
var CredentialPolicySchema = object$1({
	subject: string$2().describe("The connection's id."),
	delivery: CredentialDeliveryModeSchema,
	rules: array$1(BrokerRuleSchema).describe("What the credential may do through the gateway, checked in order, the first covering rule deciding; a request none covers is allowed."),
	rulesFrom: _enum$1(["connector", "owner"]).describe("Whose rules these are: the connector's own defaults, or the owner's, which replace them whole.")
});
object$1({
	subject: string$2().describe("The connection's id."),
	delivery: _enum$1(["gateway", "raw"]).optional().describe("Hand the agent the credential itself (`raw`), or keep it in the gateway (`gateway`). Leave it out to keep what is set."),
	rules: array$1(BrokerRuleSchema).nullable().optional().describe("The owner's own rules, replacing the connector's whole; `null` goes back to the connector's. Leave it out to keep what is set.")
});
var SecretProgramsSchema = object$1({
	programs: array$1(KeyringProgramSchema).max(32).describe("Programs, by executable name or whole path, it may be typed into unasked."),
	packages: array$1(KeyringPackageSchema).max(32).describe("Android apps, by package name, it may be typed into unasked."),
	anyField: boolean$2().describe("Whether it may go into a field not marked as a password field without asking."),
	source: _enum$1(["owner", "keyring"]).describe("Who keeps the list: the owner, here, or the keyring on the computer that holds the secret.")
});
var SecretProgramGuardSchema = SecretProgramsSchema.omit({ source: true }).extend({ subject: string$2().min(1).describe("Which secret, by the name its reference carries.") });
object$1({ guards: array$1(SecretProgramGuardSchema).describe("Every sandbox-held secret whose program list has been set. Names and programs only, never a value.") });
SecretProgramGuardSchema.extend({ conversationId: string$2().optional().describe("Which conversation to ask the owner in, when the change needs them. The CLI fills this from the running turn.") });
SecretProgramsSchema.omit({ source: true }).extend({ approvedBy: string$2().optional().describe("Who approved the change, when it needed the owner's click. Absent when nobody had to.") });
object$1({
	key: secretKey.describe("Which secret, by name."),
	device: string$2().min(1).describe("Which computer, by its device card (`rog`, or `rog::wsl:archlinux` for a distro's own keyring)."),
	countdownSeconds: number$3().int().min(0).max(10).default(3).describe("How long to wait before typing, for the cursor to be put in place.")
});
object$1({
	program: string$2().describe("What it was typed into."),
	field: _enum$1(["password", "text"]).describe("Whether the focused field was a password field."),
	asked: boolean$2().describe("Whether the person at the computer was asked.")
});
object$1({ keyrings: array$1(object$1({
	machine: string$2().describe("The computer, by its device card."),
	online: boolean$2().describe("Whether it answers now."),
	locked: boolean$2().optional().describe("Whether its keyring is locked, as last heard. Absent while offline."),
	setUp: boolean$2().optional().describe("Whether its keyring answers with a vault this sandbox trusts, so a value can be kept there. Absent while offline, and from a daemon older than 2026-10-19."),
	version: string$2().optional().describe("The keyring's release, as last heard."),
	pendingInbox: number$3().int().nonnegative().optional().describe("Values sent to be kept there that wait for its next unlock."),
	shared: number$3().int().nonnegative().describe("How many of its entries are shared with this sandbox."),
	sync: object$1({
		fingerprint: string$2().describe("Its sync key's fingerprint, to compare with what the other computer shows when pairing."),
		peers: array$1(string$2()).describe("The computers it is paired with, by device card.")
	}).optional().describe("Its pairing with the owner's other keyrings. Absent while offline or before it was heard.")
})) });
object$1({
	a: string$2().min(1).describe("One computer, by its device card."),
	b: string$2().min(1).describe("The other.")
});
object$1({ fingerprints: object$1({
	a: string$2(),
	b: string$2()
}).describe("Each keyring's sync-key fingerprint, as both prompts showed them.") });
var SecretGroupSchema = object$1({
	key: string$2().describe("The same for every entry in the group, and for no entry outside it: what a list folds and filters on."),
	by: _enum$1([
		"owner",
		"agent",
		"stack",
		"computers",
		"accounts",
		"service",
		"name",
		"connections",
		"other"
	]).describe("Why this entry is in it, which decides how the group is named when it has no name of its own."),
	name: string$2().optional().describe("Its name where the group has one of its own: the name a person or an agent gave, the stack's, the domain the service is at, the name prefix. Absent for the groups a reader's own words name (computers, accounts, connections, other).")
});
var SecretAboutSchema = object$1({
	how: _enum$1([
		"asked",
		"generated",
		"imported",
		"set"
	]).describe("Pasted into an agent's card, made by the sandbox, piped in by an agent, or set on the Secrets page."),
	at: number$3().describe("When, in milliseconds."),
	conversation: string$2().optional().describe("The conversation that asked for it or made it, by id. Absent for one a person set on the page."),
	where: string$2().max(200).optional().describe("How it is used, as the agent said when it asked."),
	link: string$2().optional().describe("Where a person gets one, as the agent said when it asked: where it is rotated, too.")
});
object$1({
	key: string$2().min(1).max(200).describe("Which entry, by its inventory key: a secret's name, or a connection's id."),
	group: SecretGroupNameSchema.optional().describe("The group to list it under. Left out, it goes back to the group the sandbox works out.")
});
object$1({ entries: array$1(object$1({
	key: string$2().describe("What identifies it. Unique across the whole inventory, so several accounts of one provider each get their own entry."),
	kind: _enum$1([
		"env",
		"capability",
		"provider",
		"device"
	]).describe("Where it came from: you set it (or had the sandbox generate it), a connection needs it, it is a model account's credential, or it lives in the keyring on one of your computers and this sandbox holds only a pointer to it."),
	label: string$2().optional().describe("A friendlier name, for entries that have one."),
	status: _enum$1([
		"missing",
		"set",
		"connected"
	]).describe("Whether it exists and, for a connection, whether it is working."),
	storedAt: string$2().describe("Where it actually lives, in words."),
	revealable: boolean$2().describe("Whether its value can be shown at all. Everything except a model account's credential can be."),
	tooShort: array$1(string$2()).optional().describe("Which of its values are too short for the sandbox to hide from the model everywhere, by the name the agent sees each under. They are hidden only right after a word, flag or address that names a secret, and read in full anywhere else. Absent when none are."),
	lastUse: object$1({
		at: number$3().describe("When, in milliseconds."),
		lane: _enum$1([
			"shell",
			"code",
			"browser",
			"gateway",
			"ssh",
			"device",
			"desktop",
			"mcp",
			"deploy"
		]).describe("How it was used: a command, a script, typed into a page, attached by the credential gateway to a request the agent sent, a key the sandbox's ssh agent signed with for the agent, typed into a window or app on one of the owner's computers, typed into a window on the sandbox's desktop, sent in a tool call to an MCP server the owner connected, or rendered by the sandbox into a managed stack's .env or registry login as it deployed it."),
		detail: string$2().optional().describe("Where it went: the start of the command or script, the site, the MCP tool and its server's host, or the stack and the computer it was deployed to. Names and destinations only, never values."),
		approvedBy: string$2().optional().describe("Who released it for that use, when it is gated. Absent when nothing had to be approved.")
	}).optional().describe("The last time an agent actually spent this secret. Absent while it never has been, which most never are."),
	credential: CredentialPolicySchema.omit({ subject: true }).optional().describe("How the agent gets this connection's credential and what it may do with it. Absent on everything but a connected command-line tool or SSH machine."),
	gate: object$1({
		approvers: array$1(string$2()).describe("Who may release it, by email. Nobody else can, whatever their role."),
		scope: CredentialGateScopeSchema
	}).optional().describe("Who has to release this before the agent can use it, and for how long one release lasts. Absent when it is not gated."),
	hosts: object$1({
		guard: boolean$2().describe("Whether a use off the list, or whose destination cannot be read, asks a person first."),
		list: array$1(string$2()).describe("The hosts it goes to unasked while the guard is on, each exact or `*.domain`."),
		source: SecretHostSourceSchema
	}).optional().describe("Its host guard. Absent when none was ever set and no connector sets one: the guard is off."),
	programs: SecretProgramsSchema.optional().describe("Which programs on the owner's computers, and which phone apps, it may be typed into without asking. Absent when none was set: typing it into any window asks first."),
	device: object$1({
		machine: string$2().describe("Which computer's keyring holds it, by its device card."),
		mode: KeyringShareModeSchema,
		online: boolean$2().describe("Whether that computer answers now. Offline, an `each-use` or `while-here` secret cannot be used until it does."),
		locked: boolean$2().optional().describe("Whether the keyring there is locked, as last heard. Absent while the computer is offline."),
		source: KeyringSourceSchema
	}).optional().describe("Where a secret held on one of your computers lives and how it is shared. Present on `device` rows only."),
	group: SecretGroupSchema.optional().describe("The group the Secrets page lists it under, and why. Absent from a sandbox older than groups."),
	about: SecretAboutSchema.optional().describe("How it came to be here. Absent for one stored before the sandbox kept this, or by a door that says nothing.")
})).describe("One entry per secret this sandbox knows about, from every place they live. No values, ever.") });
object$1({ names: array$1(secretKey).min(1).max(200) });
object$1({ marks: record$1(string$2(), string$2()) });
var CardRailSchema = _enum$1(["issuing", "link"]).describe("Which card rail: issuing (a Stripe Issuing virtual card), link (the owner's Link wallet).");
string$2().regex(/^[A-Za-z]{3}$/).transform((code) => code.toLowerCase()).describe("ISO 4217 currency code, e.g. usd, eur, gbp.");
number$3().int().positive().max(99999999);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/events/requests.js
var AskOptionSchema = object$1({
	label: string$2().describe("The choice, in a few words."),
	description: string$2().describe("What picking it means."),
	preview: string$2().optional().describe("Something to look at while deciding: a mock-up, a snippet, a layout.")
});
var AskQuestionSchema = object$1({
	question: string$2().describe("What the agent is asking."),
	header: string$2().describe("A short label for the question."),
	multiSelect: boolean$2().describe("Whether more than one answer can be picked."),
	options: array$1(AskOptionSchema).describe("The choices offered. A free-text answer is always possible as well.")
});
var ProgramAskSchema = object$1({
	text: string$2().describe("What would run."),
	language: _enum$1(["bash", "javascript"]).describe("Which of the two backends it is written for, named as the grammar that colours it."),
	truncated: boolean$2().describe("Whether this is an excerpt of a longer program, so the request can say so instead of ending mid-word. An excerpt always carries the flagged fragment: the beginning, then a window around the fragment, with any skipped middle written into the text as a bracketed count."),
	spans: array$1(object$1({
		start: number$3().int().nonnegative(),
		end: number$3().int().nonnegative()
	})).describe("Which fragments of the text the pattern match fired on: every matched class's, or, under the hard rule, only the class the title names. Offsets into text, in order, never overlapping."),
	cwd: string$2().optional().describe("The folder it would run in, as the call named it. Absent where the call named none, so it runs in the tool's default folder."),
	in: string$2().optional().describe("The environment on that computer it would run in, as the call named it: `wsl` or `wsl:<distro>` on a Windows PC, `windows` from inside a WSL distro. Absent for the computer itself.")
});
var ChildRunSchema = object$1({
	provider: AgentProviderSchema.describe("Which provider serves it."),
	model: string$2().min(1).describe("Which of that provider's models."),
	harness: AgentHarnessSchema.optional().describe("Which agentic loop runs it. Absent is the provider's own."),
	account: string$2().optional().describe("Which of that provider's connected accounts pays for it. Absent is the sandbox's pick when it starts: the one whose allowance renews first among those not nearly out, then the most room."),
	effort: string$2().optional().describe("How hard it thinks, where the model offers a choice. Absent is the model's own default."),
	thinking: boolean$2().optional().describe("Whether it reasons before it answers, where the model offers the choice."),
	fast: boolean$2().optional().describe("Whether it asks for the faster rate, at the higher price.")
});
var ChildMoveSchema = _enum$1([
	"spawn",
	"send",
	"answer"
]);
var ChildAgentAskSchema = ChildRunSchema.extend({
	move: ChildMoveSchema.describe("What the parent asks to do: start a new child, say something to one it started, or answer one's question."),
	child: string$2().optional().describe("The child's id, for one that already exists."),
	task: string$2().optional().describe("What the child is for, in a line."),
	message: string$2().optional().describe("What the parent would say to it: the prompt a described start opens on, the message it sends, or the answers it gives. Clipped for the request, with an ellipsis where it was cut."),
	headings: array$1(string$2()).optional().describe("The section names of the parent's whole words, in order, when they are a document of two sections or more: what the clipped message leaves out still shows by name."),
	on: string$2().optional().describe("Which machine it runs on, when one is named: a runner, or \"here\" for this sandbox."),
	proposed: ChildRunSchema.optional().describe("What the agent asked to start it on, when the owner started it on something else instead. Present only once the request has settled that way.")
});
var PermissionAskSchema = object$1({
	toolName: string$2().describe("Which tool it wants to use."),
	title: string$2().optional().describe("The whole question, as a sentence, exactly as the runtime words it."),
	displayName: string$2().optional().describe("A short phrase for the button, such as read file."),
	description: string$2().optional().describe("More about what it is asking for."),
	call: string$2().optional().describe("The id of the tool call this request is about, where that call stands in the same row. Once allowed, the call is the record of it and the request needs no drawing of its own."),
	reason: string$2().optional().describe("Why it is asking at all: a rule, the current mode, something that looked risky."),
	outside: string$2().optional().describe("What brought outside content into the turn, in the words a person reads, when that alone is why it asks."),
	path: string$2().optional().describe("Which file it concerns, when it concerns one."),
	alwaysLabel: string$2().optional().describe("The wording for an always-allow answer. Present only when there is something an always could actually remember; without it the only answers are once and no."),
	keepLabel: string$2().optional().describe("The wording for a lasting answer the card's own gate keeps beyond this conversation, such as adding a host to a secret's host guard. Present only where there is one; only the owner's pick of it is kept, and anyone else's allows this once."),
	alwaysAsks: literal(true).optional().describe("This request asks every time: an owner's hard rule, a sandbox restart other conversations would feel, or a change only the owner may make. Allow everything in this conversation is not offered on it and never answers it."),
	program: ProgramAskSchema.optional().describe("The program this request is holding, when the request is about one. Present on a command gate's request and absent on every other permission ask."),
	child: ChildAgentAskSchema.optional().describe("The subagent this request would start or reach, and what it runs on. Present on the request to start or reach a subagent and absent on every other permission ask."),
	explain: string$2().optional().describe("One plain sentence saying what the program does and why it is being asked about, where the title says something else. Written by the judge that read your safety policy, never by the agent being gated.")
});
var CapabilityOfferSchema = object$1({
	entry: string$2().describe("Which catalog entry is being asked for."),
	name: string$2().describe("What it is called, as the catalogue titles it rather than as the agent named it."),
	why: string$2().optional().describe("The agent's case for connecting it, and the only words on this request that are the agent's.")
});
var PaymentOfferSchema = object$1({
	url: string$2().describe("What is being paid for."),
	description: string$2().optional().describe("What the endpoint says it is."),
	payTo: string$2().describe("Where the money goes, taken verbatim from the endpoint's own demand."),
	network: string$2().describe("On which network."),
	asset: string$2().describe("In which token."),
	assetName: string$2().describe("That token's name. It is pegged to the dollar, which is what lets every amount here read as dollars."),
	amountUsd: string$2().describe("The exact price. Not a ceiling: this scheme has no ranges, so this is the whole spend."),
	spentTodayUsd: string$2().describe("What has already gone out today."),
	dailyCapUsd: string$2().describe("What may go out in a day."),
	why: string$2().optional().describe("The agent's case for paying, and the only words on this request that are the agent's."),
	host: string$2().optional().describe("The host being paid, as the wallet's lists and the owner's approval name it.")
});
var CardOfferSchema = object$1({
	merchantUrl: string$2().describe("The merchant's page the agent named, shown whole: a lookalike host is how a wrong shop gets paid."),
	merchantHost: string$2().describe("The host the card is bound to: its number goes to a page on this host and nowhere else."),
	rail: CardRailSchema,
	amount: string$2().describe("The amount, in the currency's own decimals."),
	amountMinor: number$3().int().positive().describe("The same amount in minor units, what the approval binds to."),
	currency: string$2().describe("ISO 4217, lowercase."),
	limit: string$2().describe("The most the card may take: the amount plus the platform's buffer for exchange rates and rounding."),
	why: string$2().optional().describe("The agent's case for buying, and the only words on this request that are the agent's.")
});
var CredentialOfferSchema = object$1({
	subject: string$2().describe("Which credential is being asked for."),
	kind: CredentialGateKindSchema,
	lane: CredentialLaneSchema,
	detail: string$2().optional().describe("Where it would go: the start of the command, the site, or what is being mounted. Never a value: the command still reads as a reference at this point."),
	why: string$2().optional().describe("The agent's case for using it, and the only words on this request that are the agent's."),
	approvers: array$1(string$2()).describe("Who may release it. A click from anyone else is refused and leaves the request standing."),
	scope: CredentialGateScopeSchema
});
var AgentCommandSchema = object$1({
	name: string$2().describe("What to type, without the leading slash."),
	description: string$2().describe("What it does."),
	hint: string$2().optional().describe("What its argument should look like, shown after the name."),
	builtin: boolean$2().optional().describe("True for the agent's own built-in command, false for one somebody wrote (a skill, a project or plugin command). Absent when the runtime does not say.")
});
object$1({ agent: AgentProviderSchema.optional().describe("Whose commands to read. Leave it out for Claude.") });
object$1({ commands: array$1(AgentCommandSchema).describe("The shortcut commands, as the provider last published them.") });
var TodoItemSchema = object$1({
	content: string$2().describe("The item, as the agent wrote it."),
	status: _enum$1([
		"pending",
		"in_progress",
		"completed"
	]).describe("Where it is."),
	activeForm: string$2().optional().describe("How to phrase it while it is happening, so a screen can say what the agent is doing rather than what it plans to do.")
});
object$1({
	tokens: number$3().describe("How much the latest request sent, all told."),
	contextWindow: number$3().describe("How much the model can hold. The gap between these two is how close the conversation is to being compacted."),
	cachedAt: number$3().optional().describe("When that request last touched the provider's prompt cache, in milliseconds. The cache's clock runs from here, since a read refreshes it as a write does."),
	cacheTtlMs: number$3().optional().describe("How long that cache entry lives from `cachedAt`, in milliseconds.")
});
var ToolKindSchema = _enum$1([
	"read",
	"edit",
	"delete",
	"move",
	"search",
	"execute",
	"think",
	"fetch",
	"other"
]);
var ToolCallStatusSchema = _enum$1([
	"pending",
	"in_progress",
	"completed",
	"failed",
	"interrupted"
]);
var ToolCallLocationSchema = object$1({
	path: string$2().describe("The file, as a workspace path, whatever directory the tool was run from."),
	line: number$3().optional().describe("Which line, counting from one.")
});
var ToolCallContentSchema = discriminatedUnion("type", [
	object$1({
		type: literal("text").describe("Plain output."),
		text: string$2().describe("What the tool said.")
	}),
	object$1({
		type: literal("diff").describe("A change to a file."),
		path: string$2().describe("Which file, as a workspace path."),
		oldText: string$2().optional().describe("What was there. Absent for a new file, or where the previous contents are not known."),
		newText: string$2().describe("What is there now."),
		truncated: boolean$2().optional().describe("One of the two sides was too large to send whole.")
	}),
	object$1({
		type: literal("image").describe("A picture the tool produced."),
		path: string$2().describe("Where it is, as a workspace path. A path rather than the bytes, because the workspace already serves it, sending it inline would bloat every stored record, and this way the picture stays openable afterwards.")
	})
]);
var RequestDocumentSchema = object$1({
	path: string$2().describe("Where it lives, as a workspace path."),
	title: string$2().describe("What it is called: its opening heading, or its file name."),
	markdown: string$2().describe("The document itself."),
	truncated: boolean$2().optional().describe("It was clipped at the wire cap; the file on disk has more."),
	plan: boolean$2().optional().describe("It is one of the CLI's plan files, written to be approved rather than merely read.")
});
var PageSchema = object$1({
	id: string$2().min(1).describe("The page's own id, which a later `replaces` names to redraw it in place."),
	title: string$2().max(200).describe("What it is, in a few words."),
	path: string$2().min(1).describe("Where the page is stored, as a workspace path."),
	height: number$3().int().min(80).max(2e3).optional().describe("The tallest the agent wants its frame, in pixels; the page scrolls inside it beyond that. Absent, the frame fits the page."),
	measured: number$3().int().positive().optional().describe("The page's height at the chat's column width, as the sandbox's own browser laid it out, so its room is held before it loads."),
	source: string$2().optional().describe("The workspace file the page was built from, when the agent showed a file rather than writing the page inline."),
	revision: number$3().int().nonnegative().optional().describe("How many times the agent redrew this page; each redraw is a new file at a new path."),
	superseded: boolean$2().optional().describe("A later redraw of this page stands further down the conversation, so this one is drawn folded to a line."),
	app: object$1({
		server: string$2().min(1).describe("The connected MCP server whose app it is, by its capability id."),
		tool: string$2().min(1).describe("The tool whose call the app shows.")
	}).optional().describe("Present when the page is an MCP server's own app (an MCP Apps `ui://` resource), shown for one of its tool calls.")
});
var REQUEST_ID = string$2().describe("What to send back when you answer.");
var planRequest = {
	requestId: REQUEST_ID,
	text: string$2().describe("The plan itself."),
	document: RequestDocumentSchema.optional().describe("The write-up this plan refers to, when the plan itself is a pointer to one.")
};
var questionRequest = {
	requestId: REQUEST_ID,
	questions: array$1(AskQuestionSchema).describe("What it wants to know."),
	document: RequestDocumentSchema.optional().describe("The document this turn wrote and is asking about, so the choice can be read beside it.")
};
var permissionRequest = { requestId: REQUEST_ID };
var browserHelpRequest = {
	requestId: string$2(),
	session: string$2(),
	account: string$2(),
	message: string$2()
};
var terminalHelpRequest = {
	requestId: string$2(),
	session: string$2(),
	message: string$2()
};
var pageAskRequest = {
	requestId: REQUEST_ID,
	page: PageSchema.describe("The page to answer on.")
};
var capabilityOfferRequest = {
	requestId: string$2(),
	offer: CapabilityOfferSchema
};
var paymentOfferRequest = {
	requestId: string$2(),
	offer: PaymentOfferSchema
};
var cardOfferRequest = {
	requestId: string$2(),
	offer: CardOfferSchema
};
var credentialOfferRequest = {
	requestId: string$2(),
	offer: CredentialOfferSchema
};
var CapabilityOutcomeSchema = object$1({
	outcome: _enum$1(["connected", "unfinished"]),
	id: string$2().optional()
});
var PaymentReceiptSchema = object$1({
	outcome: _enum$1([
		"paid",
		"failed",
		"uncertain"
	]),
	amountUsd: string$2(),
	transaction: string$2().optional(),
	network: string$2().optional()
});
var CardReceiptSchema = object$1({
	outcome: _enum$1(["issued", "failed"]),
	last4: string$2().optional(),
	reason: string$2().optional()
});
object$1({
	kind: literal("payment_offer"),
	...paymentOfferRequest
}), PaymentReceiptSchema.extend({
	kind: literal("payment_receipt"),
	requestId: string$2()
}), object$1({
	kind: literal("card_offer"),
	...cardOfferRequest
}), CardReceiptSchema.extend({
	kind: literal("card_receipt"),
	requestId: string$2()
});
var CredentialReceiptSchema = object$1({
	outcome: _enum$1(["released", "refused"]),
	approvedBy: string$2().optional()
});
var PlanRequestSchema = object$1({
	kind: literal("plan").describe("The agent has written a plan and is waiting for a yes."),
	...planRequest
});
var QuestionRequestSchema = object$1({
	kind: literal("question").describe("The agent has asked you something and is waiting."),
	...questionRequest
});
var PermissionRequestSchema = PermissionAskSchema.extend({
	kind: literal("permission").describe("The agent wants to use a tool it needs permission for."),
	...permissionRequest
});
var PageAskRequestSchema = object$1({
	kind: literal("page_ask").describe("The agent has shown a page to be answered on and is waiting."),
	...pageAskRequest
});
var PaymentOfferRequestSchema = object$1({
	kind: literal("payment_offer").describe("The agent asks to pay for something."),
	...paymentOfferRequest
});
var CardOfferRequestSchema = object$1({
	kind: literal("card_offer").describe("The agent asks to buy something with a card made for that purchase."),
	...cardOfferRequest
});
var CredentialOfferRequestSchema = object$1({
	kind: literal("credential_offer").describe("The agent asks a named person to release a credential."),
	...credentialOfferRequest
});
discriminatedUnion("kind", [
	PlanRequestSchema,
	QuestionRequestSchema,
	PermissionRequestSchema,
	PageAskRequestSchema
]);
var LinkTermsSchema = object$1({
	actsAs: entryId.optional().describe("The role every task it hands over wears: its accounts, its shelves, its folders, its model. Absent, the task runs with no signed-in account and the full toolbox, as any unattended wake does."),
	runAs: entryId.optional().describe("The service every task it hands over acts as: whose authority it uses, held to that service's access profile. Absent means this sandbox's owner, limited only by the role."),
	approve: boolean$2().describe("Each new task waits for this sandbox's owner to allow it before anything runs. Follow-up messages to a task already allowed do not.").default(false),
	turnsPerHour: number$3().int().min(1).max(120).describe("How many turns its tasks may start in an hour, new tasks and follow-ups alike. Words said into a turn already running are not counted.").default(20)
});
object$1({
	requestId: string$2().min(1).max(100).regex(/^[A-Za-z0-9][A-Za-z0-9_.:-]*$/),
	task: string$2().min(1).max(6e4).describe("The whole task, self-contained: the taking agent sees nothing else."),
	title: string$2().max(80).optional().describe("A one-line name for the conversation it opens."),
	hops: number$3().int().min(0).max(10).default(0).describe("How many sandboxes the task already crossed before this one."),
	tainted: string$2().max(500).optional().describe("What outside content the asking turn had taken in, when it had: the taking turn carries it on."),
	from: object$1({
		conversation: string$2().max(100).optional(),
		title: string$2().max(200).optional()
	}).optional().describe("The asking conversation, for the taking sandbox's own record.")
});
var LinkTaskStateSchema = _enum$1([
	"held",
	"running",
	"blocked",
	"finished",
	"failed",
	"declined",
	"stopped"
]);
var LinkQuestionSchema = object$1({
	requestId: string$2(),
	questions: array$1(AskQuestionSchema)
});
object$1({
	conversationId: string$2(),
	state: LinkTaskStateSchema,
	title: string$2().optional(),
	report: string$2().optional().describe("The last settled turn's closing message, whole."),
	question: LinkQuestionSchema.optional(),
	waitingOn: string$2().optional().describe("What a blocked task waits on when it is not a question the asking agent may answer."),
	error: string$2().optional(),
	version: number$3().int().nonnegative(),
	updatedAt: number$3()
});
object$1({
	message: string$2().min(1).max(6e4),
	messageId: string$2().min(1).max(128).optional(),
	tainted: string$2().max(500).optional()
});
object$1({
	requestId: string$2().min(1),
	answers: record$1(string$2(), array$1(string$2()))
});
var LINK_WRITE_MAX_BYTES = 2e6;
var OperateFromSchema = object$1({
	conversation: string$2().max(100).optional(),
	title: string$2().max(200).optional()
}).optional().describe("The asking conversation, for this sandbox's log of what the contact did.");
var operatePath = string$2().min(1).max(4096).describe("Absolute, or relative to the workspace root.");
object$1({
	command: string$2().min(1).max(6e4),
	cwd: operatePath.optional().describe("Where it runs: absolute, or relative to the workspace root, which is the default."),
	timeoutS: number$3().int().min(1).max(600).default(120),
	waitS: number$3().int().min(0).max(25).default(25).describe("How long this call may be held for the command to end; past it the answer says `running`."),
	from: OperateFromSchema
});
var LinkExecStateSchema = _enum$1([
	"running",
	"exited",
	"timeout",
	"stopped",
	"failed"
]);
object$1({
	id: string$2().describe("The command's id here, to read it again or stop it."),
	state: LinkExecStateSchema,
	exitCode: number$3().int().optional(),
	signal: string$2().optional(),
	stdout: string$2().describe("Its standard output so far, the end kept when it ran long."),
	stderr: string$2(),
	truncated: boolean$2().describe("Whether either stream ran past what is kept, its beginning dropped."),
	error: string$2().optional().describe("Why it could not start, when it could not."),
	cwd: string$2(),
	jailed: boolean$2().describe("Whether it ran inside the jail a person's shell gets here (no history volume), rather than as root."),
	startedAt: number$3(),
	endedAt: number$3().optional()
});
object$1({
	path: operatePath,
	offset: number$3().int().min(1).optional().describe("The line to start from, counting from 1."),
	limit: number$3().int().min(1).max(2e4).optional().describe("How many lines (default 2000)."),
	from: OperateFromSchema
});
object$1({
	path: string$2(),
	kind: _enum$1(["file", "directory"]),
	content: string$2().describe("The lines asked for, or the directory's `ls -la`."),
	bytes: number$3().int().nonnegative().optional().describe("The file's whole size."),
	lines: number$3().int().nonnegative().optional().describe("How many lines the whole file has."),
	binary: boolean$2().optional().describe("The file is not text; `content` is empty."),
	truncated: boolean$2().describe("Whether the file goes on past the lines answered (read on with `offset`), or the answer was cut at its size."),
	jailed: boolean$2()
});
object$1({
	path: operatePath,
	content: string$2().max(LINK_WRITE_MAX_BYTES),
	from: OperateFromSchema
});
object$1({
	path: string$2(),
	bytes: number$3().int().nonnegative(),
	jailed: boolean$2()
});
//#endregion
//#region node_modules/.pnpm/@intentic+constants@1.469.0/node_modules/@intentic/constants/dist/index.js
var STATE_DIR = ".intentic";
`${STATE_DIR}`;
var PUBLIC_DIR = "public";
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/policy/fence-paths.js
var foldPath = (raw) => {
	if (raw.startsWith("/") || /^[A-Za-z]:/.test(raw)) return;
	const segments = [];
	for (const segment of raw.split(/[\\/]/)) {
		if (segment === "" || segment === ".") continue;
		if (segment !== "..") {
			segments.push(segment);
			continue;
		}
		if (segments.pop() === void 0) return;
	}
	return segments.join("/");
};
var pathInsideFolder = (folder, path) => {
	const outer = foldPath(folder);
	const inner = foldPath(path);
	if (outer === void 0 || inner === void 0) return false;
	return outer === "" || inner === outer || inner.startsWith(`${outer}/`);
};
var SANDBOX_PATHS = [STATE_DIR, PUBLIC_DIR];
var isSandboxPath = (path) => SANDBOX_PATHS.some((folder) => pathInsideFolder(folder, path));
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/areas.js
var AreaFolderSchema = string$2().min(1).max(200).refine((raw) => (foldPath(raw) ?? "") !== "", { message: "a folder is workspace-relative and inside the workspace; the workspace root is what naming no area already means" }).refine((raw) => !isSandboxPath(raw), { message: "an area cannot name the sandbox's own configuration or its public outbox" });
var AreaSchema = object$1({
	id: entryId.describe("The area's id, the name a member row points at."),
	label: string$2().max(60).optional().describe("What to call it on screen. Absent falls back to the id, which somebody chose anyway."),
	brief: string$2().max(200).optional().describe("What this part of the workspace is, in one line, so whoever grants it can tell what they are handing over."),
	folders: array$1(AreaFolderSchema).min(1).max(50).describe("The folders it admits, workspace-relative. At least one: an area naming nothing would be a grant with no reader, and the way to grant everything is to name no area at all.")
});
object$1({ areas: array$1(AreaSchema.extend({ revision: RevisionSchema.optional().describe("The revision the area is stored at: a save made from this copy names it. Absent from a sandbox that keeps none.") })).describe("Every named part of the workspace this sandbox grants access in.") });
AreaSchema.extend({ revision: RevisionSchema.optional().describe("The revision of the area this save was made from (`areas.list`). When the area has moved since, nothing is written and the refusal carries it as it now stands. Leave it out to write the area whatever it holds, as a save always did.") });
object$1({
	reason: literal(STALE_WRITE),
	current: AreaSchema.extend({ revision: RevisionSchema }).optional().describe("The area as it is stored now, at its revision: move the change onto it and save again. Absent when the area has been removed since.")
});
object$1({ id: entryId.describe("Which area.") });
var S2sFilesGrantSchema = object$1({
	folders: array$1(AreaFolderSchema).min(1).max(50).describe("The folders shared, workspace-relative. Never the whole workspace: naming them is the grant. A person-scoped contact reaches only what of them its person's own areas here hold."),
	write: boolean$2().default(false).describe("Whether the contact may change files in those folders too; a person-scoped one still only where its person may edit here.")
}).describe("Folders this sandbox shares with the contact: listed, read, searched, and with `write` changed, by call.");
var S2S_FILES_LIST_MAX = 2e4;
var S2S_FILES_BYTES_MAX = 6291456;
var BASE64_MAX_CHARS = Math.ceil(S2S_FILES_BYTES_MAX / 3) * 4;
var S2sFileSha256Schema = string$2().regex(/^[0-9a-f]{64}$/u).describe("SHA-256 of the file's bytes in lowercase hex, as `sha256sum` prints it.");
var S2sFilePathSchema = string$2().min(1).max(1024).describe("A file, workspace-relative, with forward slashes.");
var fileData = string$2().max(BASE64_MAX_CHARS).describe("The bytes, base64.");
object$1({});
var S2sFileEntrySchema = object$1({
	path: S2sFilePathSchema,
	size: number$3().int().nonnegative(),
	sha256: S2sFileSha256Schema
});
object$1({
	folders: array$1(string$2()).describe("What the contact may read here now: the grant's folders, held to its person's areas."),
	writable: array$1(string$2()).describe("Where it may change files now: empty when the grant is read-only or its person edits nothing here."),
	files: array$1(S2sFileEntrySchema).max(S2S_FILES_LIST_MAX).describe("Each file under those folders, by path."),
	truncated: boolean$2().describe("The folders hold more files than one listing carries: the list stops there.")
});
object$1({ reads: array$1(object$1({
	path: S2sFilePathSchema,
	offset: number$3().int().nonnegative().optional().describe("Where to start, in bytes; absent, at the start."),
	length: number$3().int().min(1).max(S2S_FILES_BYTES_MAX).optional().describe("How many bytes at most; absent, the rest.")
})).min(1).max(200) });
object$1({ files: array$1(discriminatedUnion("present", [object$1({
	path: S2sFilePathSchema,
	present: literal(false)
}), object$1({
	path: S2sFilePathSchema,
	present: literal(true),
	size: number$3().int().nonnegative().describe("The whole file's size."),
	sha256: S2sFileSha256Schema.describe("The whole file's, as it stood when this part was read: a reader assembling parts checks the result against it."),
	offset: number$3().int().nonnegative(),
	data: fileData
})])).describe("The reads in the order asked, as many as fit in one answer (S2S_FILES_BYTES_MAX): fewer than asked, or a part shorter than asked, and the caller asks again from where it stopped.") });
object$1({
	query: string$2().min(2).max(512).describe("Plain words or a pattern."),
	folder: string$2().max(512).optional().describe("Only inside this folder, workspace-relative."),
	literal: boolean$2().optional(),
	word: boolean$2().optional(),
	caseSensitive: boolean$2().optional(),
	include: string$2().max(512).optional().describe("Files to include: comma-separated globs, a leading ! excludes."),
	after: string$2().max(400).optional().describe("The cursor a previous page answered.")
});
var S2sFileEditSchema = object$1({
	old: string$2().min(1).describe("Text the file holds now, exactly once unless `all`."),
	new: string$2().describe("What it becomes."),
	all: boolean$2().optional().describe("Replace every occurrence rather than the one.")
});
object$1({
	changes: array$1(discriminatedUnion("op", [
		object$1({
			op: literal("create"),
			path: S2sFilePathSchema,
			data: fileData
		}).describe("A new file; refused when one is there."),
		object$1({
			op: literal("replace"),
			path: S2sFilePathSchema,
			base: S2sFileSha256Schema,
			data: fileData
		}).describe("The whole file, replaced; refused unless it still holds `base`."),
		object$1({
			op: literal("edit"),
			path: S2sFilePathSchema,
			edits: array$1(S2sFileEditSchema).min(1).max(50)
		}).describe("Text edits applied in order to what the file holds now; refused when one does not find its text."),
		object$1({
			op: literal("delete"),
			path: S2sFilePathSchema,
			base: S2sFileSha256Schema
		}).describe("The file removed into the sharing sandbox's trash; refused unless it still holds `base`.")
	])).min(1).max(100).describe("Each file once."),
	note: string$2().max(500).optional().describe("Why, in a line: kept with the change in the sharing sandbox's audit trail.")
});
var S2sFileConflictSchema = object$1({
	path: S2sFilePathSchema,
	reason: _enum$1([
		"exists",
		"missing",
		"changed",
		"not-text",
		"edit-missing",
		"edit-ambiguous"
	]).describe("exists: a create found a file there. missing: no file to change. changed: it no longer holds the base. not-text: an edit met bytes that are not UTF-8. edit-missing: an edit's text is not in it. edit-ambiguous: an edit's text is in it more than once and `all` was not asked."),
	sha256: S2sFileSha256Schema.optional().describe("What the file holds now, when there is one."),
	edit: number$3().int().nonnegative().optional().describe("Which of its edits, from 0, for an edit that did not apply.")
});
discriminatedUnion("written", [object$1({
	written: literal(true),
	files: array$1(object$1({
		path: S2sFilePathSchema,
		sha256: S2sFileSha256Schema.nullable().describe("What it holds now; null once deleted.")
	}))
}), object$1({
	written: literal(false),
	conflicts: array$1(S2sFileConflictSchema).min(1).describe("Why nothing was written: every change is checked before any is made.")
})]);
object$1({
	state: _enum$1([
		"syncing",
		"synced",
		"unreachable",
		"refused",
		"too-large",
		"held-back",
		"failed"
	]).describe("syncing: catching up now. synced: as the sharing sandbox last listed it. unreachable: that sandbox did not answer; the mirror stays as it was. refused: that sandbox no longer lets this one read them (the grant or its person's access there changed), so the mirror was removed. too-large: it shares more files or bytes than a mirror holds; the mirror stays as it was, and search_files still reaches everything. held-back: the files are one person's to read and that person does not own this sandbox, so they are not copied where others here could read them; search_files and read_files still reach them for that person's turns. failed: this side could not keep the mirror (its folder, its disk, an answer it could not use); the mirror stays as it was."),
	dir: string$2().optional().describe("Where the mirror is, workspace-relative (refs/mirrors/<name>); absent while none is kept."),
	files: number$3().int().nonnegative(),
	bytes: number$3().int().nonnegative(),
	syncedAt: number$3().int().optional().describe("When it last matched the sharing sandbox, in epoch milliseconds."),
	error: string$2().max(500).optional().describe("Why it is not synced, in words."),
	reverted: number$3().int().nonnegative().optional().describe("Files changed inside the mirror that its last sync put back as the sharing sandbox holds them; each changed copy went to the trash.")
});
var S2S_NOTE_MAX = 1e3;
var S2sRefSchema = string$2().min(1).max(100).regex(/^[A-Za-z0-9][A-Za-z0-9_.:-]*$/u);
var S2sBase64UrlSchema = string$2().regex(/^[A-Za-z0-9_-]*$/u, "base64url, without padding");
var S2sFingerprintSchema = string$2().regex(/^isk[12]:[a-z2-7]{52}$/u).describe("A key set's fingerprint: `isk2:` (s2s/2) or `isk1:` (s2s/1) and the base32 of the SHA-256 over its canonical public keys. What a person compares and a contact pins.");
var S2sFingerprintV1Schema = string$2().regex(/^isk1:[a-z2-7]{52}$/u).describe("A key set's fingerprint: `isk1:` and the base32 of the SHA-256 over its canonical public keys. What a person compares and a contact pins.");
var S2sFingerprintV2Schema = string$2().regex(/^isk2:[a-z2-7]{52}$/u).describe("An s2s/2 key set's fingerprint: `isk2:` and the base32 of the SHA-256 over its canonical public keys.");
var S2sRecoveryFingerprintSchema = string$2().regex(/^isr[12]:[a-z2-7]{52}$/u).describe("A recovery key's fingerprint: `isr2:` (hsig-root/1) or `isr1:` (s2s/1) and the base32 of the SHA-256 over its canonical public signing keys.");
var S2sRecoveryFingerprintV1Schema = string$2().regex(/^isr1:[a-z2-7]{52}$/u).describe("A recovery key's fingerprint: `isr1:` and the base32 of the SHA-256 over its canonical public signing keys.");
var S2sRecoveryFingerprintV2Schema = string$2().regex(/^isr2:[a-z2-7]{52}$/u).describe("An s2s/2 recovery key's fingerprint: `isr2:` and the base32 of the SHA-256 over its canonical public key.");
var S2sSigningKeysSchema = object$1({
	ed25519: S2sBase64UrlSchema.describe("Ed25519 public key, 32 bytes."),
	mldsa65: S2sBase64UrlSchema.describe("ML-DSA-65 public key, 1952 bytes.")
});
var S2sPublicKeysSchema = S2sSigningKeysSchema.extend({
	x25519: S2sBase64UrlSchema.describe("X25519 public key, 32 bytes."),
	mlkem768: S2sBase64UrlSchema.describe("ML-KEM-768 encapsulation key, 1184 bytes.")
});
var HybridSigSchema = object$1({
	ed25519: S2sBase64UrlSchema.describe("Ed25519 signature, 64 bytes."),
	mldsa65: S2sBase64UrlSchema.describe("ML-DSA-65 signature, 3309 bytes.")
}).describe("A hybrid signature: Ed25519 and ML-DSA-65 over the same bytes. Either alone verifies nothing.");
var S2sPublicKeysV2Schema = object$1({ hsig: S2sBase64UrlSchema.describe("hsig/1 public key: Ed25519's then ML-DSA-87's, 2624 bytes.") }).extend({ hkem: S2sBase64UrlSchema.describe("hkem/1 public key: X25519's then ML-KEM-1024's, 1600 bytes.") });
var S2sRecoveryKeysV2Schema = object$1({ hsigRoot: S2sBase64UrlSchema.describe("hsig-root/1 public key: Ed25519's then SLH-DSA-SHA2-256s's, 96 bytes.") });
var S2sSigV2Schema = object$1({ hsig: S2sBase64UrlSchema.describe("Ed25519's signature then ML-DSA-87's, 4691 bytes.") }).describe("An hsig/1 signature: Ed25519 and ML-DSA-87 over the same bytes. Either alone verifies nothing.");
var S2sRootSigSchema = object$1({ hsigRoot: S2sBase64UrlSchema.describe("Ed25519's signature then SLH-DSA-SHA2-256s's, 29856 bytes.") }).describe("An hsig-root/1 signature: Ed25519 and SLH-DSA-SHA2-256s over the same bytes, made by an s2s/2 recovery key.");
union$1([S2sSigV2Schema, HybridSigSchema]).describe("A sandbox's signature: hsig/1 (s2s/2), or a hybrid one made under s2s/1.");
var HOSTNAME = String.raw`(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?`;
var S2sDomainSchema = string$2().max(253).regex(new RegExp(`^${HOSTNAME}$`, "u")).describe("An own domain, lowercase, no port: what a TXT record under `_intentic.<domain>` vouches for.");
var S2sAddressSchema = string$2().max(259).regex(new RegExp(`^(?:${HOSTNAME}|localhost)(?::[0-9]{1,5})?$`, "u")).describe("Where a sandbox is reached: its host (`<id>.<zone>`) or an own domain, lowercase. Never who it is: that is its key.");
var vouchedAt = number$3().int().nonnegative().describe("When the vouch was made, in epoch milliseconds.");
var vouchSig = HybridSigSchema.describe("The voucher's signature over the canonical `{ sandbox, successor, by, fingerprint, at }`.");
var S2sIdentityPrevSchema = discriminatedUnion("by", [object$1({
	by: literal("key"),
	fingerprint: S2sFingerprintV1Schema.describe("The previous key set's fingerprint."),
	keys: S2sPublicKeysSchema.describe("The previous key set's public keys, which the fingerprint is over."),
	at: vouchedAt,
	sig: vouchSig
}), object$1({
	by: literal("recovery"),
	fingerprint: S2sRecoveryFingerprintV1Schema.describe("The recovery key's fingerprint, as the earlier document published it."),
	keys: S2sSigningKeysSchema.describe("The recovery key's public signing keys, which the fingerprint is over."),
	at: vouchedAt,
	sig: vouchSig
})]);
var vouchV2Sig = S2sSigV2Schema.describe("The previous key set's hsig/1 signature over the canonical `{ sandbox, successor, by, fingerprint, at }`.");
var S2sIdentityPrevV2Schema = union$1([
	object$1({
		by: literal("key"),
		fingerprint: S2sFingerprintV2Schema.describe("The previous key set's fingerprint."),
		keys: S2sPublicKeysV2Schema.describe("The previous key set's public keys, which the fingerprint is over."),
		at: vouchedAt,
		sig: vouchV2Sig
	}),
	object$1({
		by: literal("recovery"),
		fingerprint: S2sRecoveryFingerprintV2Schema.describe("The recovery key's fingerprint, as the earlier document published it."),
		keys: S2sRecoveryKeysV2Schema.describe("The recovery key's public key, which the fingerprint is over."),
		at: vouchedAt,
		sig: S2sRootSigSchema.describe("The recovery key's hsig-root/1 signature over the canonical `{ sandbox, successor, by, fingerprint, at }`.")
	}),
	...S2sIdentityPrevSchema.options
]);
var utf8Length = (text) => new TextEncoder().encode(text).length;
var S2sClaimsSchema = record$1(string$2().regex(/^[a-z][A-Za-z0-9_-]{0,39}$/u).describe("A claim's name: a lowercase letter, then up to 39 letters, digits, `_` or `-` (S2S_WELL_KNOWN_CLAIMS)."), union$1([
	string$2().max(120),
	number$3(),
	boolean$2()
])).refine((claims) => Object.keys(claims).length <= 12, `at most 12 claims`).refine((claims) => utf8Length(JSON.stringify(claims)) <= 768, `at most 768 bytes of claims`).describe("What the issuer says of the subject, by name: a word, a number or a yes/no each.");
var attestedSandbox = {
	sandbox: string$2().min(1).max(100).describe("Its sandbox id, as its own document names it."),
	address: S2sAddressSchema.describe("Where it was reached: its host or an own domain."),
	fingerprint: S2sFingerprintV1Schema.describe("Its key set's fingerprint when the attestation was made.")
};
var attestedAt = {
	issuedAt: number$3().int().nonnegative().describe("When it was made, in epoch milliseconds."),
	validUntil: number$3().int().nonnegative().describe("When it lapses, in epoch milliseconds: at most a year after `issuedAt`.")
};
var S2sAttestationSubjectSchema = looseObject(attestedSandbox).describe("The sandbox it is about.");
var S2sAttestationIssuerSchema = looseObject({
	...attestedSandbox,
	keys: S2sPublicKeysSchema.loose().describe("The issuer's public keys, which its fingerprint is over."),
	name: string$2().max(120).optional().describe("The issuer's display name, as its document gave it.")
}).describe("The sandbox that vouches, with the keys its signature verifies under.");
var vouchFields = {
	v: literal(1),
	type: literal("sandbox-vouch"),
	issuer: S2sAttestationIssuerSchema,
	subject: S2sAttestationSubjectSchema,
	claims: S2sClaimsSchema,
	...attestedAt,
	sig: HybridSigSchema.loose().describe("The issuer's signature over the canonical attestation without `sig`, signed for `attestation`.")
};
var S2sSandboxVouchSchema = looseObject(vouchFields).describe("Another sandbox's signed word about this one: who vouched, about which key, for what, until when.");
var S2sAttestationSubjectV2Schema = looseObject({
	...attestedSandbox,
	fingerprint: S2sFingerprintSchema.describe("Its key set's fingerprint when the attestation was made.")
}).describe("The sandbox it is about.");
var S2sAttestationIssuerV2Schema = looseObject({
	...attestedSandbox,
	fingerprint: S2sFingerprintV2Schema.describe("Its key set's fingerprint when the attestation was made."),
	keys: S2sPublicKeysV2Schema.loose().describe("The issuer's public keys, which its fingerprint is over."),
	name: string$2().max(120).optional().describe("The issuer's display name, as its document gave it.")
}).describe("The sandbox that vouches, with the keys its signature verifies under.");
var S2sAttestationSchema = union$1([
	looseObject({
		...vouchFields,
		v: literal(2),
		issuer: S2sAttestationIssuerV2Schema,
		subject: S2sAttestationSubjectV2Schema,
		sig: S2sSigV2Schema.loose().describe("The issuer's hsig/1 signature over the canonical attestation without `sig`, signed for `attestation`.")
	}).describe("Another sandbox's signed word about this one, under s2s/2: who vouched, about which key, for what, until when."),
	S2sSandboxVouchSchema,
	looseObject({
		v: literal(1),
		type: literal("eudi-pid"),
		format: _enum$1(["dc+sd-jwt", "mso_mdoc"]).describe("The credential's format, as OpenID for Verifiable Presentations names it."),
		presentation: string$2().min(1).max(8192).describe("The wallet's presentation, as it gave it."),
		subject: S2sAttestationSubjectSchema,
		...attestedAt
	}).describe("Reserved: a person identification credential from an EU digital identity wallet. Parsed, never verified yet."),
	looseObject({ type: string$2().min(1).max(64) }).describe("An attestation this build cannot read (a later type, or a known one it cannot parse), kept whole so the document carrying it still verifies.")
]);
var identityFields = {
	v: literal(1),
	sandbox: string$2().min(1).max(100).describe("The sandbox's own id."),
	name: string$2().max(120).describe("Its display name."),
	host: S2sAddressSchema.describe("Its current host, where /s2s/* answers."),
	domains: array$1(S2sDomainSchema).max(16).describe("The own domains it verified (each with a matching TXT record), sorted."),
	keys: S2sPublicKeysSchema,
	fingerprint: S2sFingerprintV1Schema,
	recovery: S2sRecoveryFingerprintV1Schema.optional().describe("Its recovery key's fingerprint, when it made one."),
	protocols: array$1(string$2().min(1).max(40)).min(1).max(16).describe("The protocols it speaks: `s2s/1`."),
	issuedAt: number$3().int().nonnegative().describe("When this document was signed, in epoch milliseconds."),
	prev: S2sIdentityPrevSchema.optional(),
	attestations: array$1(S2sAttestationSchema).max(16).optional().describe("What other sandboxes signed about this one, as it chose to publish them; absent when none. Each reader decides which issuers it trusts."),
	sig: HybridSigSchema.describe("Its own key set's signature over the canonical document without `sig`.")
};
var identityV2Fields = {
	...identityFields,
	v: literal(2),
	keys: S2sPublicKeysV2Schema,
	fingerprint: S2sFingerprintV2Schema,
	recovery: S2sRecoveryFingerprintSchema.optional().describe("Its recovery key's fingerprint, when it made one."),
	protocols: array$1(string$2().min(1).max(40)).min(1).max(16).describe("The protocols it speaks: `s2s/2`."),
	prev: S2sIdentityPrevV2Schema.optional(),
	sig: S2sSigV2Schema.describe("Its own key set's hsig/1 signature over the canonical document without `sig`.")
};
var SandboxIdentityV1Schema = looseObject(identityFields).describe("A sandbox's signed public identity under s2s/1: who it is, where, and the keys every message to and from it used.");
discriminatedUnion("v", [looseObject(identityV2Fields).describe("A sandbox's signed public identity under s2s/2: who it is, where, and the keys every message to and from it uses."), SandboxIdentityV1Schema]).describe("A sandbox's signed public identity: who it is, where, and the keys every message to and from it uses.");
object$1({
	fingerprint: S2sFingerprintSchema,
	host: S2sAddressSchema
});
var S2sTaskGrantSchema = LinkTermsSchema.describe("Tasks the contact may hand this sandbox: the role they wear (`actsAs`), whose authority they use (`runAs`), whether each waits for the owner, and how many turns an hour.");
_enum$1([
	"message",
	"report",
	"task",
	"records",
	"operate",
	"wake",
	"files"
]);
var S2sGrantsSchema = object$1({
	message: boolean$2().default(true).describe("Send messages here. On by default once accepted."),
	report: boolean$2().default(false).describe("Report problems into this sandbox's issues inbox."),
	task: S2sTaskGrantSchema.optional().describe("Hand this sandbox tasks, under these terms; absent, none."),
	records: boolean$2().default(false).describe("Read this sandbox's records (its conversations, logs and diagnostics) by call, read-only."),
	operate: boolean$2().default(false).describe("Run commands and read and write files here as the owner's own terminal does. Sandbox-scoped contacts only."),
	wake: boolean$2().default(false).describe("Hold this sandbox's wake secret, so a message to it starts it when it sleeps."),
	files: S2sFilesGrantSchema.optional().describe("Read, search and with `write` change files in these folders, by call; absent, none.")
}).describe("What this sandbox lets a contact do here.");
object$1({
	message: boolean$2().optional(),
	report: boolean$2().optional(),
	task: S2sTaskGrantSchema.nullable().optional(),
	records: boolean$2().optional(),
	operate: boolean$2().optional(),
	wake: boolean$2().optional(),
	files: S2sFilesGrantSchema.nullable().optional()
});
var S2sPersonSchema = string$2().min(3).max(254).describe("A person, by the email this sandbox knows them by.");
discriminatedUnion("kind", [object$1({ kind: literal("sandbox") }), object$1({
	kind: literal("person"),
	person: S2sPersonSchema
})]).describe("Who speaks over the contact: the sandbox as itself (made by its owner or a maintainer), or one person's route between two sandboxes they are in (made by their own press, used only for them, held to their floor on the receiving side).");
_enum$1([
	"pending-out",
	"pending-in",
	"accepted",
	"key-changed",
	"blocked"
]).describe("pending-out: asked, waiting for their accept. pending-in: they asked, waiting for a person here. accepted: traffic flows. key-changed: another key, with no proof, answers where they were last found; that key is held, and nothing goes to them, until a person presses Trust new key or their own pinned key is heard from again. blocked: refused, and nothing they send is kept.");
object$1({
	kind: _enum$1([
		"rotated",
		"recovered",
		"rekeyed-by-domain",
		"moved",
		"removed"
	]).describe("rotated: a new key signed by the pinned one. recovered: a new key signed by the pinned recovery key. rekeyed-by-domain: a new key with no proof but its domain's TXT record (a warning; none since 2026-12-22, when a domain stopped vouching for a key). moved: a new address, proven by the pinned key. removed: they removed this sandbox as a contact."),
	at: number$3().int().describe("When it was noticed, in epoch milliseconds."),
	from: string$2().max(260).optional().describe("What it was before: the earlier fingerprint, or the earlier address."),
	to: string$2().max(260).optional().describe("What it is now."),
	seen: boolean$2().default(false).describe("A person has read it.")
});
_enum$1([
	"request",
	"paired",
	"link-upgrade",
	"pairing-upgrade",
	"report-bootstrap"
]).describe("How it was made: a handshake request (either side), an editor pairing, or a first report's introduction; `link-upgrade` and `pairing-upgrade`, a link or a route pairing from before contacts that became one (none since 2026-12-22).");
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/contact-need.js
var ContactNeedSchema = object$1({
	kind: literal("contact"),
	address: S2sAddressSchema.describe("The sandbox to add, or the one whose request to accept."),
	action: _enum$1(["add", "accept"]),
	contactId: S2sRefSchema.optional().describe("The waiting request's contact, for an accept."),
	grants: S2sGrantsSchema.describe("What this sandbox would let it do here."),
	note: string$2().max(S2S_NOTE_MAX).optional().describe("The note the request carries, for an add.")
});
var ContactNeedAskSchema = object$1({
	kind: literal("contact"),
	action: _enum$1(["add", "accept"]),
	address: string$2().trim().min(1).max(300).optional().describe("The sandbox to add, as the agent has it."),
	contactId: S2sRefSchema.optional().describe("The waiting request to accept."),
	grants: S2sGrantsSchema.prefault({}).describe("What it proposes the contact may do here; messages only when left out."),
	note: string$2().max(S2S_NOTE_MAX).optional()
});
var ContactPairNeedSchema = object$1({
	kind: literal("contact-pair"),
	sandbox: string$2().trim().min(1).max(300).describe("The owner's name for the one of their sandboxes to make a contact.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/phone-rules.js
var minutesOfDay = string$2().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "a time of day, like 21:30");
var packageName = string$2().min(1).max(255);
var PhoneAppsSchema = union$1([strictObject({ only: array$1(packageName).min(1).max(200).describe("Package names, like com.android.chrome.") }), strictObject({ except: array$1(packageName).max(200).describe("Every app but these. Empty is every app.") })]);
var days = array$1(number$3().int().min(0).max(6)).min(1).max(7).optional().describe("The days it holds, 0 for Sunday. Absent is every day.");
var PhoneActSchema = _enum$1([
	"stop",
	"remind",
	"report"
]);
var ruleBase = {
	id: string$2().regex(/^[a-z0-9][a-z0-9:_-]{0,63}$/),
	name: string$2().min(1).max(80).optional().describe("What a person calls it. Absent, the rule's own sentence is its name."),
	enabled: boolean$2().default(true),
	apps: PhoneAppsSchema,
	act: PhoneActSchema.default("stop")
};
var PhoneRuleSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("block").describe("Closed, always."),
		...ruleBase
	}),
	object$1({
		kind: literal("hours").describe("Closed between two times."),
		...ruleBase,
		from: minutesOfDay,
		to: minutesOfDay,
		days
	}),
	object$1({
		kind: literal("limit").describe("So many minutes a day, all its apps together."),
		...ruleBase,
		minutes: number$3().int().min(1).max(1440),
		days
	}),
	object$1({
		kind: literal("streak").describe("So many minutes of scrolling without a break."),
		...ruleBase,
		minutes: number$3().int().min(1).max(240),
		rest: number$3().int().min(1).max(240).default(15).describe("How long `stop` keeps its apps closed once met, in minutes.")
	})
]);
var rulesList = array$1(PhoneRuleSchema).max(60).refine((rules) => new Set(rules.map((rule) => rule.id)).size === rules.length, "two rules share an id");
var PhoneExceptionSchema = object$1({
	id: string$2().min(1).max(64),
	rule: string$2().min(1).max(64),
	from: number$3().int(),
	until: number$3().int(),
	by: _enum$1(["manager", "agent"]).describe("Who gave it: a person who manages the phone, or the agent (or the phone's own request) within the manager's bounds."),
	why: string$2().max(300).optional()
});
var PhoneInsteadSchema = union$1([strictObject({
	label: string$2().min(1).max(60).describe("The button's words."),
	url: url({ protocol: /^https$/ }).max(2e3).describe("The https address it opens.")
}), strictObject({
	label: string$2().min(1).max(60).describe("The button's words."),
	app: packageName.describe("The package name of the app it opens.")
})]);
var PHONE_CLOSURE_MINUTES_MAX = 1440;
var PhoneClosureSchema = object$1({
	id: string$2().min(1).max(64),
	apps: PhoneAppsSchema,
	from: number$3().int(),
	until: number$3().int(),
	by: _enum$1(["manager", "agent"]).describe("Whose it is, and so who may end it early: whoever manages the phone (or an agent working only for them), or an agent within the manager's bounds."),
	why: string$2().max(300).optional().describe("Said on the phone as it is announced and wherever the closed app would have been, in these words."),
	instead: PhoneInsteadSchema.optional().describe("What to do instead, offered as a button beside the reason.")
});
var PhoneReportSchema = object$1({
	usage: boolean$2().default(false).describe("Once a day, how long each app was in front."),
	apps: boolean$2().default(false).describe("Apps installed and removed."),
	notices: object$1({
		apps: PhoneAppsSchema,
		phrases: array$1(string$2().min(2).max(100)).min(1).max(100)
	}).optional().describe("Notifications holding one of these phrases. Absent reads none.")
});
var PhoneAgentBoundsSchema = object$1({
	minutesPerDay: number$3().int().min(0).max(1440).default(0),
	tighten: boolean$2().default(false)
});
var PhoneRecoverySchema = object$1({
	salt: string$2().min(1).describe("base64"),
	iterations: number$3().int().min(1e5),
	hash: string$2().min(1).describe("base64, 32 bytes")
});
object$1({
	revision: number$3().int().nonnegative(),
	managed: boolean$2(),
	manager: string$2().max(200).optional(),
	rules: rulesList,
	exceptions: array$1(PhoneExceptionSchema).max(200),
	closures: array$1(PhoneClosureSchema).max(20).default([]),
	report: PhoneReportSchema,
	recovery: PhoneRecoverySchema.optional()
});
var PhoneAppUseSchema = object$1({
	package: string$2(),
	label: string$2(),
	minutes: number$3().nonnegative()
});
var PhoneSignalSchema = object$1({
	seq: number$3().int().nonnegative(),
	at: number$3().int().describe("When, on the phone's clock, in milliseconds."),
	kind: string$2().min(1).max(40),
	package: string$2().max(255).optional(),
	label: string$2().max(200).optional(),
	rule: string$2().max(64).optional(),
	ruleKind: string$2().max(20).optional(),
	act: string$2().max(20).optional(),
	minutes: number$3().nonnegative().optional(),
	what: string$2().max(60).optional(),
	title: string$2().max(200).optional(),
	phrase: string$2().max(100).optional(),
	text: string$2().max(500).optional(),
	usage: array$1(PhoneAppUseSchema).max(100).optional()
});
object$1({
	epoch: string$2().max(64).optional(),
	after: number$3().int().nonnegative()
});
object$1({
	epoch: string$2().min(1).max(64),
	signals: array$1(PhoneSignalSchema).max(200),
	more: boolean$2().describe("Whether the phone holds later ones than these.")
});
var PhoneRulesFactsSchema = object$1({
	revision: number$3().int().nonnegative().describe("The policy it holds; 0 when it was never sent one."),
	management: string$2().describe("\"none\", \"pending\", \"accepted\" or \"declined\""),
	enforcement: string$2().describe("\"managed\", \"basic\" or \"none\""),
	watching: boolean$2()
});
var PhoneRulesConfigSchema = object$1({
	user: string$2().max(320).optional().describe("Whose phone it is, by address: who is asked on it, and whose assistant hears of it. Absent is the sandbox's owner."),
	managed: boolean$2().default(false),
	rules: rulesList.default([]),
	report: PhoneReportSchema.default({
		usage: false,
		apps: false
	}),
	agent: PhoneAgentBoundsSchema.default({
		minutesPerDay: 0,
		tighten: false
	})
});
var PhoneTimeAskSchema = object$1({
	id: string$2(),
	rule: string$2(),
	minutes: number$3().int().min(1).max(1440),
	why: string$2().max(300).optional(),
	at: number$3().int(),
	by: string$2().describe("Who asked: the user's address, `phone` from its own screen, or `agent`.")
});
object$1({ phones: array$1(object$1({
	phone: string$2().describe("The phone's card."),
	config: PhoneRulesConfigSchema,
	organisation: array$1(PhoneRuleSchema).describe("The organisation's own rules, which nobody here changes."),
	exceptions: array$1(PhoneExceptionSchema).describe("The ones still standing."),
	closures: array$1(PhoneClosureSchema).describe("Apps closed for a while, now or soon."),
	asks: array$1(PhoneTimeAskSchema).describe("Waiting for whoever manages the phone, oldest first."),
	revision: number$3().int().nonnegative(),
	manager: string$2().optional().describe("Who manages it, by the name the phone says it under. Present while `managed`."),
	givenToday: number$3().nonnegative(),
	held: PhoneRulesFactsSchema.optional(),
	supported: boolean$2().optional(),
	heardAt: number$3().optional().describe("When the phone was last heard from, in milliseconds."),
	exposed: literal(true).optional(),
	manages: boolean$2()
})) });
PhoneRulesConfigSchema.extend({
	id: string$2(),
	revision: number$3().int().nonnegative().optional()
});
object$1({
	id: string$2(),
	rule: string$2().min(1).max(64),
	minutes: number$3().int().min(1).max(1440),
	why: string$2().max(300).optional()
});
object$1({
	id: string$2(),
	apps: PhoneAppsSchema,
	after: number$3().int().min(0).max(PHONE_CLOSURE_MINUTES_MAX).default(0).describe("Minutes from now until they close, which the phone tells its user beforehand. 0 is now."),
	minutes: number$3().int().min(1).max(PHONE_CLOSURE_MINUTES_MAX).describe("How long they stay closed."),
	why: PhoneClosureSchema.shape.why,
	instead: PhoneClosureSchema.shape.instead
});
object$1({
	outcome: _enum$1(["given", "asked"]),
	until: number$3().optional()
});
object$1({
	id: string$2(),
	ask: string$2(),
	answer: _enum$1(["give", "refuse"]),
	minutes: number$3().int().min(1).max(1440).optional().describe("Give this many instead of what was asked.")
});
object$1({
	id: string$2(),
	before: number$2().optional().describe("Paging cursor: only signals before this moment. Pass the previous page's `next`."),
	limit: number$2().int().min(1).max(200).default(50)
});
object$1({
	signals: array$1(PhoneSignalSchema.extend({ key: string$2() })),
	next: number$3().optional()
});
object$1({ code: string$2().describe("Digits, typed on the phone under Release this phone.") });
var phoneChange = {
	kind: literal("phone-rules"),
	phone: string$2().min(1).max(120).describe("The phone's card."),
	rules: rulesList.describe("Every rule of the phone's own as they would be, the organisation's left out.")
};
var PhoneRulesNeedAskSchema = object$1(phoneChange);
var PhoneRulesNeedSchema = object$1({
	...phoneChange,
	before: rulesList.describe("The rules as they were when it was asked."),
	device: string$2().max(200).optional().describe("What the phone is, as it said it (Google Pixel 8).")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/claim-need.js
var ClaimNeedSchema = object$1({
	kind: literal("claim"),
	project: string$2().min(1).describe("The project, as its repository: github.com/owner/repo."),
	heldBy: string$2().optional().describe("The sandbox on the owner's account that claims it now, which a yes moves it from.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/protocol/doors/pass-scopes.js
var PASS_SCOPES = [
	"report",
	"drop",
	"read",
	"task"
];
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/route-need.js
var RouteNeedSchema = object$1({
	kind: literal("route"),
	target: string$2().min(1).max(40).describe("The target sandbox's tunnel id."),
	targetName: string$2().max(120).describe("Its name, as the platform gave it."),
	person: string$2().min(1).max(254).describe("The one person this sandbox would route as, and the only one who can allow it."),
	scopes: array$1(_enum$1(PASS_SCOPES)).min(1).describe("What the routing is for: drop, read or task."),
	address: string$2().max(400).optional().describe("The target's address, as the platform gave it, which the card reaches it at."),
	from: string$2().max(40).optional().describe("This sandbox's own tunnel id, which the target keys the pairing on.")
});
var GuardrailRuleSchema = _enum$1([
	"allow",
	"queue",
	"ask",
	"never"
]).describe("allow: it runs. queue: it does not run now and the turn carries on and may end; it waits for the owner as a need with no clock, and their yes wakes the conversation to make the same call again, which then runs once. ask: a card, and the turn waits for the answer. never: refused.");
var GuardrailPostureSchema = _enum$1(["comfort", "secure"]).describe("comfort: nothing waits for a person, except the few things only a person can do. secure: every use case asks, as each card did before.");
var GuardrailUseCaseSchema = _enum$1([
	"sandbox.commands",
	"sandbox.installs",
	"devices.commands",
	"devices.admin",
	"secrets.newHost",
	"connectors.requests",
	"agents.spawnAfterOutside",
	"outward.actions",
	"outside.strangers",
	"outside.risky",
	"agents.questions",
	"sandbox.restart",
	"agents.nightQuestions",
	"capabilities.proposals",
	"capabilities.extensions",
	"capabilities.deviceDefaults",
	"payments"
]).describe("Which kind of decision, by id.");
var GUARDRAIL_ALLOWED_RULES = {
	"sandbox.commands": ["allow", "ask"],
	"sandbox.installs": [
		"allow",
		"ask",
		"never"
	],
	"devices.commands": ["allow", "ask"],
	"devices.admin": ["allow", "ask"],
	"secrets.newHost": [
		"allow",
		"queue",
		"ask",
		"never"
	],
	"connectors.requests": ["allow", "ask"],
	"agents.spawnAfterOutside": [
		"allow",
		"ask",
		"never"
	],
	"outward.actions": [
		"allow",
		"queue",
		"ask",
		"never"
	],
	"outside.strangers": [
		"allow",
		"ask",
		"never"
	],
	"outside.risky": [
		"allow",
		"queue",
		"ask"
	],
	"agents.questions": ["allow", "ask"],
	"sandbox.restart": ["allow", "ask"],
	"agents.nightQuestions": ["allow", "queue"],
	"capabilities.proposals": ["allow", "ask"],
	"capabilities.extensions": ["allow", "ask"],
	"capabilities.deviceDefaults": ["allow", "ask"],
	payments: [
		"allow",
		"queue",
		"ask",
		"never"
	]
};
var GUARDRAIL_ITEM_KINDS = {
	"sandbox.commands": void 0,
	"sandbox.installs": void 0,
	"devices.commands": "a device's capability id",
	"devices.admin": "a device's capability id",
	"secrets.newHost": "a secret's name",
	"connectors.requests": "a connection's capability id",
	"agents.spawnAfterOutside": "a provider",
	"outward.actions": "`<provider>.<type>`, or `<provider>.*` for every action of one provider",
	"outside.strangers": void 0,
	"outside.risky": void 0,
	"agents.questions": void 0,
	"sandbox.restart": void 0,
	"agents.nightQuestions": void 0,
	"capabilities.proposals": void 0,
	"capabilities.extensions": void 0,
	"capabilities.deviceDefaults": void 0,
	payments: void 0
};
var GUARDRAIL_ITEMS_MAX = 1e3;
var GuardrailUsdSchema = string$2().regex(/^\d+(\.\d{1,6})?$/, "a USD amount like 10 or 0.50 (up to six decimals)");
var guardrailRulesOf = (useCase) => GUARDRAIL_ALLOWED_RULES[useCase];
var guardrailAllows = (useCase, rule) => guardrailRulesOf(useCase).includes(rule);
var parseGuardrailItemKey = (key) => {
	const colon = key.indexOf(":");
	const parsed = GuardrailUseCaseSchema.safeParse(key.slice(0, colon));
	const item = key.slice(colon + 1);
	if (colon === -1 || !parsed.success || GUARDRAIL_ITEM_KINDS[parsed.data] === void 0 || item.length === 0 || item.length > 200) return;
	return {
		useCase: parsed.data,
		item
	};
};
var guardrailOverrideRefusal = (useCase, rule) => guardrailAllows(useCase, rule) ? void 0 : `${useCase} cannot be set to ${rule}: it takes ${GUARDRAIL_ALLOWED_RULES[useCase].join(", ")}`;
var ItemOverridesSchema = record$1(string$2(), GuardrailRuleSchema).describe("The owner's answer for one item of a use case, keyed `<useCase>:<item>` (`secrets.newHost:GITHUB_TOKEN`, `outward.actions:slack.*`). Wins over the use case's own answer.");
var GuardrailsSchema = object$1({
	posture: GuardrailPostureSchema.default("comfort"),
	useCases: partialRecord(GuardrailUseCaseSchema, GuardrailRuleSchema).default({}).describe("The owner's answer for a whole use case, in place of the posture's. A use case not listed follows the posture."),
	items: ItemOverridesSchema.default({}),
	paymentCapUsd: GuardrailUsdSchema.default("10").describe("The largest payment that goes through unasked while payments are allowed; one above it is queued for the owner."),
	paymentConversationCapUsd: GuardrailUsdSchema.optional().describe("The most one conversation may spend from the wallet in a UTC day, asked or not. Absent: only the wallet's daily cap applies.")
}).superRefine((document, ctx) => {
	for (const [useCase, rule] of Object.entries(document.useCases)) {
		const refusal = rule === void 0 ? void 0 : guardrailOverrideRefusal(GuardrailUseCaseSchema.parse(useCase), rule);
		if (refusal !== void 0) ctx.addIssue({
			code: "custom",
			path: ["useCases", useCase],
			message: refusal
		});
	}
	const keys = Object.keys(document.items);
	if (keys.length > 1e3) ctx.addIssue({
		code: "custom",
		path: ["items"],
		message: `at most ${GUARDRAIL_ITEMS_MAX} item overrides`
	});
	for (const key of keys) {
		const parsed = parseGuardrailItemKey(key);
		const rule = document.items[key];
		const refusal = parsed === void 0 ? `${key} is not <useCase>:<item> for a use case set per item` : rule === void 0 ? void 0 : guardrailOverrideRefusal(parsed.useCase, rule);
		if (refusal !== void 0) ctx.addIssue({
			code: "custom",
			path: ["items", key],
			message: refusal
		});
	}
});
var GuardrailSourceSchema = _enum$1([
	"item",
	"useCase",
	"posture",
	"cap",
	"legacy",
	"outside"
]).describe("Where the answer came from: item, useCase or posture (the owner's guardrails, most specific first); cap (a payment above the owner's cap); legacy (a stricter rule in the workspace's settings); outside (the turn took in outside content).");
var GuardrailEffectiveSchema = object$1({
	rule: GuardrailRuleSchema,
	source: GuardrailSourceSchema
}).extend({ useCase: GuardrailUseCaseSchema }).describe("What a use case answers now as a whole, before any item, legacy rule or outside content is weighed.");
object$1({
	guardrails: GuardrailsSchema,
	unreadable: boolean$2().describe("The stored document could not be read: every use case answers as Secure with no overrides until the owner saves a change, which replaces it."),
	effective: array$1(GuardrailEffectiveSchema).describe("Every use case, in the order the editor lists them, with its answer and where it came from.")
});
object$1({ posture: GuardrailPostureSchema });
object$1({ paymentCapUsd: GuardrailUsdSchema.describe("The largest payment that goes through unasked.") });
object$1({ paymentConversationCapUsd: GuardrailUsdSchema.optional().describe("The most one conversation may spend from the wallet in a UTC day. Absent: no ceiling beyond the wallet's daily cap.") });
var GuardrailUseCaseParamSchema = object$1({ useCase: GuardrailUseCaseSchema });
GuardrailUseCaseParamSchema.extend({ rule: GuardrailRuleSchema.describe("The answer for the whole use case, in place of the posture's. One the use case does not take is refused.") });
GuardrailUseCaseParamSchema.extend({ item: string$2().min(1).max(200).describe("Which item of the use case: a secret's name, a device's or connection's capability id, a provider, or `<provider>.<type>` / `<provider>.*`.") }).extend({ rule: GuardrailRuleSchema.describe("The answer for this one item, in place of the use case's. One the use case does not take is refused.") });
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/queued-need.js
var QUEUED_TEXT_MAX = 2e4;
var QUEUED_WHERE_MAX = 1e3;
var QUEUED_GATES = [
	"device-command",
	"secret-send",
	"outward",
	"payment",
	"card"
];
_enum$1(QUEUED_GATES).describe("Which gate queued it: device-command (a delete on one of the owner's computers in a turn that took in outside content), secret-send (a secret going off its host list), outward (an outward action: a message as the owner, a post), payment (a payment above the cap, or every payment where the guardrails queue them), card (a card purchase, where the guardrails queue payments).");
var AskGateSchema = _enum$1([
	...QUEUED_GATES,
	"command",
	"install",
	"restart",
	"credential",
	"host-guard",
	"program-guard",
	"gateway",
	"sandbox-create",
	"sandbox-remove",
	"sandbox-move"
]).describe("Which gate asked.");
var GateCardSchema = discriminatedUnion("kind", [
	PermissionRequestSchema,
	QuestionRequestSchema,
	PaymentOfferRequestSchema,
	CardOfferRequestSchema,
	CredentialOfferRequestSchema
]);
var AskWordsSchema = object$1({
	who: string$2().optional().describe("Who is asked, as a sentence names them; absent is \"the owner\"."),
	lead: string$2().optional().describe("What the gate says of the call ahead of any refusal, where the reason it was held helps the agent word another one."),
	doing: string$2().describe("What was asked, as \"allowed <doing>\" reads it: `running this on \"omen\"`."),
	call: string$2().optional().describe("The exact call, quoted when a wake repeats it, where there is text worth quoting."),
	notYet: string$2().describe("That nothing happened yet: \"It has not run yet\"."),
	again: string$2().describe("How to make the same call again."),
	declinedSo: string$2().describe("What anything but a yes leaves undone, as \"so <declinedSo>\" reads it: \"it did not run\"."),
	another: string$2().optional().describe("What a different try would look like, as \"do not <another>\" reads it.")
});
var StandingReachSchema = _enum$1([
	"any",
	"mark",
	"none"
]);
var AskKeepsSchema = discriminatedUnion("keeps", [
	object$1({
		keeps: literal("policy-line"),
		line: string$2()
	}),
	object$1({ keeps: literal("installs") }),
	object$1({
		keeps: literal("secret-send"),
		secrets: array$1(string$2()),
		hosts: array$1(string$2()).optional()
	}),
	object$1({
		keeps: literal("gateway-rule"),
		capability: string$2(),
		rule: string$2(),
		said: string$2()
	})
]);
var YesReachSchema = _enum$1([
	"always",
	"keep",
	"everything"
]).describe("How far the yes goes past this one call: always and keep are what the card's two lasting answers name, everything allows whatever else this conversation asks. Absent is once.");
var callText = string$2().max(QUEUED_TEXT_MAX);
var QueuedCallSchema = discriminatedUnion("gate", [
	object$1({
		gate: literal("device-command"),
		device: string$2().min(1).max(200).describe("The computer it would happen on, by the name the call gave it."),
		program: callText.describe("Exactly what would run there: the command, the application or document started, or the text typed."),
		how: _enum$1([
			"command",
			"phone-command",
			"app-launch",
			"typed"
		]).describe("How the call carries it: a command for the computer's shell, one for the shell of the phone attached to it, an application, URL or document started, or text typed where a terminal could run it."),
		admin: boolean$2().optional().describe("It would run as administrator."),
		cwd: string$2().max(QUEUED_WHERE_MAX).optional().describe("The folder it would run in, as the call named it. Absent where the call named none, so it runs in the tool's default folder."),
		in: string$2().max(200).optional().describe("The environment on that computer it would run in, as the call named it: `wsl` or `wsl:<distro>` on a Windows PC, `windows` from inside a WSL distro. Absent for the computer itself.")
	}),
	object$1({
		gate: literal("secret-send"),
		secrets: array$1(string$2().min(1).max(200)).min(1).max(20).describe("The secrets it would send, by the names they are stored under."),
		tool: string$2().max(200).describe("The tool the use goes through, as the agent's runtime names it."),
		text: callText.optional().describe("Exactly what would carry them: the command or script, the page, or the server a call goes to. Absent for a value typed into a window or an app, which has no text worth quoting."),
		hosts: array$1(string$2().max(253)).max(50).describe("The hosts it would go to that its host guard does not list; empty where its destination cannot be read."),
		place: string$2().max(400).describe("Where it would go, in words: the hosts, a window on a computer, or somewhere its text does not show.")
	}),
	object$1({
		gate: literal("outward"),
		provider: string$2().min(1).max(200).describe("The provider the action is for, as the extension declaring it names it."),
		type: string$2().min(1).max(200).describe("The action, as declared: `message.send`, `post.create`."),
		text: callText.describe("Exactly what would carry it out: the command, or the request line.")
	}),
	object$1({
		gate: literal("payment"),
		amountUsd: string$2().max(40).describe("What it would pay, in US dollars, as the endpoint's challenge priced it."),
		payTo: string$2().max(200).describe("Who would be paid: the address the challenge names."),
		host: string$2().max(253).describe("The host the request goes to."),
		network: string$2().max(80).describe("The network it would be paid on."),
		method: string$2().max(16).describe("The request's method."),
		url: string$2().max(4e3).describe("The request's URL.")
	}),
	object$1({
		gate: literal("card"),
		rail: CardRailSchema,
		merchantUrl: string$2().max(4e3).describe("The merchant's page the agent named."),
		merchantHost: string$2().max(253).describe("The host the card would be bound to."),
		amount: string$2().max(40).describe("The amount, in the currency's own decimals."),
		amountMinor: number$3().int().positive().describe("The same amount in minor units, what the owner's approval binds to."),
		currency: string$2().max(8).describe("ISO 4217, lowercase."),
		limit: string$2().max(40).describe("The most the card may take, with the platform's buffer.")
	})
]).describe("Which gate queued it and exactly what it would do, as the card shows it.");
var askedAbout = {
	source: union$1([GuardrailSourceSchema, literal("allow-list")]).describe("Where the guardrails' answer came from, as the guardrails say it, or allow-list: a payment the guardrails would allow, to a host off the wallet's allow list."),
	explain: string$2().max(2e3).optional().describe("What the gate said of the call, where it said something: the safety judge's sentence on a device command, a secret's host guard lists against where the use sends it."),
	key: string$2().min(1).max(128).describe("Opaque, never shown: names the exact call within its conversation, so the same call again finds this need."),
	loggedAt: number$3().optional().describe("When the safety log recorded the call: the entry the owner's answer is written beside."),
	usedAt: number$3().optional().describe("When the owner's yes was spent: the same call ran then. A yes is used once; the same call after that is decided afresh."),
	approvalId: string$2().min(1).max(64).optional().describe("The owner's approval of this payment on the platform (api `wallet.approve`), which their yes carried; the payment it releases spends it.")
};
var GateNeedSchema = discriminatedUnion("kind", [object$1({
	kind: literal("queued"),
	call: QueuedCallSchema,
	clipped: boolean$2().optional().describe("The call's text, or a device call's folder, was longer than a need carries, so the card shows its head."),
	useCase: GuardrailUseCaseSchema.describe("The guardrail use case whose answer queued it."),
	item: string$2().max(400).optional().describe("The item that answer was read for: a computer's capability id, a secret's name, `<provider>.<type>`. Absent where the use case is read as a whole."),
	because: string$2().max(600).describe("Why it was queued rather than run, in the daemon's words: `this turn took in outside content (a fetched web page)`, `$12.50 is above the owner's cap for payments made unasked`."),
	gate: AskGateSchema.optional().describe("The gate that asked. Absent on one from a sandbox older than this field, whose `call` names it."),
	words: AskWordsSchema.optional().describe("What the gate says of the call, for the words its answer reaches the agent in. Absent as `gate` is."),
	...askedAbout
}), object$1({
	kind: literal("asked"),
	card: GateCardSchema.describe("The card it is drawn as."),
	call: QueuedCallSchema.optional().describe("What the call would do, for a gate that may also queue it."),
	gate: AskGateSchema,
	words: AskWordsSchema,
	standing: StandingReachSchema.describe("Which standing yes of the conversation's answers it."),
	keeps: AskKeepsSchema.optional().describe("What a lasting yes leaves behind, where the card offers one."),
	insist: literal(true).optional().describe("Its people's devices are told even while they work elsewhere in the editor."),
	reach: YesReachSchema.optional(),
	...askedAbout
})]);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/environment.js
var environmentFileSchema = object$1({
	content: string$2(),
	hash: string$2()
});
var EnvironmentDriftSchema = object$1({
	bornAt: number$3(),
	at: number$3(),
	apt: array$1(string$2()),
	paths: array$1(string$2())
});
var RuntimeInstallKindSchema = _enum$1([
	"apt",
	"pip",
	"cargo",
	"npm",
	"rustup-target",
	"playwright",
	"gem",
	"pipx",
	"go",
	"other"
]);
var RuntimeInstallSchema = object$1({
	tool: string$2(),
	kind: RuntimeInstallKindSchema,
	sessions: array$1(string$2()),
	commands: array$1(string$2()),
	firstAt: number$3(),
	lastAt: number$3(),
	count: number$3(),
	declinedAt: number$3().optional(),
	explicitAt: number$3().optional()
});
var AppManagerSchema = _enum$1(["apt"]);
var EnvironmentNeedSchema = object$1({
	kind: literal("environment"),
	tool: string$2().min(1).describe("What the steps install, the name the proposal is filed under."),
	steps: string$2().min(1).describe("The Dockerfile steps proposed for the image's custom section: RUN, ENV and ARG NAME=value lines only."),
	approvedHash: string$2().optional().describe("The overlay these steps were approved into; met once the running container was built from it."),
	app: AppManagerSchema.optional().describe("An app installed by name (`environment install`): already installed in the running container, with steps the daemon wrote for this package manager."),
	remove: literal(true).optional().describe("Takes that app's approved steps back out of the image instead of adding them: `steps` are what goes."),
	replacedBy: array$1(string$2()).optional().describe("With `remove`: a hand-written block retired for the Nix profile (`environment retire`), and the profile's attributes that give what it gave, each declared and built when it was asked."),
	without: array$1(string$2()).optional().describe("With `replacedBy`: commands and variables the block gave that the profile does not, named on purpose by the agent that asked.")
});
var SettledDraftSchema = object$1({
	tool: string$2(),
	hash: string$2(),
	at: number$3()
});
var EnvironmentCompositionSchema = object$1({
	hash: string$2(),
	at: number$3(),
	blocks: array$1(object$1({
		name: string$2(),
		hash: string$2()
	}))
});
var EnvironmentOfferSchema = object$1({
	tool: string$2(),
	hash: string$2(),
	at: number$3(),
	install: string$2().optional()
});
var InstallOwnerSchema = object$1({
	tool: string$2(),
	path: string$2(),
	image: boolean$2()
});
var InstallOwnersSchema = object$1({
	at: number$3(),
	found: array$1(InstallOwnerSchema)
});
object$1({
	installs: array$1(RuntimeInstallSchema),
	owners: InstallOwnersSchema.optional(),
	drift: EnvironmentDriftSchema.optional(),
	settled: array$1(SettledDraftSchema).optional(),
	compositions: array$1(EnvironmentCompositionSchema).optional(),
	offered: array$1(EnvironmentOfferSchema).optional()
});
var InstallAdviceSchema = object$1({
	verdict: _enum$1([
		"add",
		"dismiss",
		"wait"
	]),
	reason: _enum$1([
		"recurring",
		"repo-script",
		"project-image",
		"unused",
		"one-session",
		"gone"
	]),
	path: string$2().optional()
});
var EnvironmentRecurringSchema = object$1({
	tool: string$2(),
	kind: RuntimeInstallKindSchema,
	sessions: number$3(),
	sessionIds: array$1(string$2()).optional(),
	commands: array$1(string$2()).optional(),
	lastAt: number$3(),
	live: boolean$2(),
	drafted: boolean$2().optional(),
	declined: boolean$2().optional(),
	step: string$2().optional(),
	advice: InstallAdviceSchema.optional(),
	stale: boolean$2().optional(),
	group: string$2().optional(),
	sessionTitles: record$1(string$2(), string$2()).optional()
});
object$1({
	tool: string$2().min(1),
	decision: _enum$1([
		"adopt",
		"dismiss",
		"restore"
	])
});
var EnvironmentLocalImageSchema = object$1({
	base: string$2(),
	root: string$2().optional()
});
var EnvironmentRebuildWaitSchema = object$1({
	hash: string$2(),
	host: string$2(),
	requestedAt: number$3(),
	phase: _enum$1([
		"waiting",
		"rebuilding",
		"failed"
	]),
	waitingOn: array$1(string$2()),
	message: string$2().optional(),
	live: literal(true).optional()
});
object$1({
	host: string$2().min(1),
	hash: string$2().min(1),
	live: boolean$2().optional()
});
var EnvironmentDevSwapWaitSchema = object$1({
	host: string$2(),
	requestedAt: number$3(),
	phase: _enum$1([
		"waiting",
		"released",
		"failed"
	]),
	waitingOn: array$1(string$2()),
	message: string$2().optional()
});
object$1({ host: string$2().min(1) });
var EnvironmentLiveApplySchema = object$1({
	eligible: boolean$2(),
	reason: string$2().optional()
});
object$1({
	format: literal(1),
	hash: string$2().min(1),
	from: string$2().nullable().optional(),
	image: string$2().optional(),
	imageId: string$2().optional(),
	at: number$3().optional(),
	layers: number$3().optional(),
	env: record$1(string$2(), string$2()).default({})
});
object$1({
	format: literal(1),
	state: string$2(),
	at: number$3().optional(),
	image: string$2().optional(),
	imageId: string$2().optional(),
	from: string$2().optional(),
	created: string$2().optional(),
	baseId: string$2().nullable().optional(),
	hash: string$2().nullable().optional(),
	restart: _enum$1(["daemon", "container"]).optional(),
	env: record$1(string$2(), string$2()).default({}),
	was: record$1(string$2(), string$2().nullable()).default({})
});
object$1({
	proposal: environmentFileSchema.optional(),
	custom: environmentFileSchema.optional(),
	approved: environmentFileSchema.optional(),
	appliedHash: string$2().optional(),
	liveApply: EnvironmentLiveApplySchema.optional(),
	container: string$2().optional(),
	drift: EnvironmentDriftSchema.optional(),
	recurring: array$1(EnvironmentRecurringSchema).optional(),
	localImage: EnvironmentLocalImageSchema.optional(),
	manager: literal("compose").optional(),
	composeCredentials: string$2().optional(),
	rebuildWhenIdle: EnvironmentRebuildWaitSchema.optional(),
	devSwapWhenIdle: EnvironmentDevSwapWaitSchema.optional(),
	waitsForAgents: literal(true).optional(),
	nixProfile: object$1({ generation: number$3().int().positive().optional() }).optional(),
	nixMigration: object$1({ blocks: array$1(string$2()).min(1) }).optional()
});
object$1({ hash: string$2().min(1) });
var environmentToolSchema = object$1({
	name: string$2(),
	version: string$2().optional()
});
var EnvironmentItemSchema = object$1({
	id: string$2(),
	name: string$2(),
	origin: _enum$1([
		"custom",
		"capability",
		"base"
	]),
	originLabel: string$2().optional(),
	source: _enum$1([
		"capability",
		"extension",
		"provider",
		"privacy"
	]).optional(),
	state: _enum$1([
		"active",
		"after-rebuild",
		"awaiting-approval"
	]),
	tools: array$1(environmentToolSchema),
	extras: number$3().optional(),
	purpose: string$2().optional(),
	detail: string$2().optional(),
	commands: string$2().optional(),
	block: string$2().optional()
});
object$1({ block: string$2() });
object$1({ items: array$1(EnvironmentItemSchema) });
var nixCoveredSchema = object$1({
	name: string$2(),
	nix: boolean$2()
});
var NixBlockCoverageSchema = object$1({
	block: string$2(),
	stays: string$2().optional(),
	kept: literal(true).optional(),
	commands: array$1(nixCoveredSchema.extend({ at: string$2().optional() })),
	variables: array$1(nixCoveredSchema)
});
object$1({
	profile: object$1({
		generation: number$3().int().positive().optional(),
		packages: array$1(string$2())
	}).optional(),
	blocks: array$1(NixBlockCoverageSchema)
});
object$1({ exports: array$1(object$1({
	name: string$2(),
	status: _enum$1([
		"packing",
		"ready",
		"failed"
	]),
	bytes: number$3(),
	createdAt: number$3(),
	secrets: boolean$2(),
	error: string$2().optional()
})) });
object$1({ name: string$2() });
object$1({
	ticket: string$2(),
	expiresAt: number$3()
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/needs.js
var NeedStatusSchema = _enum$1([
	"open",
	"working",
	"met",
	"declined",
	"cancelled"
]).describe("Where it stands: open (waiting on a person), working (a person said yes and it is being set up), met (a person's answer, the daemon's own check, or the agent's word where no check can see it), declined, or cancelled (the agent withdrew it, or its conversation went away).");
var FieldValuesSchema = record$1(string$2(), string$2());
var CapabilityNeedModeSchema = _enum$1([
	"connect",
	"reconnect",
	"change",
	"remove"
]).describe("Connect something new, give a connected one a credential that works again, change a setting on a connected one, or remove a connected one.");
var CapabilityNeedSchema = object$1({
	kind: literal("capability"),
	entry: string$2().min(1).describe("The catalog entry, as the catalog names it."),
	name: string$2().describe("What the catalog calls it, never the agent's spelling."),
	mode: CapabilityNeedModeSchema,
	instance: string$2().optional().describe("The connection a reconnect, a change or a removal is about."),
	target: string$2().optional().describe("The site, host or address the connection is for, when the entry can hold several."),
	prefill: FieldValuesSchema.optional().describe("Settings the agent could fill in for a new connection, never a credential: the daemon keeps only the entry's own non-secret fields."),
	changes: FieldValuesSchema.optional().describe("For a change: each setting and the value it would take. Never a credential."),
	reason: string$2().optional().describe("The daemon's own sentence on why this is the ask, such as the refusal a connected credential keeps getting."),
	reported: boolean$2().optional().describe("The agent reported the credential refused while the connection still probes as working, so only a person's word that it is fixed meets it: the probe could not see the refusal in the first place.")
});
var SECRET_NAME = /^[A-Za-z_][A-Za-z0-9_]{0,127}$/;
var SecretHostsSchema = array$1(SecretHostSchema).max(64);
var SecretNeedSchema = object$1({
	kind: literal("secret"),
	name: string$2().regex(SECRET_NAME).describe("The name it is stored under, and what `{{secret:NAME}}` will resolve."),
	where: string$2().max(200).optional().describe("How it will be used: the header, the command, the site it goes to."),
	link: string$2().url().refine((url) => url.startsWith("https://"), "only an https link").optional().describe("Where a person gets one, shown as a link on the card."),
	hint: string$2().max(120).optional().describe("What a valid one looks like, so a wrong paste is caught by eye."),
	group: SecretGroupNameSchema.optional().describe("The group the Secrets page lists it under: the project, service or stack it belongs to. Left out, the sandbox works one out."),
	replace: boolean$2().optional().describe("One is stored under this name and is being refused: the ask is for a new value in its place."),
	multiline: boolean$2().optional().describe("A value with lines (a key file, a whole .env): the card takes it in a box with lines and keeps it exactly as pasted."),
	hosts: SecretHostsSchema.min(1).optional().describe("Where it will be sent, as the agent proposes it. The card shows each host for the person to keep or drop, and the secret's host guard starts on with the ones they keep: it goes unasked only there, and anywhere else asks first.")
});
var GrantSubjectSchema = _enum$1([
	"capability",
	"folder",
	"shelf",
	"site"
]).describe("A connected capability the conversation's role or access leaves out, a folder outside its reach, a whole shelf of tools, or a site in the person's own browser, which only their browser extension can allow.");
_enum$1([
	"files",
	"shell",
	"code",
	"web",
	"browser",
	"delegate",
	"sandbox"
]);
var GrantScopeSchema = _enum$1(["conversation", "persona"]).describe("How far a yes went, on a need answered before a role's limits became access: this conversation only, or the role itself (stored as `persona`).");
var GrantRoleSchema = object$1({
	id: entryId.describe("The role's id, or a built-in's."),
	label: string$2().describe("Its name on screen.")
});
var GrantNeedSchema = object$1({
	kind: literal("grant"),
	subject: GrantSubjectSchema,
	what: string$2().min(1).describe("The capability's id, the folder, or the shelf."),
	label: string$2().describe("What it is, in the daemon's words: the account and its kind, the folder, the shelf's name."),
	role: string$2().optional().describe("The role that withholds it, when one does."),
	roles: array$1(GrantRoleSchema).max(50).optional().describe("The roles whose access allows it, any of which the conversation may be switched to. Empty or absent for a site."),
	scope: GrantScopeSchema.optional().describe("How far the yes went, on a need answered before roles were switched instead.")
});
var ReleaseNeedSchema = object$1({
	kind: literal("release"),
	subject: string$2().min(1).describe("The gated account or connector."),
	approvers: array$1(string$2()).describe("Who may release it. Anyone else's answer is refused and leaves it waiting.")
});
var AutomationFirstCheckSchema = object$1({
	pass: boolean$2().describe("Whether the check passes today, which for a watch waiting on one thing means it would fire at once."),
	saw: string$2().describe("What it saw, or what it is still waiting for."),
	at: number$3().describe("When it ran, in milliseconds.")
});
var AutomationNeedSchema = object$1({
	kind: literal("automation"),
	automation: AutomationSchema.describe("The automation as it would be saved, switched on, the moment a person approves it."),
	replaces: boolean$2().optional().describe("An automation of this id already exists, and approving replaces it."),
	firstCheck: AutomationFirstCheckSchema.optional(),
	watchKind: WatchKindSchema.optional()
});
var INSTRUCTION_MAX = 1e3;
var NeedSubjectSchema = discriminatedUnion("kind", [
	CapabilityNeedSchema,
	SecretNeedSchema,
	GrantNeedSchema,
	ReleaseNeedSchema,
	EnvironmentNeedSchema,
	AutomationNeedSchema,
	object$1({
		kind: literal("instruction"),
		file: string$2().min(1).describe("The AGENTS.md it goes into, relative to the workspace root: `AGENTS.md`, or a repository's `<repo>/AGENTS.md`."),
		text: string$2().min(1).max(INSTRUCTION_MAX).describe("The rule as it would be added, word for word."),
		diff: string$2().describe("The change as a unified diff against the file as it stood when proposed: what approving writes."),
		creates: boolean$2().optional().describe("The file does not exist yet: approving creates it holding this rule alone.")
	}),
	object$1({
		kind: literal("host-power"),
		device: string$2().min(1).describe("The connected computer this sandbox runs on, by its device id."),
		findings: array$1(HostPowerFindingSchema).describe("What its OS would do to the work, as read when the card was raised."),
		dueAt: number$3().optional().describe("When the booked work that raised it is due, in milliseconds."),
		utcOffsetMinutes: number$3().int().optional().describe("The computer's local time minus UTC when read: what places its findings' local hours on another clock.")
	}),
	WslMemoryNeedSchema,
	ClaimNeedSchema,
	RouteNeedSchema,
	RedirectNeedSchema,
	DeployNeedSchema,
	ContactNeedSchema,
	ContactPairNeedSchema,
	PhoneRulesNeedSchema,
	...GateNeedSchema.options
]).describe("What exactly is asked for.");
var NeedToldSchema = _enum$1([
	"call",
	"turn",
	"queued"
]);
var NeedSchema = object$1({
	id: string$2().describe("The need's handle, the one `needs cancel` takes."),
	conversationId: string$2().describe("The conversation that asked, and the one its answer wakes."),
	subject: NeedSubjectSchema,
	title: string$2().describe("The one line it leads with, in the daemon's words."),
	why: string$2().max(280).optional().describe("The agent's case for it, and the only words on a need that are the agent's."),
	status: NeedStatusSchema,
	createdAt: number$3().describe("When it was raised, in milliseconds."),
	updatedAt: number$3().describe("When it last moved, in milliseconds."),
	answeredBy: string$2().optional().describe("Who answered it, as the sandbox verified them."),
	byAgent: boolean$2().optional().describe("The agent closed it as met on its own word (`needs done`), after a person said in the chat it was fixed and a retry worked."),
	byGuardrails: boolean$2().optional().describe("The owner's guardrails approved it without a card (`capabilities.proposals` allowed): applied as a person's yes would have been, and undone the same way."),
	outcome: string$2().optional().describe("How it ended, in the daemon's words, once it has."),
	told: NeedToldSchema.optional().describe("How the agent heard the outcome, once it has."),
	unattended: boolean$2().optional().describe("Raised by a turn nobody was watching, so the card waited for whoever came next."),
	outside: string$2().optional().describe("Outside content a turn that asked for it had taken in: the guardrails never approve it without a card.")
});
object$1({
	ask: discriminatedUnion("kind", [
		object$1({
			kind: literal("capability"),
			entry: string$2().min(1).describe("The catalog entry or a connected instance's id."),
			target: string$2().max(200).optional().describe("The site, host or address it is for."),
			set: FieldValuesSchema.optional().describe("Settings to fill in, or to change on a connected one. Credentials are refused."),
			reconnect: boolean$2().optional().describe("It is connected, but its credential is being refused: ask for a new one rather than being told to use it."),
			remove: boolean$2().optional().describe("Take a connection away: the person removes it in one press on the card, as the Connections page's Remove does.")
		}),
		SecretNeedSchema,
		object$1({
			kind: literal("grant"),
			subject: GrantSubjectSchema,
			what: string$2().min(1).max(400)
		}),
		object$1({
			kind: literal("release"),
			subject: string$2().min(1)
		}),
		object$1({
			kind: literal("environment"),
			tool: string$2().min(1).max(64),
			steps: string$2().min(1).max(2e4).optional(),
			app: AppManagerSchema.optional(),
			remove: literal(true).optional(),
			replacedBy: array$1(string$2().min(1).max(128)).min(1).max(64).optional(),
			without: array$1(string$2().min(1).max(128)).max(200).optional()
		}),
		object$1({
			kind: literal("automation"),
			automation: AutomationSchema
		}),
		object$1({
			kind: literal("instruction"),
			file: string$2().min(1).max(400).describe("The AGENTS.md, relative to the workspace root."),
			text: string$2().trim().min(1).max(INSTRUCTION_MAX).describe("The rule, as it should read in the file.")
		}),
		object$1({
			kind: literal("claim"),
			project: string$2().trim().min(1).max(400).describe("The project's repository, or any remote URL of it.")
		}),
		object$1({
			kind: literal("route"),
			target: string$2().trim().min(1).max(120).describe("The sandbox to route into, by its name or id."),
			scopes: array$1(_enum$1(PASS_SCOPES)).min(1).optional().describe("What it is for: drop, read or task (all three when left out).")
		}),
		object$1({
			kind: literal("redirect"),
			target: string$2().trim().min(1).max(120).optional().describe("The sandbox the message belongs in, by its name or id."),
			project: string$2().trim().min(1).max(400).optional().describe("Or the project it is about: the sandbox claiming it is the target.")
		}),
		DeployNeedAskSchema,
		ContactNeedAskSchema,
		ContactPairNeedSchema,
		PhoneRulesNeedAskSchema
	]),
	why: string$2().max(280).optional(),
	wait: number$3().int().min(0).max(100).optional().describe("Seconds to hold the call for an answer. Absent is 90 for a watched turn and 0 for an unattended one.")
});
object$1({
	state: _enum$1([
		"met",
		"open",
		"refused"
	]),
	message: string$2().describe("The sentence the CLI prints, written for the agent to act on."),
	need: NeedSchema.optional(),
	code: string$2().optional().describe("A refusal's type, for a script to branch on.")
});
var NeedAnswerSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("decline"),
		note: string$2().max(500).optional().describe("Why not, passed to the agent.")
	}),
	object$1({ kind: literal("accept") }),
	object$1({ kind: literal("apply") }),
	object$1({
		kind: literal("grant"),
		role: entryId.describe("Which of the need's roles the conversation switches to.")
	}),
	object$1({
		kind: literal("release"),
		approvalId: string$2().min(1).max(64).optional()
	}),
	object$1({
		kind: literal("approve"),
		remedy: _enum$1(["update-pause", "before-sign-in"]).optional(),
		approvalId: string$2().min(1).max(64).optional(),
		reach: YesReachSchema.optional(),
		contact: S2sRefSchema.optional()
	})
]);
var NeedIdParamSchema = object$1({ id: string$2().min(1).describe("Which need.") });
NeedIdParamSchema.extend({ how: string$2().trim().min(1).max(280).describe("What showed the agent it works now: the call it retried and what came back.") });
NeedIdParamSchema.extend({ answer: NeedAnswerSchema });
NeedIdParamSchema.extend({ answer: _enum$1(["release", "decline"]).describe("Release the credential to the conversation, or decline it.") });
NeedIdParamSchema.extend({
	value: string$2().min(1).max(64e3).describe("The secret's value. Stored, never echoed, never written into a transcript."),
	keepOn: object$1({
		device: string$2().min(1).describe("Which computer's keyring keeps it, by its device card."),
		mode: KeyringShareModeSchema.describe("How that keyring answers this sandbox for it.")
	}).optional().describe("Keep it in the keyring on one of your computers instead of in the sandbox."),
	hosts: SecretHostsSchema.optional().describe("The hosts you let it go to unasked, of those the agent proposed: its host guard starts on with them. Absent or empty leaves its host guard as it is, and a guard already on is never widened from here. Ignored with keepOn, whose keyring keeps its own list.")
});
object$1({
	conversationId: string$2().optional().describe("One conversation's needs. Absent is every conversation's."),
	open: stringbool().optional().describe("Only the ones still waiting."),
	asks: stringbool().optional().describe("Also the calls a gate asks about on a card of their own (a permission, a payment, a release). Left out unless asked for: an older editor draws only the card.")
});
object$1({ needs: array$1(NeedSchema).describe("Newest first.") });
object$1({
	entries: array$1(object$1({
		entry: string$2().describe("The catalog entry's id, what `capabilities request` takes."),
		name: string$2(),
		description: string$2(),
		connected: boolean$2().describe("Whether an instance of it is live, not merely added.")
	})),
	suggested: array$1(object$1({
		entry: string$2(),
		claim: string$2().describe("What the workspace seems to want, in words."),
		evidence: string$2().describe("What was read to say so, verbatim: a file, a remote.")
	})).default([])
});
var AgentNeedSchema = object$1({
	id: string$2(),
	kind: NeedKindSchema,
	title: string$2(),
	status: NeedStatusSchema
});
var BrokerRulePassSchema = object$1({
	capability: string$2().describe("The capability whose rule asked, by id."),
	rule: string$2().describe("The rule's own identity (its content), so an edited rule is a different one and asks again."),
	said: string$2().describe("The request in a person's words, as the card put it: \"GET api.github.com/repos/x with GitHub\".")
});
object$1({
	installs: boolean$2().default(false).describe("Whether its own dependency installs run without asking, where the owner's setting would otherwise ask first."),
	secrets: array$1(string$2()).default([]).describe("Secrets whose host guard it may send past without asking, by registry name."),
	everything: boolean$2().default(false).describe("Whether every request an allow-once could settle is allowed without asking, until somebody takes it back."),
	autoApprove: boolean$2().default(false).describe("Whether every permission it or a subagent it starts asks for is approved without asking, the owner's hard rules included."),
	rules: array$1(BrokerRulePassSchema).default([]).describe("Credential gateway rules that no longer ask before its requests, each with the words a person allowed it in."),
	updatedAt: number$3().describe("When it last changed, in milliseconds."),
	by: string$2().optional().describe("Who last allowed something here.")
});
var OwnerGrantKindSchema = _enum$1([
	"command-policy",
	"hook-set",
	"extension"
]);
var OwnerGrantSchema = discriminatedUnion("kind", [
	object$1({
		kind: literal("command-policy"),
		line: string$2().describe("The policy line the judge reads, exactly as it was accepted on the card."),
		at: number$3().describe("When it was allowed, in milliseconds."),
		by: string$2().optional().describe("Who allowed it, off the verified reply.")
	}),
	object$1({
		kind: literal("hook-set"),
		digest: string$2().describe("The set's fingerprint, what taking it back names."),
		hooks: array$1(string$2()).describe("Each hook in the set in the daemon's words: when it runs and what it runs."),
		at: number$3().describe("When it was approved, in milliseconds."),
		by: string$2().optional().describe("Who approved it: `guardrails` when the owner's guardrails did, without a card; absent for the owner's own press.")
	}),
	object$1({
		kind: literal("extension"),
		id: string$2().describe("The extension, by its publisher.name id."),
		powers: array$1(string$2()).describe("What it was approved to do, one power per entry."),
		at: number$3().describe("When it was approved, in milliseconds."),
		by: string$2().optional().describe("Who approved it: `guardrails` when the owner's guardrails did, without a card; absent for the owner's own press or a land.")
	})
]);
object$1({
	conversations: array$1(object$1({
		conversationId: string$2(),
		installs: boolean$2().default(false).describe("Whether its own dependency installs run without asking."),
		secrets: array$1(string$2()).default([]).describe("Secrets it may send past their host guard without asking."),
		everything: boolean$2().default(false).describe("Whether every request an allow-once could settle is allowed without asking."),
		autoApprove: boolean$2().default(false).describe("Whether it and its subagents are approved without asking, the owner's hard rules included."),
		rules: array$1(BrokerRulePassSchema).default([]).describe("Credential gateway rules that no longer ask before its requests."),
		by: string$2().optional().describe("Who last allowed one of those."),
		updatedAt: number$3().optional().describe("When one of those last changed, in milliseconds."),
		releases: array$1(object$1({
			subject: string$2(),
			approvedBy: string$2(),
			at: number$3()
		})).describe("Gated credentials released to it, until somebody takes one back.")
	})),
	ownerWide: array$1(OwnerGrantSchema).default([]).describe("Yeses that name no conversation: command policy lines allowed with Always, approved hook sets, approved workspace extensions."),
	unreadable: array$1(OwnerGrantKindSchema).default([]).describe("Kinds of owner-wide yes whose record this build could not read: none of that kind stands, and none is listed, until the file is fixed.")
});
union$1([object$1({
	conversationId: string$2(),
	kind: _enum$1([
		"release",
		"install",
		"secret",
		"everything",
		"auto-approve",
		"rule"
	]).describe("Which kind of yes: a credential's release, letting its installs run unasked, a secret sent past its host guard, allowing everything, its auto-approve mark, or a credential gateway rule that stopped asking."),
	what: string$2().describe("The released credential or secret it named, or the rule's identity; empty for installs, everything and auto-approve."),
	capability: string$2().optional().describe("For a rule, the capability whose rule it is; a rule's identity alone does not say.")
}), object$1({
	kind: OwnerGrantKindSchema.describe("Which kind of owner-wide yes: a command policy line, an approved hook set, or an approved extension."),
	what: string$2().min(1).describe("The policy line, the hook set's digest, or the extension's id.")
})]);
record$1(string$2(), NeedSchema);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/when-away.js
var NightQuestionsSchema = _enum$1(["decide", "defer"]);
object$1({
	carryOn: boolean$2().default(true).describe("Whether agents carry on by themselves once nobody has been at the editor for `afterMinutes`. Off, every question waits for an answer however long that takes, except after you said you were leaving (`leftAt`)."),
	afterMinutes: number$3().int().min(5).max(1440).default(30).describe("How many minutes nobody has to have been at the editor before you count as away."),
	questions: NightQuestionsSchema.default("decide").describe("Kept from before your guardrails answered it: what a question an agent asks while you are away gets is the guardrails' `agents.nightQuestions` (allow answers it with the agent's recommendation, queue keeps it until you are back). `defer` here still keeps every such question for you, whatever the guardrails say; `decide` leaves it to them."),
	leftAt: number$3().int().nonnegative().optional().describe("When you said you were leaving, in milliseconds since the epoch. From then you count as away as soon as nobody is at the editor, without the wait and whether or not `carryOn` is on. The sandbox takes it out once somebody is back at the editor.")
}).prefault({}).describe("What agents do while you are away: once nobody has been at the editor for as long as you say, or as soon as nobody is after you said you were leaving, a question an agent asks no longer stops its turn until you are back. It is answered with the agent's own recommendation, or kept for you while the agent finishes everything else, as `questions` says. A plan an agent chose to make is approved the same way under `decide`; permissions, held commands and anything asked of a named person still wait for you.");
var ClockTimeSchema = string$2().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "A time of day as HH:MM, 00:00 to 23:59.");
var NightAnswerSchema = object$1({
	outcome: _enum$1([
		"picked",
		"saved",
		"approved"
	]).describe("How it was answered for you: picked the agent's recommendation, saved the question until you were back, or approved the plan."),
	until: ClockTimeSchema.describe("When the night hours it fell in ended, as HH:MM on the sandbox's clock, on a card from before 2026-12-22. Says nothing where `away` is present."),
	away: literal(true).optional().describe("Present when it was answered because nobody was at the editor, rather than inside the night hours sandboxes kept until 2026-12-22."),
	minutes: number$3().int().positive().optional().describe("How many minutes nobody had to have been at the editor. Absent where you had said you were leaving (`left`), and on a card from before 2026-12-22, when it was always 30."),
	left: literal(true).optional().describe("Present when you had said you were leaving, so there was no wait.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/turn-break.js
var TurnBreakSchema = _enum$1([
	"limit",
	"outage",
	"stopped",
	"memory",
	"memoryKill"
]);
var HeldEndingSchema = _enum$1([
	"limit",
	"outage",
	"stopped",
	"flagged"
]);
var LimitPolicySchema = _enum$1([
	"wait",
	"resend",
	"move"
]);
var RetryPolicySchema = _enum$1(["wait", "retry"]);
object$1({
	limit: LimitPolicySchema.optional(),
	outage: RetryPolicySchema.optional(),
	stopped: RetryPolicySchema.optional()
});
var RoomPolicySchema = _enum$1(["wait", "resend"]);
var MemoryKillPolicySchema = _enum$1(["wait", "resume"]);
var TurnBreakPolicySchema = _enum$1([
	"wait",
	"resend",
	"move",
	"retry",
	"resume"
]);
var MemoryKillMarkSchema = boolean$2().optional().describe("Killed because the sandbox ran out of memory: the answer that decides whether it goes again by itself is the memory kill's (wait, or resume once memory has stayed free), not the stop's. Absent for every other hold.");
var RetryLadderSchema = object$1({
	made: number$3().int().min(0).describe("Automatic re-runs already sent for this turn."),
	max: number$3().int().min(1).describe("How many the ladder may send before it stands down.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/models/harness/harness-profile.js
var HarnessProfileSchema = _enum$1([
	"strong",
	"standard",
	"lean"
]).describe("How much harness a turn gets: `strong` the whole of it (a frontier model on its vendor's own wire), `standard` a shorter prompt and no tool search (a hosted open-weight model, an endpoint nothing is known about), `lean` a short imperative prompt, the core tools alone and no orchestration (a local server, a small window, a model that failed a tool call).");
HarnessProfileSchema.options;
var EndpointHarnessSchema = object$1({
	profile: HarnessProfileSchema.optional().describe("The harness profile every model of this endpoint runs on, over what the sandbox would work out. Absent leaves it to the sandbox."),
	models: record$1(string$2().min(1).max(300), HarnessProfileSchema).optional().describe("The harness profile of single models, by the id the endpoint's catalog names them with; one named here wins over the endpoint's own.")
});
var ENDPOINT_HARNESS_TEXT_MAX = 16384;
var endpointHarnessTextIssues = (text) => {
	if (text.trim() === "") return [];
	const unparsed = Symbol("unparsed");
	const value = parseJsonOr(text, unparsed);
	if (value === unparsed) return ["Harness must be a JSON object, such as {\"profile\": \"lean\"}."];
	const parsed = EndpointHarnessSchema.safeParse(value);
	return parsed.success ? [] : parsed.error.issues.map((issue) => issue.path.length === 0 ? issue.message : `${issue.path.join(".")}: ${issue.message}`);
};
string$2().max(ENDPOINT_HARNESS_TEXT_MAX).superRefine((text, ctx) => {
	for (const message of endpointHarnessTextIssues(text)) ctx.addIssue({
		code: "custom",
		message: `Harness: ${message}`
	});
}).describe("Which harness profile the endpoint's turns run on, over what the sandbox works out, as JSON: {\"profile\": \"strong\" | \"standard\" | \"lean\", \"models\": {\"<exact model id>\": \"strong\" | \"standard\" | \"lean\"}}.");
_enum$1(["verified", "failed"]);
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/time/turn-time.js
var ms = (what) => number$3().int().nonnegative().optional().describe(what);
var TurnTimePartsSchema = object$1({
	model: ms("The model reading, thinking and writing: no call of the turn's own was running."),
	provider: ms("Waiting out the provider's errors (overloaded, rate limited) before asking again."),
	commands: ms("Shell commands running: builds, tests, scripts."),
	memory: ms("Heavy commands held before they started because the sandbox or its machine was short of memory."),
	delegated: ms("Waiting on subagents and background commands."),
	person: ms("Waiting on a person: a question, a plan, a hand-off."),
	tools: ms("Every other tool: files, search, browsers, the owner's computers."),
	sandbox: ms("The sandbox's own work: preparing the turn before its first request, and its hooks around each call.")
});
object$1({
	wallMs: number$3().int().nonnegative().describe("From the turn's start to its end, in milliseconds."),
	parts: TurnTimePartsSchema.describe("The wall time split by what held the turn, in milliseconds; a part that took none is left out."),
	slowest: array$1(object$1({
		name: string$2(),
		target: string$2().optional(),
		ms: number$3().int().nonnegative()
	})).max(3).optional().describe("The turn's longest calls, longest first.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/events/sandbox-notice.js
var WorktreeSyncCauseSchema = _enum$1([
	"turn-open",
	"answer",
	"between-tools"
]);
var NoticeCodeSchema = object$1({
	code: string$2().describe("Which of the sandbox's notices this row is, by name. A reader that does not know the name shows the row's text."),
	params: record$1(string$2(), union$1([
		string$2(),
		number$3(),
		boolean$2()
	])).optional().describe("The facts the notice was worded from, by name: counts, names, and the provider's own sentence where the notice quotes one.")
});
var count = number$3().int().nonnegative();
var failure = {
	message: string$2(),
	error: string$2().optional(),
	own: boolean$2().optional()
};
var ResumeNoticeReasonSchema = _enum$1([
	"auth",
	"outage",
	"restart",
	"stopped",
	"memory",
	"limit",
	"switched",
	"carried",
	"trimmed",
	"summarized",
	"refused",
	"door",
	"overflow",
	"flagged",
	"continued"
]);
discriminatedUnion("code", [
	object$1({ code: literal("compacted") }),
	object$1({ code: literal("stopped") }),
	object$1({
		code: literal("workspaceRepaired"),
		params: object$1({ layers: count })
	}),
	object$1({
		code: literal("synced"),
		params: object$1({
			commits: count,
			blocked: string$2().optional(),
			cause: WorktreeSyncCauseSchema.optional(),
			base: string$2().optional()
		})
	}),
	object$1({ code: literal("intoParent") }),
	object$1({
		code: literal("intoParentClash"),
		params: object$1({ files: count })
	}),
	object$1({ code: literal("landHeld") }),
	object$1({
		code: literal("landConflict"),
		params: object$1({
			files: count,
			repos: string$2()
		})
	}),
	object$1({
		code: literal("landed"),
		params: object$1({
			deps: count.optional(),
			queued: boolean$2().optional(),
			land: string$2().optional()
		}).optional()
	}),
	object$1({
		code: literal("retrying"),
		params: object$1({
			...failure,
			attempt: count,
			of: count
		})
	}),
	object$1({
		code: literal("retried"),
		params: object$1({
			...failure,
			made: count,
			of: count
		})
	}),
	object$1({
		code: literal("outageWaiting"),
		params: object$1(failure)
	}),
	object$1({
		code: literal("renewing"),
		params: object$1(failure)
	}),
	object$1({
		code: literal("renewalWithdrawn"),
		params: object$1(failure)
	}),
	object$1({
		code: literal("reconnect"),
		params: object$1(failure)
	}),
	object$1({
		code: literal("undelivered"),
		params: object$1({
			...failure,
			unattended: boolean$2().optional()
		})
	}),
	object$1({
		code: literal("stoppedPartway"),
		params: object$1({
			...failure,
			switchModel: boolean$2().optional()
		})
	}),
	object$1({
		code: literal("kept"),
		params: object$1({
			...failure,
			memory: boolean$2().optional()
		})
	}),
	object$1({
		code: literal("memoryHeld"),
		params: object$1(failure)
	}),
	object$1({
		code: literal("failed"),
		params: object$1(failure)
	}),
	object$1({ code: literal("questionDismissed") }),
	object$1({ code: literal("planApproved") }),
	object$1({ code: literal("keptPlanning") }),
	object$1({
		code: literal("watching"),
		params: object$1({
			note: string$2(),
			every: string$2()
		})
	}),
	object$1({
		code: literal("timeSet"),
		params: object$1({
			note: string$2(),
			after: string$2()
		})
	}),
	object$1({ code: literal("restartInterrupted") }),
	object$1({
		code: literal("keptWarm"),
		params: object$1({
			tokens: string$2(),
			span: string$2(),
			refreshes: count
		})
	}),
	object$1({
		code: literal("keptCold"),
		params: object$1({
			tokens: string$2(),
			span: string$2(),
			refreshes: count
		})
	}),
	object$1({
		code: literal("contextTrim"),
		params: object$1({
			window: string$2().optional(),
			omitted: string$2().optional(),
			base: boolean$2(),
			profile: HarnessProfileSchema.optional()
		})
	}),
	object$1({
		code: literal("resumed"),
		params: object$1({ reason: ResumeNoticeReasonSchema })
	}),
	object$1({
		code: literal("scheduledContinue"),
		params: object$1({ waited: string$2() })
	}),
	object$1({
		code: literal("timeSpent"),
		params: TurnTimePartsSchema.extend({ wallMs: count })
	}),
	object$1({
		code: literal("handedOff"),
		params: object$1({
			mode: _enum$1([
				"carry",
				"trim",
				"summary"
			]),
			tokens: string$2().optional(),
			from: string$2().optional(),
			cleared: count.optional(),
			model: string$2().optional(),
			fellBack: boolean$2().optional(),
			reason: string$2().optional()
		})
	}),
	object$1({
		code: literal("freshStart"),
		params: object$1({
			why: _enum$1([
				"budget",
				"cold",
				"asked",
				"cleared"
			]),
			from: string$2().optional(),
			model: string$2().optional(),
			summarized: boolean$2()
		})
	}),
	object$1({
		code: literal("switched"),
		params: object$1({
			segment: _enum$1([
				"provider",
				"account",
				"loop",
				"model"
			]),
			provider: string$2(),
			model: string$2().optional(),
			account: string$2().optional(),
			loop: string$2().optional(),
			fresh: boolean$2()
		})
	}),
	object$1({
		code: literal("accountMoved"),
		params: object$1({
			why: _enum$1([
				"refused",
				"spent",
				"reach",
				"cold"
			]),
			from: string$2(),
			to: string$2(),
			said: string$2().optional()
		})
	}),
	object$1({
		code: literal("installing"),
		params: object$1({
			ownCopy: boolean$2(),
			root: boolean$2().optional(),
			projects: string$2().optional(),
			more: count.optional()
		})
	})
]);
var TranscriptAgentNoticeSchema = object$1({
	level: _enum$1([
		"info",
		"warning",
		"error"
	]).describe("How loud it was said: a muted line, a warning or an error."),
	source: string$2().optional().describe("Who said it, when the runtime named one: the extension or plugin, as the runtime spells it. Absent when the runtime's loop said it itself."),
	sent: string$2().optional().describe("What the model was told along with this notice, where that differs from the line itself: disclosed under the row.")
});
literal("agent_status"), string$2().describe("Which entry: a later frame with the same key replaces it."), string$2().nullable().describe("The entry's words, one or more lines; null clears it. Every entry is gone once the turn ends, whatever it last said."), string$2().optional().describe("Who set it, when the runtime named one.");
literal("agent_notice"), string$2().describe("The words, as plain text."), { ...TranscriptAgentNoticeSchema.shape }, number$3().int().positive().optional();
var TranscriptWatchWakeSchema = object$1({
	outcome: _enum$1([
		"met",
		"timeout",
		"restart-expired",
		"broken",
		"due"
	]).describe("How the watch ended: the condition held, the deadline passed, a restart cut it short, its check could not run any more, or a time the agent set itself came (`due`)."),
	note: string$2().describe("The agent's own line on what it was waiting for."),
	elapsed: string$2().describe("How long the watch stood, already worded ('43m'): carried rather than recomputed, since the arming instant is not on the row."),
	sent: string$2().describe("The whole prompt the model was woken with, disclosed under the row.")
});
var TranscriptNeedWakeSchema = object$1({
	outcome: _enum$1(["met", "declined"]).describe("How the need ended: a person gave it, or said no."),
	title: string$2().describe("The need, as its card leads with it."),
	id: string$2().describe("The need's handle, which its live card is keyed by."),
	sent: string$2().describe("The whole prompt the model received, disclosed under the row.")
});
var TranscriptSandboxSenderSchema = object$1({
	sent: _enum$1([
		"task",
		"followUp",
		"note"
	]).describe("What it sent: a task it handed over, a follow-up to one, or a note into a running conversation."),
	address: string$2().optional().describe("The sandbox's address, where the words name one: a contact's."),
	person: string$2().optional().describe("The person the sandbox acted for, where it was not acting for itself."),
	files: number$3().int().optional().describe("How many files a note left waiting in Messages.")
});
var TranscriptAgentWordsSchema = object$1({
	kind: _enum$1(["peer", "child"]).describe("Who sent it: another conversation in the workspace, another sandbox's agent (`sandbox`), or a subagent this one started."),
	from: string$2().describe("The sending conversation's id; for another sandbox its address, or its name where the words give no address."),
	title: string$2().optional().describe("The sender's title, when it had one; another sandbox's name here."),
	sandbox: TranscriptSandboxSenderSchema.optional().describe("The other sandbox a peer's words came from; absent for a conversation in this workspace."),
	failed: boolean$2().optional().describe("A child's report on a turn that failed rather than finished."),
	machine: string$2().optional().describe("The runner a child's turn ran on; absent for a child that ran in this sandbox."),
	review: _enum$1(["review", "test"]).optional().describe("A child's report from a code review or test pass a person opened on this conversation's work, not a subagent it spawned."),
	sent: string$2().describe("The whole prompt the model received, disclosed under the row.")
});
var ChildNewsKindSchema = _enum$1([
	"movedHere",
	"stopped",
	"restarted",
	"otherModel",
	"fellBack",
	"working",
	"notStarted",
	"allowed",
	"messageLost",
	"answerLost",
	"question",
	"landed",
	"landConflict",
	"drift",
	"waiting"
]);
var ChildBlockerStandsSchema = _enum$1([
	"held",
	"failed",
	"cancelled",
	"gone"
]);
var ChildBlockerSchema = object$1({
	child: string$2().describe("The sibling's id."),
	stands: ChildBlockerStandsSchema.describe("Why it keeps the subagent waiting.")
});
var TranscriptChildNewsSchema = object$1({
	kind: ChildNewsKindSchema.describe("What became of the subagent."),
	from: string$2().describe("The subagent's id."),
	title: string$2().optional().describe("The subagent's title, when the news named one."),
	runner: string$2().optional().describe("The runner it could not start on (movedHere)."),
	model: string$2().optional().describe("The model it runs on now, where that is the news (otherModel, fellBack)."),
	blockers: array$1(ChildBlockerSchema).optional().describe("The siblings that keep it from starting by itself, and how each stands (waiting)."),
	cause: string$2().optional().describe("Why, in the sandbox's own words, where the news says: the same words for every subagent one cause hit, so a reader says it once."),
	sent: string$2().describe("The whole prompt the model received, disclosed under the row.")
});
var TranscriptEditorContextSchema = object$1({
	file: string$2().describe("The file open in the editor, as a workspace path."),
	startLine: number$3().int().min(1).optional().describe("First selected line, counting from one."),
	endLine: number$3().int().min(1).optional().describe("Last selected line, counting from one.")
});
var ReviewLevelSchema = _enum$1([
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
]);
var ReviewFindingSchema = object$1({
	file: string$2().describe("The file the finding is in, as the reviewer named it: relative to the checkout, or absolute."),
	line: number$3().int().positive().optional().describe("The 1-based line it anchors to."),
	endLine: number$3().int().positive().optional().describe("The last line of the range it covers, where the reviewer named a range."),
	summary: string$2().describe("The defect in one sentence."),
	title: string$2().optional().describe("The finding as a short label, for a row that has no room for the sentence."),
	scenario: string$2().optional().describe("The concrete inputs or state that lead to the wrong output or the crash."),
	body: string$2().optional().describe("The reviewer's own explanation of the finding, where it wrote one beyond the summary."),
	category: string$2().optional().describe("What kind of finding it is: correctness, simplification, efficiency, and so on."),
	verdict: _enum$1(["CONFIRMED", "PLAUSIBLE"]).optional().describe("Whether a verification pass reproduced it, or only found it believable."),
	priority: number$3().int().min(0).max(3).optional().describe("How urgent the reviewer rated it: 0 is the most urgent, as Codex's P0 to P3."),
	outcome: _enum$1([
		"fixed",
		"skipped",
		"no_change_needed"
	]).optional().describe("What happened to it, on a review re-reported after its fixes were applied.")
});
var ReviewFindingsSchema = object$1({
	id: string$2().min(1).describe("The review's own id: a re-report of the same review (its fixes applied) carries it again and redraws the card."),
	source: _enum$1(["claude", "codex"]).describe("Which harness's reviewer reported it."),
	level: ReviewLevelSchema.optional().describe("The effort the review ran at, where the reviewer has levels."),
	findings: array$1(ReviewFindingSchema).describe("What it found, most severe first. Empty when nothing survived."),
	superseded: boolean$2().optional().describe("A later report of this review stands further down the conversation, so this one is drawn folded.")
});
var ROW_ARTIFACTS = {
	artifacts: array$1(object$1({
		name: string$2().describe("The file or folder as the message writes it, without a line number or a closing slash (text/files/file-mentions.ts mentionKey)."),
		path: string$2().describe("Its workspace path.")
	})).optional().describe("The files and folders in the artifacts folder these words name, as they were found when the turn ended. A reader links a name to its path without having to guess which file was meant. Absent while the turn runs, when nothing there is named, and on rows written before the sandbox looked."),
	made: array$1(string$2()).optional().describe("Files the turn made or changed in the artifacts folder for a person to open, by workspace path, the last written last. On the turn's closing message, whether or not its words name them. Absent while the turn runs, when it left nothing there, and on rows written before the sandbox looked.")
};
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/events/transcript.js
var PlanStatusSchema = _enum$1([
	"pending",
	"approved",
	"rejected",
	"cancelled"
]);
var QuestionStatusSchema = _enum$1([
	"pending",
	"answered",
	"cancelled"
]);
var PermissionStatusSchema = _enum$1([
	"pending",
	"allowed",
	"always",
	"everything",
	"denied",
	"cancelled"
]);
var HelpStatusSchema = _enum$1([
	"pending",
	"helped",
	"declined",
	"cancelled"
]);
var OfferStatusSchema = _enum$1([
	"pending",
	"approved",
	"skipped",
	"cancelled"
]);
var CapabilityOfferStatusSchema = _enum$1([
	"pending",
	"connecting",
	"skipped",
	"cancelled"
]);
var TranscriptPlanSchema = object$1({
	...planRequest,
	status: PlanStatusSchema.describe("Where the decision stands."),
	night: NightAnswerSchema.optional().describe("Present when the sandbox approved it while the owner was away, rather than a person.")
});
var TranscriptQuestionSchema = object$1({
	...questionRequest,
	status: QuestionStatusSchema.describe("Where the answer stands."),
	answers: record$1(string$2(), array$1(string$2())).optional().describe("What was chosen, keyed by the question, with the chosen labels or the user's own words."),
	attachments: record$1(string$2(), array$1(string$2())).optional().describe("Files the user attached to their own-words answer, keyed by the question, as workspace-relative paths."),
	night: NightAnswerSchema.optional().describe("Present when the sandbox answered it while the owner was away, rather than a person: with the agent's own recommendation, or by keeping it until they were back.")
});
var TranscriptPermissionSchema = PermissionAskSchema.extend({
	...permissionRequest,
	status: PermissionStatusSchema.describe("Where the decision stands.")
});
var TranscriptBrowserHelpSchema = object$1({
	...browserHelpRequest,
	status: HelpStatusSchema.describe("How the hand-over ended.")
});
var TranscriptTerminalHelpSchema = object$1({
	...terminalHelpRequest,
	status: HelpStatusSchema.describe("How the hand-over ended.")
});
var TranscriptCapabilityOfferSchema = object$1({
	...capabilityOfferRequest,
	status: CapabilityOfferStatusSchema.describe("Where the decision stands."),
	outcome: CapabilityOutcomeSchema.optional().describe("How an accepted ask's setup ended (the capability_outcome frame).")
});
var TranscriptPaymentOfferSchema = object$1({
	...paymentOfferRequest,
	status: OfferStatusSchema.describe("Where the decision stands."),
	receipt: PaymentReceiptSchema.optional().describe("How the approved payment ended (the payment_receipt frame).")
});
var TranscriptCardOfferSchema = object$1({
	...cardOfferRequest,
	status: OfferStatusSchema.describe("Where the decision stands."),
	receipt: CardReceiptSchema.optional().describe("Whether the approved purchase's card was made (the card_receipt frame).")
});
var TranscriptCredentialOfferSchema = object$1({
	...credentialOfferRequest,
	status: OfferStatusSchema.describe("Where the decision stands."),
	receipt: CredentialReceiptSchema.optional().describe("Who released it, or that somebody refused (the credential_receipt frame).")
});
var TranscriptPageAskSchema = object$1({
	...pageAskRequest,
	status: QuestionStatusSchema.describe("Where the answer stands."),
	value: string$2().optional().describe("What the page sent back, as JSON text.")
});
var TranscriptToolSchema = lazy(() => object$1({
	id: string$2().describe("The call's id."),
	name: string$2().describe("Which tool."),
	category: ToolKindSchema.describe("What kind of thing it does: read, edit, delete, move, search, run, think, fetch. Named the same way whatever the backend called the tool."),
	status: ToolCallStatusSchema.describe("How it went."),
	target: string$2().optional().describe("What it acted on, in one line: a file, a command, an address."),
	description: string$2().optional().describe("The agent's own words for what the call does, where its input carried them beside a target (a shell command's description)."),
	locations: array$1(ToolCallLocationSchema).optional().describe("The files it touched."),
	content: array$1(ToolCallContentSchema).optional().describe("What it produced: text, a change to a file, or a picture."),
	children: array$1(TranscriptToolSchema).optional().describe("Calls a delegated subagent made, nested under the call that started it, so a reopened conversation redraws the delegation rather than collapsing it into one result."),
	nested: number$3().int().nonnegative().optional().describe("How many calls sit under this one, present in place of `children` when they were left behind. A transcript page does that, since a settled delegation draws collapsed; ask for the call's own children to fill it in."),
	thinking: string$2().optional().describe("What the agent was reasoning about around this call."),
	subagent: TranscriptSubagentSchema.optional().describe("The helper this call started, as the daemon's registry sees it: what it is, how it is going, what it has spent. What a card can say about a backgrounded child whose result is minutes away."),
	input: string$2().optional().describe("What the call was given, as JSON text cut to a few kilobytes, on a call whose input names no one-line target: an MCP tool's arguments, a delegation's prompt. Read afterwards to learn what was asked when the card alone cannot say."),
	server: string$2().optional().describe("The MCP server the call went to, where its name does not say: `web`'s browser, an account's `browser` server and a device all show as Browser calls."),
	startedAt: number$3().optional().describe("When the call was seen, in milliseconds. Absent on calls recorded before cards were stamped."),
	endedAt: number$3().optional().describe("When its result arrived, in milliseconds; absent while it runs, and on a call whose result never came."),
	exitCode: number$3().int().optional().describe("A command's exit code, where the runtime reports one as a number rather than in its output.")
}));
var TranscriptSubagentSchema = object$1({
	id: string$2().optional().describe("Its own id, where that is not the card's: a spawned subagent is named by its own conversation, which is what the roster, `wait` and its own chat call it. Absent, the card's id is its id, as it is for one the runtime started in-process."),
	kind: SubagentKindSchema,
	agentType: string$2().optional(),
	description: string$2().optional(),
	model: string$2().optional(),
	provider: string$2().optional(),
	background: boolean$2().optional(),
	status: SubagentStatusSchema,
	tokens: number$3().optional(),
	toolUses: number$3().optional(),
	lastTool: string$2().optional(),
	summary: string$2().optional(),
	error: string$2().optional(),
	verification: SubagentVerificationSchema.optional(),
	sdk: SubagentSdkRecordSchema.optional().describe("Where the Claude runtime keeps this in-process subagent's own record, so its whole run reads back once nothing in memory remembers it. Absent for every other kind, and until the daemon has paired it.")
});
var TranscriptBackgroundJobSchema = object$1({
	id: string$2().describe("The daemon's handle for the job, which its live state on the conversation's card is keyed by."),
	label: string$2().describe("What the job is, in the agent's own words when it gave any, else its command on one line."),
	command: string$2().describe("The command as the agent wrote it, folded to one line."),
	startedAt: number$3().describe("When it started, in milliseconds.")
});
var TurnNoteSchema = object$1({
	title: string$2().describe("The one line a reader sees, on a row that opens to the text below."),
	text: string$2().describe("The note itself, which is also exactly what the model was told.")
});
var TranscriptUsageSchema = object$1({
	costUsd: number$3().optional(),
	inputTokens: number$3().optional(),
	outputTokens: number$3().optional(),
	durationMs: number$3().optional(),
	numTurns: number$3().optional()
});
var TranscriptRowSchema = object$1({
	role: _enum$1([
		"user",
		"assistant",
		"notice"
	]).describe("Who said it. A notice is neither side: it is something that happened to the turn, recorded so a reopened conversation can say it. Without those, a turn a provider refused ends on the user's message and reads as broken."),
	text: string$2().describe("The words."),
	rowId: string$2().optional().describe("The row's own id: the same on the live turn's copy, every change to it, the record, and a reader's own copy, so a reader updates the row it already holds instead of matching it by content. Rows recorded before rows had ids are named by their position (`@12`). Absent from a sandbox older than ids."),
	run: string$2().optional().describe("The run that produced this row. Present on everything a turn produced, absent on rows written outside one. A client draws a run's rows over whatever it already holds for that run, which is what this identifies; content cannot, because the last row of a live run keeps growing."),
	sentAt: number$3().optional().describe("When it was sent, in milliseconds. On the user's rows only; the agent's own rows and notices carry `openedAt`."),
	openedAt: number$3().optional().describe("When an assistant bubble or a notice opened, in milliseconds, as the daemon folded the frame that started it. Absent on user rows, which carry `sentAt`, and on rows recorded before rows were stamped."),
	messageId: string$2().optional().describe("The message's own id, on the rows of messages sent to the agent: what its sender named it, or what the sandbox did. A rewind names the message by it, and the same id sent again is recognised rather than delivered twice."),
	attachments: array$1(string$2()).optional().describe("Files attached to this message, as workspace paths."),
	editorContext: TranscriptEditorContextSchema.optional().describe("The file, and lines if any, the person had open in the editor and sent along."),
	checkpointId: string$2().optional().describe("The saved point this message can be rewound to. Looked up on each read rather than stored, so what is offered is exactly what is still there to go back to."),
	rewindIndex: number$3().int().nonnegative().optional().describe("This message's position in the conversation's record, which is how a rewind names it. Present only beside a checkpoint."),
	...ROW_ARTIFACTS,
	thinking: string$2().optional().describe("What the agent was reasoning about."),
	tools: array$1(TranscriptToolSchema).optional().describe("The tool calls this part of the turn made."),
	todos: array$1(TodoItemSchema).optional().describe("The agent's task checklist, as of this bubble."),
	usage: TranscriptUsageSchema.optional().describe("What the turn cost, on the bubble its answer ended in."),
	notes: array$1(TurnNoteSchema).optional().describe("What the sandbox added to this message before the model saw it. Carried on the message rather than as rows of their own, because they genuinely were part of what was sent."),
	speaker: TurnSpeakerSchema.optional().describe("Who sent this message, as the sandbox verified it. Absent where it does not say."),
	errand: TurnErrandSchema.optional().describe("What this message is for, when the sandbox or the app composed it rather than a person typing it. Absent on a person's own words."),
	placed: boolean$2().optional().describe("A person wrote this in the agent's voice, with no turn behind it. Marked for the human re-reading the conversation months later, so their own words do not pass as the agent's. The agent itself never sees the mark."),
	noticeAction: _enum$1([
		"landHold",
		"depsInstall",
		"watchStop",
		"sandboxMemory",
		"sendAnyway",
		"sendAgain",
		"switchModel"
	]).optional().describe("A one-press follow-up this notice offers, by name. The chat decides what it does and whether it still applies."),
	sandboxHeld: boolean$2().optional().describe("The sandbox kept this refused turn whole, its message still above, so the notice's press runs that turn again instead of letting the conversation's queue go, which never held these words."),
	noticeWait: _enum$1([
		"credentialRenewal",
		"chatRoute",
		"watch"
	]).optional().describe("The wait this notice describes, by name, so a reader can say whether it is still on."),
	noticeWaitId: string$2().optional().describe("Which instance of the wait this notice names, for a kind that can have several running at once."),
	noticeCode: NoticeCodeSchema.optional().describe("Which of the sandbox's own notices this row is, and the facts it was worded from, so a reader can say it in the reader's own language. The text stays the English sentence."),
	agentNotice: TranscriptAgentNoticeSchema.optional().describe("This notice was said by the agent's runtime or one of its extensions rather than by the sandbox: how loud, and who said it."),
	plan: TranscriptPlanSchema.optional().describe("The plan this row asked approval for, and the answer."),
	question: TranscriptQuestionSchema.optional().describe("The questions this row asked, and the picks that answered them."),
	permission: TranscriptPermissionSchema.optional().describe("The tool this row asked permission for, and the decision."),
	browserHelp: TranscriptBrowserHelpSchema.optional().describe("The browser hand-over this row asked for, and how it ended."),
	terminalHelp: TranscriptTerminalHelpSchema.optional().describe("The terminal hand-over this row asked for, and how it ended."),
	capabilityOffer: TranscriptCapabilityOfferSchema.optional().describe("The capability setup this row asked for, the decision, and the outcome."),
	paymentOffer: TranscriptPaymentOfferSchema.optional().describe("The payment this row asked for, the decision, and the receipt."),
	cardOffer: TranscriptCardOfferSchema.optional().describe("The card purchase this row asked for, the decision, and whether its card was made."),
	watchWake: TranscriptWatchWakeSchema.optional().describe("The condition watch that woke this conversation, and the prompt it was woken with."),
	need: NeedSchema.optional().describe("Something the agent asked a person for, as it was when raised. Its live state (answered, met) is read by its id, since it outlives the turn."),
	needWake: TranscriptNeedWakeSchema.optional().describe("The answered need that reached this conversation, and the prompt it came as."),
	agentWords: TranscriptAgentWordsSchema.optional().describe("Another agent's words that reached this conversation, whose they are, and the prompt they came as."),
	childNews: TranscriptChildNewsSchema.optional().describe("What the sandbox told this conversation about one of its subagents (a move, a stop, a message that did not go), and the prompt it came as."),
	backgroundJob: TranscriptBackgroundJobSchema.optional().describe("The background job this row marks the start of."),
	page: PageSchema.optional().describe("A page the agent showed here, drawn inline."),
	review: ReviewFindingsSchema.optional().describe("A code review's findings the agent reported here, drawn inline."),
	pageAsk: TranscriptPageAskSchema.optional().describe("A page the agent asked to be answered on, and what it sent back."),
	credentialOffer: TranscriptCredentialOfferSchema.optional().describe("The gated credential this row asked to use, who may release it, and who did.")
});
var patchRowId = string$2().optional().describe("The id of the row this changes. A reader holding a row by that id changes it there, wherever it sits; `index` is for one that does not.");
discriminatedUnion("op", [
	object$1({
		op: literal("append").describe("A new row at the end."),
		row: TranscriptRowSchema
	}),
	object$1({
		op: literal("replace").describe("This row, whole, in place of the one at that index."),
		index: number$3().int().nonnegative(),
		rowId: patchRowId,
		row: TranscriptRowSchema
	}),
	object$1({
		op: literal("drop").describe("The row at that index is gone: it was opened and never written into."),
		index: number$3().int().nonnegative(),
		rowId: patchRowId
	}),
	object$1({
		op: literal("text").describe("More of the agent's prose, onto that row's text."),
		index: number$3().int().nonnegative(),
		rowId: patchRowId,
		text: string$2()
	}),
	object$1({
		op: literal("thinking").describe("More of the agent's reasoning, onto that row's thinking."),
		index: number$3().int().nonnegative(),
		rowId: patchRowId,
		text: string$2()
	}),
	object$1({
		op: literal("toolThinking").describe("More of a delegated subagent's reasoning, onto the thinking of the card that started it."),
		index: number$3().int().nonnegative(),
		rowId: patchRowId,
		id: string$2().describe("The card's id, matched wherever it nests."),
		text: string$2()
	}),
	object$1({
		op: literal("tool").describe("A tool card's own fields: new, or the latest state of one already there, matched by id wherever it nests. Carries no `children` or `thinking`; a card already there keeps its own."),
		index: number$3().int().nonnegative(),
		rowId: patchRowId,
		tool: TranscriptToolSchema,
		parent: string$2().optional().describe("The card this one nests under, when it is a delegated subagent's own call.")
	})
]);
object$1({ messages: array$1(TranscriptRowSchema).describe("The conversation, in order. Each block of the agent's prose is its own message with the tools that block introduced, which is what reproduces the way it actually unfolded.") });
var TurnEndingSchema = object$1({
	reason: HeldEndingSchema.describe("Which ending left the work here: a Stop or a daemon killed under the turn, a spent usage allowance, a provider that refused it, or the provider's safety classifier stopping it partway."),
	resetsAt: number$3().optional().describe("When the spent allowance reopens, in epoch seconds. Absent for every ending that names no instant, and for a provider that publishes none."),
	held: object$1({
		ran: boolean$2().describe("Whether the held turn got anywhere before it was refused, which is a different sentence from one refused at the door."),
		contextTokens: number$3().optional().describe("How much context a press that keeps the session re-reads once, on this account at the reset or carried to another. Absent when no usage frame measured it."),
		handoffTokens: number$3().optional().describe("What a press that opens a fresh session pays instead: the capped record plus the sandbox's measured brief, counted at the failure."),
		moving: string$2().optional().describe("The account the owner's policy is already moving this turn to, when it is; the surface then reports the move rather than offering a press."),
		handoff: HandoffOfferSchema.optional().describe("How the held turn can continue once its cache is cold: carry the session, trim it, or summarise it, which one the sandbox suggests, and which one a person picked. Absent where there is nothing to carry."),
		pressOnly: boolean$2().optional().describe("Only a press sends it again: no standing answer re-runs it, whatever the conversation's answer to its wall says, since it reached its own ceiling or ended incomplete. Absent for every other hold."),
		memoryKill: MemoryKillMarkSchema
	}).optional().describe("Present when the daemon still holds the refused turn whole, so a press re-runs it rather than appending a message after it."),
	scheduled: boolean$2().optional().describe("Whether something other than the user is already booked to send this turn again, so the surface reports the wait instead of offering a press."),
	nextAt: number$3().optional().describe("When the booked send actually fires, in epoch seconds. Present only with `scheduled`; absent for a booking that fires on the next pass, which is 'now' to a reader."),
	retries: RetryLadderSchema.optional().describe("How many automatic re-runs a stopped turn has already had, of how many. Absent before its first; equal counts mean the ladder is spent and only a press sends it again.")
});
object$1({ children: array$1(TranscriptToolSchema).describe("The calls the delegated agent made, in the order it made them.") });
object$1({
	title: string$2(),
	sharedAt: number$3(),
	detail: ShareDetailSchema,
	messages: array$1(TranscriptRowSchema)
});
var AgentPressSchema = discriminatedUnion("kind", [object$1({ kind: literal("none") }).describe("Nothing to continue: the last turn finished, runs now, or ended on something to repair first."), object$1({
	kind: literal("continue"),
	ending: TurnEndingSchema.describe("How the last turn ended, which says what the press does: re-run the turn the daemon holds, or carry the session on.")
})]).describe("What a person's Continue does for this conversation now, as the daemon reads it.");
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/agent-board.js
var FleetLaneSchema = _enum$1([
	"attention",
	"active",
	"finished"
]);
var BoardPlaceSchema = object$1({
	lane: FleetLaneSchema.describe("The lane its own standing files it in: `attention` waits on a person, `active` is working or goes on by itself, `finished` is over."),
	rides: object$1({
		under: string$2().describe("The conversation it rides under: the one that started it, or the latest run of the same automation or extension job. That one may ride under another; the card is the one at the top that rides under none."),
		asks: FleetLaneSchema.describe("The lane it asks that card to stand in, which goes in the most urgent one any of its riders ask for or its own: `attention` calls the reader through the card, `finished` asks nothing (over, or a stop its starter has already moved past).")
	}).optional().describe("Set when it is drawn in another card's tray rather than as a card of its own. Under a conversation you are not shown, it is a card of its own in its `lane`.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/opening-extension.js
var OpeningExtensionSchema = object$1({
	id: string$2().min(1).describe("The extension, as publisher.name."),
	job: string$2().min(1).optional().describe("The job the opening turn ran for (`job`, else `runRole`), when it named one.")
});
var OutputFieldSchema = object$1({
	name: string$2().regex(/^[a-zA-Z_][a-zA-Z0-9_]{0,39}$/),
	type: _enum$1([
		"string",
		"number",
		"boolean",
		"string[]"
	]),
	description: string$2().min(1),
	required: boolean$2()
});
var duplicateOutputFieldNames = (fields) => {
	const seen = /* @__PURE__ */ new Set();
	const repeated = /* @__PURE__ */ new Set();
	for (const field of fields) {
		if (seen.has(field.name)) repeated.add(field.name);
		seen.add(field.name);
	}
	return [...repeated];
};
var OutputFieldsSchema = array$1(OutputFieldSchema).min(1).max(16).superRefine((fields, context) => {
	for (const name of duplicateOutputFieldNames(fields)) context.addIssue({
		code: "custom",
		message: `Output field names must be unique; "${name}" is repeated.`
	});
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/loops.js
var LoopContextSchema = _enum$1(["fresh", "continue"]);
var LoopOutputSchema = discriminatedUnion("kind", [
	object$1({ kind: literal("none").describe("It produces nothing but its work. The classic make the suite pass: what it leaves behind is a passing suite, and asking it to also file a report is asking it to spend a round on paperwork.") }),
	object$1({ kind: literal("claim").describe("Each round says whether it is done and why. Structured prose: done is a value read rather than a sentence interpreted. Self-assessment, so advisory by construction; it exists because plenty of goals have no command that could check them.") }),
	object$1({
		kind: literal("json").describe("Each round writes a real answer in a shape you declared. This is the one that makes a step's output usable as the next step's input: a paragraph mentioning three files cannot be fed to anything, a list of three files can."),
		fields: OutputFieldsSchema.describe("The shape that answer has to match.")
	})
]);
var LoopCheckSchema = discriminatedUnion("kind", [object$1({
	kind: literal("command").describe("Run something and see if it passes. Deterministic, free, and the only signal here whose answer does not come from a model. A passing test suite beats any amount of self-report."),
	command: string$2().min(1).describe("The command to run in the conversation's own tree. Exiting cleanly means satisfied.")
}), object$1({
	kind: literal("judge").describe("Put the question to a separate model with no tools, which reads the round's own report and rules on it, having done none of the work and nothing invested in its being finished."),
	rubric: string$2().min(1).describe("What that judge is asked."),
	model: string$2().optional().describe("Which model judges. Leave it out for the cheap one the other small jobs use.")
})]);
object$1({
	done: boolean$2().describe("Whether the goal is met. Reading this is the whole point of the file."),
	reason: string$2().describe("Why, in one line. The most-read sentence in the feature: the next round reads it first and the history shows it."),
	evidence: string$2().optional().describe("What was checked to know that. Optional, so a round with nothing to point at says so by leaving it out rather than by inventing a sentence."),
	data: record$1(string$2(), unknown$1()).optional().describe("The declared answer, for a loop that asked for one, checked against the shape it declared."),
	remaining: number$3().int().min(0).optional().describe("How many items are still open after this round, when the work is a list (a backlog, failing tests, unfinished steps). Zero means done. Left out when the work is not countable.")
});
var LOOP_ITERATIONS_MAX = 50;
var LoopSchema = object$1({
	conversationId: ConversationIdSchema.describe("The conversation to loop. It need not exist yet: naming a fresh one opens it, which is what lets run this until it passes be the first thing you ever say."),
	goal: string$2().min(1).describe("What done means, in your words. It goes into every round's instructions and into the judge's question, so the model is told the bar rather than left to infer it."),
	prompt: string$2().min(1).describe("What each round is asked to do. The suite passes is the goal; run the tests, take the top failure, fix it is the instruction."),
	context: LoopContextSchema.describe("How each round meets the last. Starting fresh makes the files the memory rather than the conversation, so the twentieth round reads the tree as clearly as the first, and costs a re-read each time. Carrying on is cheaper and keeps the reasoning, which suits a short polish-this loop and degrades on long ones: a session that has spent eleven rounds arguing for its own approach is the worst available judge of whether that approach is finished."),
	output: LoopOutputSchema,
	checks: array$1(LoopCheckSchema).describe("What else has to be true, all of them together. A list because the suite passes and the report is written is a real bar, and running it as two loops would do the work twice."),
	maxIterations: number$3().int().min(1).max(LOOP_ITERATIONS_MAX).describe("How many rounds before it gives up. A loop that has not got there in fifty is not one round short of it."),
	maxSpendUsd: number$3().positive().optional().describe("A ceiling on what the whole loop may spend, in dollars. Optional for a short loop somebody is watching, and strongly wanted otherwise: this is the first thing here that can keep spending with nobody pressing anything between rounds."),
	stallLimit: number$3().int().min(1).describe("Stop after this many rounds in a row that changed nothing on disk. The guard that matters most: a loop's failure is not runaway success, it is an agent re-reading the same three files, restating the same plan and declaring more work remains, eleven times. Every one of those rounds succeeds, so only the tree not moving catches it."),
	isolated: boolean$2().describe("Whether it works in the conversation's own private copy or in the shared tree. It also decides where a check runs: testing the shared tree would be testing code this loop has not merged yet."),
	agent: AgentProviderSchema.optional().describe("Which provider the rounds run on. Absent falls back to the conversation's own last choice."),
	harness: AgentHarnessSchema.optional().describe("Which agentic loop they run on."),
	account: string$2().optional().describe("Which account pays."),
	model: string$2().optional().describe("Which model."),
	actsAs: entryId.optional().describe("Which role the rounds act as. It matters here: every round is unwatched, and an unwatched turn naming no role reaches no signed-in account at all, so pinning one is how a loop gets hands."),
	worktreeBase: array$1(RepoBaseSchema).min(1).max(50).optional().describe("Pin the private copy to these exact commits, so a restart cannot quietly change what the loop is working on."),
	autoLand: boolean$2().optional().describe("Whether the work merges as it goes.")
});
`${STATE_DIR}`;
var LoopIterationSchema = object$1({
	n: number$3().int().min(1).describe("Which round this was."),
	at: number$3().describe("When it ran, in milliseconds."),
	outcome: _enum$1([
		"continue",
		"done",
		"error"
	]).describe("How the round ended, which is not the same question as how the loop did. A round that errored does not end the loop by itself: a failing turn is often exactly what the next round is meant to fix."),
	detail: string$2().optional().describe("What the check said, in its own words. What a run history is actually read for: why it kept going, and why it stopped."),
	costUsd: number$3().optional().describe("What the round cost, in dollars."),
	remaining: number$3().int().min(0).optional().describe("How many items the round said were still open, where it counted them."),
	changed: boolean$2().describe("Whether anything on disk moved. Three unchanged rounds in a row is the shape of a loop that is not working."),
	sessionId: string$2().optional().describe("The session it ran on, and the way from a history row to a readable record.")
});
var LoopStateSchema = _enum$1([
	"running",
	"done",
	"exhausted",
	"stalled",
	"overspent",
	"stopped",
	"error",
	"unpriced"
]);
object$1({ loops: array$1(LoopSchema.extend({
	state: LoopStateSchema.describe("How it ended, and each of these is a different thing to be told. Out of rounds says give it more room; stalled says it is not making progress and more room will not help. Overspent, stopped by a person, and the loop itself failing are all their own answers."),
	startedAt: number$3().describe("When it began, in milliseconds."),
	endedAt: number$3().optional().describe("When it ended, in milliseconds."),
	resumed: number$3().int().min(0).describe("How many times the sandbox restarted under it and picked it back up. Counted rather than flagged, so a loop whose round reliably kills the sandbox is not resurrected on every boot for ever."),
	detail: string$2().optional().describe("Why it ended, for the endings whose reason is not in their name."),
	iterations: array$1(LoopIterationSchema).describe("Every round, in order. Why it stopped at the fourth is the question a loop gets read for, and this is the answer.")
})).describe("Every loop this workspace has run, newest first, kept after they end.") });
object$1({ conversationId: ConversationIdSchema.describe("Which conversation's loop.") });
var LoopDesignSchema = object$1({
	id: entryId.describe("The design's id."),
	name: string$2().min(1).max(60).describe("What to call it. Short, because it has to be readable on a small badge."),
	description: string$2().max(280).optional().describe("What it is for, in one line. Optional, because a well-named loop has already said it."),
	prompt: string$2().optional().describe("What each round is asked to do, when that is worth saying separately from the goal. Absent means each round works towards the goal however it sees fit."),
	context: LoopContextSchema.describe("How each round meets the last: starting clean, or carrying on."),
	output: LoopOutputSchema.describe("What it has to produce."),
	checks: array$1(LoopCheckSchema).describe("What else has to be true."),
	maxIterations: number$3().int().min(1).max(LOOP_ITERATIONS_MAX).describe("How many rounds before it gives up."),
	maxSpendUsd: number$3().positive().optional().describe("A ceiling on what it may spend, in dollars."),
	stallLimit: number$3().int().min(1).describe("Stop after this many rounds in a row that changed nothing.")
});
object$1({ designs: array$1(LoopDesignSchema).describe("Saved loops: the machinery with the goal left out, so one design can be pointed at a different job every time.") });
object$1({
	design: LoopDesignSchema.describe("The design to write."),
	create: boolean$2().describe("Whether you mean to make a new one or replace an existing one, so an id that happens to collide cannot silently overwrite the one you had.")
});
object$1({ id: entryId.describe("Which saved loop.") });
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/proceed-without-asking.js
var proceedOverride = boolean$2().optional().describe("This conversation's own answer to whether it proceeds without asking for a go-ahead. Absent means it follows the conversation that started it, if another one did, else the guardrails' `agents.questions`.");
object$1({
	id: string$2().min(1).describe("Which conversation."),
	proceed: boolean$2().nullable().describe("Whether it carries on with its own recommendation instead of stopping for a go-ahead, from its next turn. Null clears its own answer, so it follows the conversation that started it or the guardrails again.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/auto-approve.js
var autoApproveMark = _enum$1(["own", "inherited"]).optional().describe("Whether every permission this conversation asks for is approved without asking anybody, the owner's hard rules included: `own` when it was marked itself, `inherited` when a conversation that started it was. Absent means its permission cards wait for a person as usual.");
object$1({
	ids: array$1(string$2().min(1)).min(1).max(500).describe("Which conversations."),
	on: boolean$2().describe("True marks each so its permission cards, and those of the subagents it starts, are approved without asking from now on, cards already waiting included. False takes each one's own mark off; a conversation started by one still marked keeps following that one.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/stranded-clone.js
var StrandedCloneSchema = object$1({
	dir: string$2().describe("The clone, as a folder relative to its own copy of the workspace."),
	uncommitted: number$3().describe("Files changed in it and never committed."),
	unpushed: number$3().describe("Commits in it its upstream does not have, or that no remote has when it follows none."),
	commits: number$3().optional().describe("Commits it holds at all, 0 for a repository `git init` made and nothing was committed in: what folding it would drop. Absent from a sandbox too old to count them."),
	parent: string$2().optional().describe("The workspace repository it sits inside, `root` for the workspace's own: where folding puts its files.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/text/emoji.js
var graphemes = new Intl.Segmenter(void 0, { granularity: `grapheme` });
var PICTOGRAPHIC = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u{20E3}]/u;
var isSingleEmoji = (text) => {
	if (text.length === 0 || text.length > 64 || !PICTOGRAPHIC.test(text)) return false;
	const segments = graphemes.segment(text)[Symbol.iterator]();
	return segments.next().done !== true && segments.next().done === true;
};
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/work-assurance.js
var TurnProofSchema = object$1({
	at: number$3().describe("When the turn that left this ended, in milliseconds."),
	verification: _enum$1([
		"verified",
		"unproven",
		"failing",
		"no-code"
	]).describe("Verified: a check it ran passed after its last edit to code. Failing: the last one it ran failed. Unproven: it changed code and ran nothing that checked it. No-code: it changed nothing a check could speak to."),
	check: string$2().optional().describe("The command that spoke, when one did, so a targeted test is never read as the whole suite."),
	unviewed: number$3().optional().describe("How many rendered files it changed (pages, components, styles) without looking at the result afterwards. Absent when none.")
});
var ReviewTallySchema = object$1({
	at: number$3().describe("When the turn that reported it ended, in milliseconds."),
	source: _enum$1(["claude", "codex"]).describe("Which harness's reviewer reported it."),
	findings: number$3().int().nonnegative().describe("How many findings it reported."),
	open: number$3().int().nonnegative().describe("How many of those no re-report has marked fixed or set aside yet. Equal to `findings` until the review is reported again with its fixes applied.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/left-open.js
var LeftOpenKindSchema = _enum$1([
	"work",
	"owner",
	"rollout"
]);
var LeftOpenItemSchema = object$1({
	id: string$2().describe("Names the item within its conversation, for setting it aside: stable for the same words."),
	text: string$2().describe("The item, one line, in the closing's own words or the sorting model's summary of them."),
	kind: LeftOpenKindSchema.optional().describe("work: something it did not do, or a bug it found and left; owner: a decision or action only a person can take; rollout: finished work waiting on a deploy, no longer listed. Absent where no model sorted it.")
});
var LeftOpenSchema = object$1({
	at: number$3().describe("When the turn that said it ended, in milliseconds."),
	run: string$2().describe("The run whose closing said it."),
	items: array$1(LeftOpenItemSchema).min(1).describe("What is still open, in the order the closing gave it.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	items: array$1(string$2().min(1)).optional().describe("The items to set aside, by id; every item when absent.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/agent-people.js
var ReactorSchema = object$1({
	email: string$2().describe("Who it was, as the sandbox verified them."),
	name: string$2().optional().describe("What to call them, when their sign-in carried a name. Absent leaves the address to stand for them."),
	at: number$3().describe("When they marked it, in milliseconds.")
});
var SessionOwnerSchema = object$1({
	email: string$2().describe("Who answers for this conversation, as the sandbox verified them."),
	name: string$2().optional().describe("What to call them, when the sign-in that made them its owner carried a name. Absent leaves the address to stand for them."),
	since: number$3().describe("When they became its owner, in milliseconds.")
});
var AgentReactionSchema = object$1({
	emoji: string$2().describe("The mark itself, one emoji, carried as the character rather than as a name that would need a table on both sides."),
	by: array$1(ReactorSchema).min(1).describe("Everyone wearing this mark, oldest first, each by name. Carried whole rather than as a count, because a chip reading 3 that cannot say whose is a number nobody can answer. Never empty: the last person taking theirs back takes the whole chip with it.")
});
var ParticipationSchema = _enum$1([
	"prompt",
	"answer",
	"land",
	"mention"
]);
var ParticipantSchema = object$1({
	email: string$2().describe("Who took part, lowercased, as the sandbox verified them (or as a prompt named them)."),
	name: string$2().optional().describe("What to call them, when their sign-in carried a name."),
	since: number$3().describe("When they first took part, in milliseconds."),
	via: ParticipationSchema.describe("How they first took part: they sent it a message, answered one of its cards, asked to land it, or a message named them with @ and their address.")
});
var NotifyLevelSchema = _enum$1([
	"all",
	"asks",
	"none"
]);
var NotifyChoiceSchema = object$1({
	email: string$2().describe("Whose answer it is, lowercased."),
	level: NotifyLevelSchema.describe("What they asked to hear of this conversation."),
	at: number$3().describe("When they chose it, in milliseconds.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	level: NotifyLevelSchema.nullable().describe("What you want to hear of it: `all` (every finished turn and every card), `asks` (only cards waiting on you), `none` (nothing). Null clears your answer and goes back to the default: `all` if you took part in it, else nothing.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/seal.js
var SealModeSchema = _enum$1([
	"everyone",
	"chooses",
	"private"
]);
object$1({
	mode: SealModeSchema.describe("The house rule: who reads whose conversations in this sandbox."),
	locked: boolean$2().describe("Whether the sandbox's organisation fixed the house rule, so nobody here can change it. False on a sandbox no organisation holds."),
	twoPerson: boolean$2().describe("Whether opening a private conversation without asking also needs a second person with Full access to agree, as the sandbox's organisation requires."),
	hosted: boolean$2().describe("Whether intentic runs this sandbox, so nobody here has a shell on the machine beneath it. False for a sandbox on the owner's own computer or server, where a shell on that machine can read its files."),
	sealed: number$3().int().min(0).describe("How many conversations are private right now, live and archived."),
	startsPrivate: boolean$2().describe("Whether a conversation the caller starts now begins private."),
	ownDefault: boolean$2().optional().describe("The caller's own answer to whether their new conversations start private, when the house rule lets them choose. Absent: never answered.")
});
object$1({ mode: SealModeSchema });
object$1({ private: boolean$2().describe("Whether the caller's new conversations start private.") });
var SealPersonSchema = object$1({
	email: string$2().min(3).max(320),
	name: string$2().max(200).optional()
});
var SealGrantSchema = SealPersonSchema.extend({
	until: number$3().describe("Until when they may read it, in milliseconds."),
	by: string$2().describe("Who let them, by address.")
});
var SealAskSchema = SealPersonSchema.extend({ at: number$3() });
var SealOpenSchema = SealPersonSchema.extend({
	id: string$2().describe("The opening's own id."),
	at: number$3().describe("When it was asked for, in milliseconds."),
	until: number$3().describe("Until when it may be read, in milliseconds. Counted from the second person's yes when one was needed."),
	reason: string$2().min(1).max(500).describe("Why, in the opener's words, as the author is shown them."),
	approvedBy: SealPersonSchema.extend({ at: number$3() }).optional(),
	refusedBy: SealPersonSchema.extend({ at: number$3() }).optional(),
	pending: literal(true).optional()
});
object$1({
	since: number$3().describe("When it was made private, in milliseconds."),
	readers: array$1(SealPersonSchema).max(50).describe("Who reads it besides an opening: its author first, then the people they added."),
	grants: array$1(SealGrantSchema).max(50).optional(),
	asks: array$1(SealAskSchema).max(50).optional(),
	opens: array$1(SealOpenSchema).max(200).optional(),
	from: string$2().optional()
});
var SealViaSchema = _enum$1([
	"reader",
	"grant",
	"open"
]);
var SealViewSchema = object$1({
	sealed: literal(true).optional().describe("The caller cannot read this conversation: the summary is cut to whose it is, where it stands and its diff."),
	via: SealViaSchema.optional().describe("How the caller reads it. Absent on a sealed card."),
	until: number$3().optional().describe("Until when the caller may read it, for a grant or an opening."),
	readers: array$1(SealPersonSchema).optional(),
	grants: array$1(SealGrantSchema).optional(),
	asks: array$1(SealAskSchema).optional(),
	opens: array$1(SealOpenSchema).optional(),
	asked: literal(true).optional().describe("On a sealed card: the caller asked to read it and has not been answered."),
	pending: SealOpenSchema.optional().describe("An opening without asking that waits on a second person, shown to its opener and to whoever could agree."),
	canOpen: literal(true).optional().describe("On a sealed card: the caller may open it without asking (the sandbox owner)."),
	canApprove: literal(true).optional().describe("The caller may agree to the pending opening, as the second person.")
});
var SEAL_VIEW_DESCRIPTION = "Set on a private conversation: how the caller reads it, or, with `sealed`, that they cannot and this summary is cut to whose it is, where it stands and its diff. Absent on a conversation everyone who sees it may read.";
var SealIdSchema = object$1({ id: string$2().min(1).describe("The conversation.") });
SealIdSchema.extend({
	private: boolean$2(),
	readers: array$1(string$2().min(3).max(320)).max(49).optional().describe("Who besides its author may read it, by address. Absent keeps the list it has.")
});
SealIdSchema.extend({
	email: string$2().min(3).max(320).describe("Whose ask this answers."),
	answer: _enum$1([
		"day",
		"always",
		"decline"
	]).describe("Show it to them for a day, add them as a reader, or say no.")
});
SealIdSchema.extend({ reason: string$2().trim().min(1).max(500) });
SealIdSchema.extend({
	open: string$2().min(1).describe("Which opening."),
	agree: boolean$2()
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/agent-land.js
var LandConflictReasonSchema = _enum$1([
	"workspace",
	"diverged",
	"binary"
]);
var LandConflictPathSchema = object$1({
	path: string$2().describe("Which file."),
	reason: LandConflictReasonSchema.describe("Why it would not merge, and the three have nothing in common but the symptom. Your own uncommitted edits on that path, where yours is the copy at risk. The shared tree having moved under the conversation since it started, where nothing of yours is at risk. Or a file git cannot merge at all, where no automatic answer exists.")
});
var LandConflictSchema = object$1({
	repo: string$2().describe("Which repository."),
	paths: array$1(LandConflictPathSchema).describe("The files that genuinely would not apply. Not the whole change: reporting everything whenever the cause could not be pinned down turned four real conflicts into a wall of fourteen."),
	clean: number$3().describe("How many files in this repository passed but remain held with the refused composition. Zero alongside an empty list means the repository could not be reached at all."),
	mainBranch: string$2().optional().describe("The branch your own checkout is on, which is what the conversation has to rebase onto. Carried because only the sandbox can see it. Absent where there is no name to give.")
});
object$1({
	landed: boolean$2().describe("Whether the entire composed change was applied."),
	changed: boolean$2().describe("Whether anything actually moved. False alongside merged means there was nothing on the branch to apply: the work is already in your tree, or the branch never carried any."),
	conflicts: array$1(LandConflictSchema).optional().describe("What stopped the whole composed change, grouped per repository."),
	resolving: array$1(object$1({
		repo: string$2().describe("Which repository."),
		paths: array$1(string$2()).describe("Which files now hold conflict markers to sort out by hand.")
	})).optional().describe("Files left half-merged when you asked to carry the whole composition with its conflicts marked for resolution."),
	held: boolean$2().optional().describe("Nothing was applied and nothing failed: there is work waiting on the branch for a deliberate merge. Not merged on its own cannot say that, because on its own it means refused.")
});
var LandModeSchema = _enum$1([
	"check",
	"merge",
	"measure"
]);
var AgentSpanSchema = _enum$1(["cumulative", "outstanding"]);
object$1({
	includeDocuments: boolean$2().optional().describe("Include recorded result documents, even when ignored or classified as scratch."),
	id: string$2().min(1).describe("Which conversation's work to merge."),
	mode: LandModeSchema.optional().describe("How to apply it. The default applies every repository or none, so a refusal leaves the workspace exactly as it was. The other carries the whole composition and leaves conflicted paths with markers to resolve by hand."),
	span: AgentSpanSchema.optional().describe("How much of the work to take. Leave it out for everything not yet merged."),
	force: boolean$2().optional().describe("Go ahead despite a check that would otherwise refuse.")
});
array$1(object$1({
	id: string$2().describe("The extension, as publisher.name."),
	dir: string$2().describe("Its folder under .intentic/config/workspace-extensions/."),
	powers: array$1(string$2()).describe("What merging lets it do that it was not approved for, one plain sentence each. Empty when it asks for nothing new."),
	approvedBefore: boolean$2().describe("Whether it ran here before, approved for fewer powers.")
})).optional().describe("Extensions written in this workspace that merging this work turns on: new ones, and ones asking for powers they were not approved for. A merge is the yes to them, so their code runs in your browser and the sandbox from then on, until you switch one off or take the yes back. Absent when there are none.");
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/schemas/agents.js
var AgentStatusSchema = _enum$1([
	"idle",
	"running",
	"awaiting",
	"stopping",
	"dismissing",
	"stopped",
	"resuming",
	"landing",
	"ready",
	"landed",
	"conflict",
	"error",
	"interrupted"
]);
var AgentActivitySchema = object$1({
	tool: string$2().optional().describe("The last tool it reached for."),
	target: string$2().optional().describe("What it reached for that tool with: a file, a command, a URL."),
	todo: string$2().optional().describe("The item on its own list that it is working through.")
});
var AgentChecklistSchema = object$1({
	done: number$3().describe("Items it has completed."),
	total: number$3().describe("Items on the list. Never zero: a conversation that kept no list carries no clause at all."),
	doing: number$3().optional().describe("Items it has marked in progress and not yet completed. Absent when nothing is, or when the list was read back after a restart.")
});
var AgentAttentionSchema = object$1({
	plan: boolean$2().describe("It has proposed a plan and is waiting for a yes."),
	question: boolean$2().describe("It has asked you something."),
	permission: boolean$2().describe("It wants to use a tool it needs permission for."),
	capability: boolean$2().describe("It needs something connected that is not connected yet."),
	credential: boolean$2().describe("It is waiting for a named person to release a credential. The one pause that may not be yours to clear, whatever your role."),
	conflict: boolean$2().describe("Its work cannot be merged without somebody resolving a clash."),
	need: boolean$2().optional().describe("It asked a person for something it still needs: a connection, a secret, wider reach, a tool. Absent from a daemon older than needs."),
	leftOpen: boolean$2().optional().describe("Its last turn said it left work undone, or a decision to a person, and nobody has carried it on or set it aside. Absent from a daemon older than it.")
});
var UnfinishedWorkSchema = object$1({
	at: number$3().describe("When the turn that left this ended, in milliseconds."),
	steps: object$1({
		open: number$3().describe("Items on it that were never completed."),
		total: number$3().describe("Items on the whole list."),
		next: string$2().optional().describe("The one it would have done next: what it was working through, or the first still waiting.")
	}).optional().describe("The agent's own checklist where that turn left it. Absent for a conversation that kept no list."),
	check: string$2().optional().describe("The end-of-turn check that was still failing when the turn ended, by name. No longer written: what a check finds as a turn ends is said back to the model and never leaves its work unfinished.")
});
var TurnReachSchema = object$1({
	at: number$3().describe("When the turn that left this ended, in milliseconds."),
	live: array$1(object$1({
		path: string$2().describe("What it wrote, as it named it: relative to the workspace for the sandbox's shared state, absolute for the owner's own checkout."),
		extension: string$2().optional().describe("The extension, by its manifest id, when what it changed is the installed copy of one. Absent for anything else.")
	})).max(10).optional().describe("Files it changed in place where every conversation reads them, outside its own branch: an installed extension's copy, the sandbox's shared state, the owner's own checkout. Live the moment they were written, never reviewed, and an installed extension's next update replaces them."),
	liveMore: number$3().optional().describe("How many more such files there were beyond the ones listed. Absent when all are listed."),
	stranded: array$1(StrandedCloneSchema).max(10).optional().describe("Repositories it cloned inside its own copy and left work in. A clone of its own never rides its land, so what is in one stays there."),
	strandedMore: number$3().optional().describe("How many more such clones there were beyond the ones listed. Absent when all are listed."),
	published: array$1(object$1({
		dir: string$2().optional().describe("The folder it pushed from, as the command named it. Absent for its own working folder."),
		remote: string$2().optional().describe("The remote it pushed to, as the command named it. Absent when the command named none."),
		branch: string$2().optional().describe("The branch it pushed to, as the command named it. Absent when the command named none."),
		command: string$2().describe("The push itself, trimmed to one line.")
	})).max(10).optional().describe("Pushes it made with git that went through: work it sent out of the sandbox itself, never through a land."),
	publishedMore: number$3().optional().describe("How many more such pushes there were beyond the ones listed. Absent when all are listed.")
});
var LandedMessageSchema = object$1({
	subject: string$2().describe("One line saying what the merged work did, read off the code rather than off the opening request. A conversation that asks for an audit and then spends four turns fixing what it found needs a subject about the fixes."),
	note: string$2().optional().describe("The same change said to somebody who uses the product, for a repository that keeps a changelog. Usually absent, because most changes are not ones a user would notice."),
	breaking: string$2().optional().describe("What this change takes away, for anything already relying on it. Nearly always absent: it is for removals, not for additions."),
	testNote: string$2().optional().describe("Why a test this change weakened is meant to be weaker, in the conversation's own words. Nearly always absent."),
	allows: array$1(string$2()).optional().describe("Exceptions the conversation declared for this change, each `<check> — <reason>` in its own words. Nearly always absent.")
});
var LandedMessageStepSchema = object$1({
	provider: string$2().min(1).describe("Which provider was asked."),
	model: string$2().min(1).describe("Which of its models."),
	status: _enum$1([
		"asking",
		"answered",
		"refused",
		"skipped"
	]).describe("How this one went. Skipped means it was not asked at all, because it refused a few minutes ago and the walk stepped over it."),
	at: number$3().optional().describe("When it started being asked, in milliseconds. Absent for one that was skipped, which cost no time."),
	ms: number$3().optional().describe("How long it took. Absent while it is still being asked."),
	reason: string$2().optional().describe("Why it refused, in its own words.")
});
var LandedMessageDraftSchema = object$1({
	startedAt: number$3().describe("When the drafting began, in milliseconds."),
	steps: array$1(LandedMessageStepSchema).describe("Each model that was asked, in the order they were spent, so the list is the timeline. Empty with no outcome means the diff is still being read."),
	outcome: _enum$1(["written", "failed"]).optional().describe("How it ended. Absent means it is still going."),
	reason: string$2().optional().describe("The one-line account of a failure, for a screen with one line to spend. The steps carry each model's own words."),
	finishedAt: number$3().optional().describe("When it ended, in milliseconds.")
});
var HomeCommitSchema = object$1({
	land: string$2().describe("The land's id, as its `landed` transcript row names it."),
	at: number$3().describe("When it was committed, in milliseconds."),
	subject: string$2().describe("The commit's subject line."),
	commits: array$1(object$1({
		repo: string$2().describe("Which repository: \"root\" for the workspace itself, else its folder."),
		sha: string$2().describe("The commit, in full.")
	})).describe("The commit each repository the land reached took, in the order they were made.")
});
var AgentSummarySchema = object$1({
	id: string$2().describe("The conversation id, which is how every other call addresses it."),
	sessionId: string$2().optional().describe("The provider session behind the last turn. It is retired whenever the model or account changes."),
	title: string$2().optional().describe("What to call it: the first prompt cut to one line, unless somebody renamed it."),
	titleAction: string$2().optional().describe("One word for the kind of work the naming pass read in it (fix, audit, redesign). Never part of the displayed name. Absent for a title nothing named an action for."),
	status: AgentStatusSchema.describe("What it is doing. Stopping and stopped are the two halves of somebody pressing stop, because a cancel is not instant; dismissing is the same window for a question waved away, which ends the turn too but owes the user nothing; resuming means the sandbox is already putting right whatever killed the turn; landing means its work is being carried into the workspace right now, and nothing may act on its branch until that settles."),
	failure: string$2().optional().describe("Why the last turn failed, in the words it died on. Absent unless it did, and cleared the moment it runs again. Carried here because the word error on its own is not an answer, least of all for a run nobody was watching."),
	failureCode: string$2().optional().describe("Which kind of failure it was, as the turn's own error frame coded it. Absent for a failure nothing could classify, which reads as the plain red line it is."),
	failureOwn: boolean$2().optional().describe("Whether `failure` is the sandbox's own sentence rather than the provider's or the harness's words. Absent for theirs, and for an ending recorded before it was said."),
	failureRepeats: number$3().int().min(2).optional().describe("How many turns in a row have ended on this same failure before the model answered. Absent until it has happened twice: sending again would most likely fail the same way."),
	limitResetsAt: number$3().optional().describe("When the spent allowance reopens, in epoch seconds. Absent when the provider publishes no instant."),
	limitHeld: boolean$2().optional().describe("Whether the refused turn is held whole, so sending again re-runs it instead of appending to it."),
	next: AgentNextSchema.optional().describe("What carries it on next with nobody pressing anything, and when: a held turn re-run, a message held for memory, or messages booked for later. Absent when only a press moves it."),
	press: AgentPressSchema.optional().describe("The daemon's one reading of what a person's Continue does now: carry on from how the last turn ended, or nothing. Every summary a sandbox that knows it writes carries it, `none` included, so its absence means a sandbox older than it."),
	board: BoardPlaceSchema.optional().describe("Where its card belongs on the board, as the sandbox reads it: which lane, and whose card it rides under. Absent on an archived conversation, on the answer to a press made while nobody follows the roster, and from a sandbox older than it."),
	provider: AgentProviderSchema.describe("Which model provider it runs on."),
	harness: AgentHarnessSchema.describe("Which agentic loop it runs on."),
	runner: string$2().optional().describe("The runner this conversation runs on. Absent means this sandbox."),
	startIn: string$2().optional().describe("Which folder it opened in, relative to the workspace root. Absent means the root."),
	actsAs: string$2().optional().describe("Which role its first turn acted as. Absent for an ordinary chat."),
	lastActsAs: string$2().optional().describe("Which role its last turn acted as: each turn runs as the role it names, so this is who the conversation speaks as now, and what a view groups it under. Absent for an ordinary chat."),
	model: string$2().optional().describe("What its last turn ran with. Kept per conversation so opening it restores the choices made in it, rather than whatever some other tab last picked."),
	effort: string$2().optional().describe("How hard that turn was told to think."),
	thinking: boolean$2().optional().describe("Whether that turn showed its reasoning."),
	fast: boolean$2().optional().describe("Whether that turn asked for higher speed. What was asked for, not what was served."),
	account: string$2().optional().describe("Which connected account paid for it."),
	branch: string$2().optional().describe("The branch its private copy works on. Absent for a conversation that works directly in the shared tree."),
	autoLand: boolean$2().optional().describe("This conversation's own answer to whether its work merges automatically. Absent means it follows the sandbox-wide setting, which is the common case."),
	limitPolicy: LimitPolicySchema.optional(),
	outagePolicy: RetryPolicySchema.optional(),
	stopPolicy: RetryPolicySchema.optional(),
	memoryPolicy: RoomPolicySchema.optional(),
	memoryKillPolicy: MemoryKillPolicySchema.optional().describe("This conversation's own answer to a turn the sandbox killed because it ran out of memory: `resume` sends it again by itself once memory has stayed free, `wait` holds it for a press. Absent means it follows the sandbox-wide setting."),
	proceedWithoutAsking: proceedOverride,
	autoApprove: autoApproveMark,
	landRequested: object$1({
		email: string$2().describe("Who asked."),
		name: string$2().optional().describe("Their display name."),
		at: number$3().describe("When they asked, in milliseconds.")
	}).optional().describe("A collaborator has asked a maintainer to merge this work. Cleared by whichever merge or discard answers it. Absent means nobody is waiting."),
	reactions: array$1(AgentReactionSchema).optional().describe("What people have marked this conversation with, one entry per emoji, in the order the emoji were first used. Absent means nobody has marked it, which is most conversations."),
	origin: AgentOriginSchema.optional().describe("Where the conversation came from when nobody typed it: a chat mention, a visitor's message, a webhook. Absent means a person started it."),
	extension: OpeningExtensionSchema.optional().describe("The workspace extension that opened this conversation with its own token, and the job it named. Absent for one a person, an automation or another agent opened."),
	startedBy: string$2().optional().describe("Who asked for the first turn, as the sandbox verified it: a member's email, token:<label> for a program's control token, or agent:<conversation id> for a child another conversation spawned. Absent when nothing was verified (a wake, a loopback caller)."),
	areas: array$1(string$2()).optional().describe("Which named areas of the workspace this conversation was started within, latched from whoever asked for the first turn. Absent means its starter held the whole workspace, which is why a fenced member is not shown it."),
	owner: SessionOwnerSchema.optional().describe("The member answerable for this conversation: set from whoever started it, inherited from the parent by a spawned child, moved by handing it over. Absent means nobody has claimed it yet."),
	participants: array$1(ParticipantSchema).optional().describe("The people who took part in it besides whoever started it: sent it a message, answered its cards, asked to land it, or were named in a message. They hear its news by default. Absent means nobody beyond its starter and owner has."),
	notify: array$1(NotifyChoiceSchema).optional().describe("Your own answer to how much of this conversation's news reaches you, when you gave one; nobody else's answer is shown to you. Absent means you follow the default: everything if you took part in it, else nothing."),
	forkedFrom: ForkedFromSchema.optional().describe("The conversation this one was cut from. Recorded once and never cleared: it is the relationship, not a pending state."),
	fresh: FreshSessionSchema.optional().describe("Set on a conversation started on another conversation's work without its messages (a code review, a test pass, a person's own ask): which one, for what, and when. Absent for every other conversation."),
	branches: array$1(RepoBranchSchema).optional().describe(FROM_BRANCHES_DESCRIPTION),
	seal: SealViewSchema.optional().describe(SEAL_VIEW_DESCRIPTION),
	home: literal(true).optional().describe("This is its owner's home conversation in this sandbox: the one long-running chat the master view opens, which orchestrates its own subagents, holds their work until it accepts it, and lands and commits by itself. Only its owner and the sandbox's owner see it, and under a house rule that lets conversations be private only its owner reads it. Absent for every other conversation."),
	commits: array$1(HomeCommitSchema).optional().describe("A home conversation's latest lands as they were committed, newest last: which land, when, under what subject, and the commit each repository took. Kept for the last few only. Absent for every other conversation."),
	freshPending: _enum$1(["asked", "cleared"]).optional().describe("A home conversation whose next message opens a fresh session, because its person asked (`asked`) or cleared its history (`cleared`). Absent once that message has gone, and for every other conversation."),
	base: string$2().optional().describe("The commit its private copy started from, shortened."),
	costUsd: number$3().optional().describe("What it has cost so far, in dollars. A subagent's spend is its own and is not folded in here."),
	inputTokens: number$3().optional().describe("Uncached input tokens, excluding cache reads and cache writes."),
	outputTokens: number$3().optional().describe("Tokens received."),
	contextTokens: number$3().optional().describe("How much of the window the conversation currently fills."),
	contextWindow: number$3().optional().describe("How large that window is."),
	freshPays: FreshPaysSchema.optional(),
	promptCache: PromptCacheSchema.optional().describe("When this conversation's prompt cache was last kept alive and how long it lasts, which together say when picking the conversation up stops being cheap. Absent when the provider publishes nothing to ground it on."),
	keepWarm: KeepWarmSchema.optional().describe("Whether the sandbox is keeping this conversation's prompt cache warm while it sits idle, how that is going, or why it stopped. Absent when nobody asked for it."),
	activity: AgentActivitySchema.optional().describe("What it is doing at this moment."),
	checklist: AgentChecklistSchema.optional().describe("How far it is through its own checklist. Absent for a conversation that kept no list, which is most short ones."),
	landedMessageDraft: LandedMessageDraftSchema.optional().describe("The whole story of this merge's commit message being written: which models were asked, how long each took, what refused and in what words. Forgotten on restart, which is right, because a restart also killed the drafting it describes."),
	landedMessage: LandedMessageSchema.optional().describe("What this conversation's merged work is called, once the drafting above has finished. It arrives on the same push that ends the draft, so the promise and the answer travel together."),
	startedAt: number$3().optional().describe("When the running turn started, in milliseconds. Absent when none is running."),
	landingSince: number$3().optional().describe("When its land began, in milliseconds. Absent when none is under way."),
	run: string$2().optional().describe("The run under way right now: what a stop names, so it cannot cancel a turn that started after it was pressed. Absent when none is running, and for a turn with no run to attach to."),
	queue: ConversationQueueSchema.optional().describe("Messages waiting for its next turn, and whether they are held. Absent for a conversation nothing has ever waited for."),
	updatedAt: number$3().describe("When it last did something, in milliseconds. Reading it does not count."),
	answeredAt: number$3().optional().describe("When its model provider last answered it, in milliseconds. A land, a rename, a reply to a card or a failure the sandbox records does not move it. Absent for a conversation no provider has answered since this was added."),
	seenAt: number$3().optional().describe("When you last opened it, in milliseconds. Newer activity than this is what makes it unread for you. Each person has their own, so somebody else opening it or marking everything read leaves yours alone. Kept by the sandbox rather than by a browser, so clearing site data or picking up a phone does not resurrect every badge."),
	unsentAt: number$3().optional().describe("Since when somebody's composer has held a message for it that they have not sent yet, in milliseconds. While set, the sandbox never archives it on its own for being idle."),
	attention: AgentAttentionSchema.describe("Which kinds of waiting-for-you it is doing."),
	permissionAsk: object$1({
		requestId: string$2().describe("Which request this is: the id an answer to it names."),
		ask: string$2().describe("What it asks to do, on one line: the runtime's own sentence, else the tool's short name."),
		program: ProgramAskSchema.optional().describe("The program it is holding, as its own request shows it, so the card can show what would run before anyone answers. Absent on a request about no program.")
	}).optional().describe("The oldest permission its running turn is waiting on, so it can be answered where the conversation is listed. Absent when none waits, and from a sandbox older than it."),
	landFailure: object$1({
		reason: string$2().describe("Why it failed, in the words it failed with."),
		code: string$2().optional().describe("Which kind of failure it was, when the sandbox could tell: unlinked when its copy lost its link to the workspace, off_main_line when the shared workspace was moved off its main line and the work waits until it is back, repo_corrupt when the repository's own git storage is damaged (the sandbox checks and repairs it by itself). Absent otherwise."),
		at: number$3().describe("When it failed, in milliseconds.")
	}).optional().describe("The last attempt to bring its work into the workspace failed, and why. Cleared by the next land that goes through. Absent when nothing failed, and from a sandbox older than it."),
	delivery: LandingDeliverySchema.optional().describe("What became of its last land in the folder on the owner's computer, for a sandbox made for one folder. Absent for any other land, and from a sandbox older than it."),
	conflictCauses: array$1(LandConflictReasonSchema).optional().describe("Why its work will not merge, and so who can clear it: your own uncommitted edits, which only you can commit or stash, against a moved main line or an unmergeable binary, which the conversation can redo on its own copy. Absent unless it is refusing to merge."),
	unfinished: UnfinishedWorkSchema.optional().describe("What its last turn left open: steps it never completed. Absent for a turn that finished what it started."),
	leftOpen: LeftOpenSchema.optional().describe("What its last turn's closing words said it left undone, sorted. Absent when it said nothing was, or once each item was carried on or set aside."),
	proof: TurnProofSchema.optional().describe("What its last turn showed of its work: whether a check it ran passed after its last edit, and whether it looked at interface files it changed. Absent until a turn that edited or checked anything has ended."),
	review: ReviewTallySchema.optional().describe("The latest code review this conversation reported: how many findings, and how many are still open. Absent until one has."),
	reach: TurnReachSchema.optional().describe("Where its last turn's work went when it went somewhere besides its own branch: files changed live outside it, clones of its own holding work that will not land, pushes it made itself. Absent when everything it did is on its branch."),
	turns: number$3().optional().describe("Turns it has finished."),
	toolUses: number$3().optional().describe("Tools it has used, over its whole life."),
	subagents: object$1({
		running: number$3().describe("Subagents working right now."),
		total: number$3().describe("Subagents it has started over its whole life.")
	}).optional().describe("Subagents this one started, in-process and spawned alike. Absent means it never has, which is most conversations. Their spend is their own and is not folded into this conversation's cost."),
	diff: object$1({
		files: number$3().describe("Files touched."),
		insertions: number$3().describe("Lines added."),
		deletions: number$3().describe("Lines removed.")
	}).optional().describe("Everything it has written, measured from where it started. Independent of how much has been merged."),
	modules: array$1(string$2()).optional().describe("The packages its changes fall in, most-changed first, at most three: each the folder name of the nearest manifest (package.json, Cargo.toml, pyproject.toml, go.mod) above a changed file, or the repository's name for a file outside every package. Absent until it has changed something."),
	landedPresence: object$1({
		landed: number$3().describe("Paths this conversation merged in."),
		present: number$3().describe("How many of them are still there, either pending or committed."),
		removedBy: discriminatedUnion("kind", [object$1({
			kind: literal("agent"),
			id: string$2().describe("The conversation that took them out."),
			title: string$2().optional().describe("What that conversation is called.")
		}), object$1({
			kind: literal("person"),
			email: string$2().optional().describe("Who it was, as the sandbox verified them. Absent when the request carried no identity."),
			name: string$2().optional().describe("What to call them, when their sign-in carried a name.")
		})]).optional().describe("Who took them out, when the sandbox could tell: an agent working in the workspace, or a person throwing the changes away. Absent when it could not tell, and from a sandbox older than it.")
	}).optional().describe("Present only when some of what it merged has since been thrown away. Absent is the steady state: its presence is the signal, so an ordinary card spends no line on it."),
	loop: object$1({
		state: LoopStateSchema.describe("How the loop is going."),
		iteration: number$3().int().min(0).describe("Which round it is on."),
		maxIterations: number$3().int().min(1).describe("How many rounds it will attempt before giving up."),
		goal: string$2().describe("What it is looping towards.")
	}).optional().describe("The loop driving this conversation, if one is. Absent for an ordinary conversation, which is nearly all of them."),
	workflow: object$1({
		runId: string$2().describe("The run this belongs to, which is how a board groups its steps together."),
		name: string$2().describe("The workflow's name."),
		step: string$2().describe("Which step this conversation is on now. It moves when steps are chained."),
		index: number$3().int().min(1).describe("This step's place in the workflow, counting from one."),
		total: number$3().int().min(1).describe("How many steps the workflow has.")
	}).optional().describe("The workflow run this conversation is a step of. Without it, a four-step run reads as four unrelated conversations that happen to have started together."),
	awaitingWake: boolean$2().optional().describe("Whether this conversation runs again by itself with nobody pressing anything: a watch is armed on it, or words the sandbox or another agent sent wait for it. A finished-looking card that is awaiting a wake is not finished yet."),
	watches: AgentWatchesSchema,
	needs: array$1(AgentNeedSchema).optional().describe("What it is waiting on people for and has not got yet, oldest first. Absent means nothing: an open need is why an idle-looking agent still needs you."),
	jobs: AgentJobsSchema,
	scriptRuns: AgentScriptRunsSchema,
	archivedAt: number$3().optional().describe("When it was put away, in milliseconds. Nothing was lost: its branch, its record and every counter stayed, and bringing it back gives it a fresh working copy. Absent means it is live on the board.")
});
var awaitsWake = (agent) => agent.awaitingWake === true;
var AgentIdSchema = object$1({ id: string$2().min(1).describe("Which conversation.") });
AgentIdSchema.extend({ watchId: string$2().optional().describe("Which watch to disarm. Absent disarms every watch this conversation is parked on.") });
AgentSummarySchema.extend({
	stopped: boolean$2().describe("Whether anything was stopped by this press."),
	stopReason: string$2().optional().describe("Why nothing (or not everything) was stopped: it had already ended, or the runner it runs on is out of reach.")
});
AgentIdSchema.extend({ jobId: string$2().min(1).describe("Which of its background jobs, by the id its card and transcript row carry.") });
AgentIdSchema.extend({
	before: number$2().int().optional().describe("Return the messages before this position in the record: the `from` of the page below. Absent asks for the most recent turns."),
	turns: number$2().int().min(1).max(200).optional().describe("How many of the user's turns to return, newest first. Absent takes the daemon's default."),
	after: number$2().int().nonnegative().optional().describe("Return what the record holds from this position on: the `through` of the reader's last page. Answered `continuous` when it still runs through there; otherwise with its latest page. Ignored beside `before`."),
	afterRow: string$2().optional().describe("The `rowId` of the row just before `after`, as the reader holds it: how a record rewound since is told apart from one that only grew.")
});
AgentIdSchema.extend({ toolId: string$2().min(1).describe("Which tool call, by the id its card carries.") });
AgentIdSchema.extend({ subagentId: string$2().min(1).describe("Which subagent this conversation's runtime ran in-process, by the id of the call that started it.") });
object$1({ ids: array$1(string$2().min(1)).min(1).max(500).describe("Which conversations.") });
object$1({
	moved: array$1(AgentSummarySchema).describe("What actually moved, whole, rather than the fleet afterwards. Two archives finishing at once would each carry a snapshot from a different instant, and swapping one in wholesale would let the slower answer resurrect what the faster one just filed away."),
	rev: number$3().describe("The version of the fleet that includes this move, so a caller can hold its own optimistic change until it sees a list at least that new.")
}).extend({ failed: array$1(object$1({
	id: string$2().describe("Which conversation stayed on the board."),
	reason: string$2().describe("Why its working copy could not be released, in the words the failure came with.")
})).describe("The conversations this press could not put away, each with the reason, so the board can say it instead of reporting silence.") });
object$1({ removed: array$1(string$2()).describe("Which conversations were deleted, as ids. Ids rather than whole cards, because these no longer exist anywhere: there is nothing left to show and nothing to put back.") });
object$1({
	id: string$2().min(1).describe("Which conversation."),
	title: string$2().trim().min(1).max(80).describe("What to call it from now on.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	to: string$2().trim().toLowerCase().email().describe("Who should answer for it from now on, by the address they sign in with. Must be the sandbox owner or a member.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	emoji: string$2().trim().max(64).refine(isSingleEmoji, { message: "not a single emoji" }).describe("The mark to leave, as the emoji character itself. Exactly one: a chip has room for one mark, and a press is one press."),
	on: boolean$2().describe("Whether to add your mark or take it back. Saying what you want rather than flipping what is there, so pressing twice lands where pressing once did.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	autoLand: boolean$2().nullable().describe("Whether its work merges automatically when a turn finishes. Null clears the override and goes back to following the sandbox-wide setting, so a conversation does not sit holding a frozen copy of a default it has quietly stopped following.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	at: number$3().nullable().describe("When the composer started holding the unsent message, in milliseconds. Null says it no longer holds one: it was sent or cleared.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	ending: TurnBreakSchema.describe("Which wall this answers for: a spent usage limit, a provider outage, a turn that stopped short, or a message the sandbox held because it was short of memory."),
	policy: TurnBreakPolicySchema.nullable().describe("What happens next for that ending. `wait` holds the turn for a press; `retry` re-runs it on a bounded ladder (outage, stop); `resend` sends it again at the published reset (limit) or once memory frees up (memory), and `move` also tries another account with room (limit only). An answer the ending does not allow is refused. Null clears the override and goes back to following the sandbox-wide policy, so a conversation does not sit holding a frozen copy of a default it has quietly stopped following.")
});
object$1({
	id: string$2().min(1).describe("Which conversation."),
	repo: string$2().min(1).describe("Which repository."),
	path: string$2().min(1).describe("Which file, relative to that repository.")
});
//#endregion
//#region node_modules/.pnpm/@intentic+sandbox-contract@1.469.0/node_modules/@intentic/sandbox-contract/dist/state/fix-stance.js
var needsYou = (label, hint) => ({
	kind: "needs-you",
	ongoing: true,
	retry: false,
	label,
	hint
});
var ATTENTION = [
	{
		flag: "plan",
		label: "Approval needed",
		why: "it has proposed a plan and is waiting for a yes"
	},
	{
		flag: "capability",
		label: "Setup needed",
		why: "it needs something connected that is not connected yet"
	},
	{
		flag: "question",
		label: "Question for you",
		why: "it has asked you something"
	},
	{
		flag: "permission",
		label: "Permission needed",
		why: "it wants to use a tool it needs permission for"
	},
	{
		flag: "conflict",
		label: "Land conflict",
		why: "its work cannot be merged until somebody resolves a clash"
	}
];
var IN_FLIGHT = /* @__PURE__ */ new Set([
	"running",
	"resuming",
	"stopping",
	"dismissing"
]);
var WORKING = {
	kind: "working",
	ongoing: true,
	retry: false,
	label: "Agent working",
	hint: "An agent is already working on this failure. Open the conversation to watch it."
};
var READY = {
	kind: "ready",
	ongoing: true,
	retry: false,
	label: "Fix ready",
	hint: "The fix is written and held on the agent's branch. Open it to review the diff and land it."
};
var LANDED = {
	kind: "landed",
	ongoing: false,
	retry: false,
	label: "Fix landed",
	hint: "The fix is in your workspace. Commit and push it: the next run of the check shows whether it worked."
};
var WAITING = {
	kind: "waiting",
	ongoing: true,
	retry: false,
	label: "Waiting",
	hint: "The fix agent's allowance is spent. Nothing is owed: the turn goes again when the provider's window reopens."
};
var SCHEDULED = {
	kind: "waiting",
	ongoing: true,
	retry: false,
	label: "Scheduled",
	hint: "The fix agent is booked to start by itself, most often when its model's allowance reopens. Nothing is owed; open it to send it sooner or change when it goes."
};
var holdingWork = (agent) => agent.status === "ready" || agent.status === "idle" && agent.diff !== void 0 && agent.diff.files > 0;
var ENDINGS = {
	error: {
		label: "Agent failed",
		why: "The fix agent's turn failed"
	},
	interrupted: {
		label: "Interrupted",
		why: "The fix agent's turn was cut off when the sandbox went away"
	},
	stopped: {
		label: "Stopped",
		why: "The fix agent was stopped before it finished"
	},
	idle: {
		label: "Nothing changed",
		why: "The fix agent finished without changing any files"
	}
};
var turnedAwayAttempt = (agent) => agent.status === "error" && turnedAwayCode(agent.failureCode);
var ended = (agent) => {
	if (turnedAwayAttempt(agent)) return {
		kind: "ended",
		ongoing: false,
		retry: true,
		label: "Didn't start",
		hint: `The fix agent was turned away before it started${agent.failure === void 0 ? "" : `: ${agent.failure}`}. Continuing sends it the whole task again; starting over opens a fresh conversation.`
	};
	const ending = ENDINGS[agent.status] ?? {
		label: "Agent stopped",
		why: "The fix agent's turn ended"
	};
	const files = agent.diff?.files ?? 0;
	const partial = files === 0 ? "" : ` It left ${files} changed file${files === 1 ? "" : "s"} on its branch.`;
	return {
		kind: "ended",
		ongoing: false,
		retry: true,
		label: ending.label,
		hint: `${ending.why}${agent.failure === void 0 ? "" : `: ${agent.failure}`}.${partial} Continuing carries on in the same conversation; starting over opens a fresh one.`
	};
};
var RULES = [
	(agent) => agent.status === "error" && agent.failureCode === "rate_limit" ? WAITING : void 0,
	(agent) => {
		const parked = ATTENTION.find((entry) => agent.attention[entry.flag]);
		return parked === void 0 ? void 0 : needsYou(parked.label, `The fix agent is waiting on you: ${parked.why}.`);
	},
	(agent) => agent.status === "awaiting" || agent.status === "conflict" ? needsYou("Needs you", "The fix agent has stopped and is waiting on you.") : void 0,
	(agent) => IN_FLIGHT.has(agent.status) ? WORKING : void 0,
	(agent) => awaitsWake(agent) ? WORKING : void 0,
	(agent) => holdingWork(agent) ? READY : void 0,
	(agent) => agent.status === "landed" ? LANDED : void 0,
	(agent) => agent.next?.kind === "send" ? SCHEDULED : void 0
];
var fixStance = (agent) => {
	for (const rule of RULES) {
		const stance = rule(agent);
		if (stance !== void 0) return stance;
	}
	return ended(agent);
};
//#endregion
//#region src/server/agents.ts
/** The agent last put on an issue; undefined when there was none, or its conversation is gone. */
var agentOn = (issue, roster) => {
	const conversationId = issue.runs?.at(-1)?.conversationId;
	const agent = conversationId === void 0 ? void 0 : roster.find((candidate) => candidate.id === conversationId);
	if (agent === void 0) return;
	const { kind, ongoing, label, hint } = fixStance(agent);
	return {
		conversationId: agent.id,
		stance: kind,
		ongoing,
		label,
		hint
	};
};
/** Each `investigating` issue with who is on it; what was dealt with, or came back since, is no longer that agent's. */
var withAgents = (issues, roster) => issues.map((issue) => issue.status === `investigating` ? {
	...issue,
	agent: agentOn(issue, roster)
} : issue);
//#endregion
//#region src/server/came-in.ts
/** The issue itself, the sandbox of another account that reported it, and the network a browser's report came from, as the
*  sandbox's own hash of it. */
var cameInAs = (issue, network) => [
	{
		name: `issues.report`,
		value: issue.id,
		what: `Bug report`,
		shown: issue.title.slice(0, 200),
		size: `one`
	},
	...issue.sender === void 0 ? [] : [{
		name: `issues.sandbox`,
		value: issue.sender.sandboxId,
		what: `Reporting sandbox`,
		shown: issue.sender.sandboxName,
		size: `one`,
		...issue.sender.crossesOrg === void 0 ? { trusted: `a sandbox on your own account` } : {}
	}],
	...network === void 0 ? [] : [{
		name: `web.network`,
		value: network,
		what: `Network`,
		shown: `network ${network.slice(0, 6)}`,
		size: `shared`
	}]
];
var when = (at) => new Date(at).toISOString();
var PAYLOAD_BUDGET = 48e3;
var STACK_FLOOR = 8e3;
var wakeBrief = (issue, why) => {
	const brief = {
		issue: issue.id,
		kind: issue.kind,
		why,
		title: issue.title,
		...factsOf(issue),
		untrusted: untrustedOf(issue.sample)
	};
	if (issue.sender !== void 0) Object.assign(brief, { reportedBy: issue.sender });
	const lead = leadFor(issue, why);
	return {
		payload: trimmed(brief),
		title: `${lead}: ${issue.title}`.slice(0, 80),
		lead
	};
};
var factsOf = (issue) => ({
	...issue.culprit !== void 0 ? { culprit: issue.culprit } : {},
	count: issue.count,
	firstSeen: when(issue.firstSeen),
	lastSeen: when(issue.lastSeen),
	...issue.origin !== void 0 ? { site: issue.origin } : {},
	...issue.release !== void 0 ? { release: issue.release } : {},
	...issue.runs !== void 0 && issue.runs.length > 0 ? { previousRuns: issue.runs.map((run) => ({
		conversationId: run.conversationId,
		at: when(run.at),
		atCount: run.atCount
	})) } : {}
});
var untrustedOf = (report) => ({
	message: report.message,
	...report.url !== void 0 ? { page: report.url } : {},
	...report.stack !== void 0 ? { stack: report.stack } : {},
	...report.description !== void 0 ? { whatThePersonWrote: report.description } : {},
	...report.reporter !== void 0 ? { unverifiedReporter: report.reporter } : {},
	...report.userAgent !== void 0 ? { userAgent: report.userAgent } : {},
	...report.context !== void 0 ? { appContext: report.context } : {},
	...report.breadcrumbs !== void 0 ? { breadcrumbs: report.breadcrumbs } : {}
});
var trimmed = (brief) => {
	const full = JSON.stringify(brief);
	if (full.length <= PAYLOAD_BUDGET) return full;
	const withoutCrumbs = {
		...brief,
		untrusted: {
			...brief.untrusted,
			breadcrumbs: void 0
		}
	};
	const shorter = JSON.stringify(withoutCrumbs);
	if (shorter.length <= PAYLOAD_BUDGET || brief.untrusted.stack === void 0) return shorter;
	const room = Math.max(STACK_FLOOR, brief.untrusted.stack.length - (shorter.length - PAYLOAD_BUDGET));
	return JSON.stringify({
		...withoutCrumbs,
		untrusted: {
			...withoutCrumbs.untrusted,
			stack: `${brief.untrusted.stack.slice(0, room)}\n… truncated`
		}
	});
};
var acrossOrg = (crosses) => crosses === void 0 ? "" : ` (${crosses.from?.name ?? "personal"} → ${crosses.to?.name ?? "personal"})`;
var forPerson = (person) => person === void 0 ? "" : ` for ${person}`;
var leadFor = (issue, why) => issue.sender !== void 0 ? `From ${issue.sender.sandboxName}${forPerson(issue.sender.person)}${acrossOrg(issue.sender.crossesOrg)}${why === "recurring" ? ` ×${issue.count}` : ""}` : issue.kind === "report" ? "Reported" : why === "recurring" ? `Crash ×${issue.count}` : "Crash";
//#endregion
//#region src/server/routes.ts
var json = (body, status = 200) => Response.json(body, { status });
var mayChange = (caller) => caller !== void 0 && (caller.kind === `local` || caller.kind === `person` && (caller.tier === `maintainer` || caller.tier === `owner`));
var FORBIDDEN = `changing the issues inbox, or putting an agent on an issue, is for a maintainer of this sandbox`;
var promptFor = (intakePrompt, payload) => `${intakePrompt}\n\n$AUTOMATION_PAYLOAD for this run, which the owner asked for by pressing Investigate on the issue:\n\n${payload}`;
var NUDGE = `This bug is still open in the inbox, and this conversation is the attempt at it: your earlier turn ended without settling it. Carry on from where you left off: reproduce it, fix the cause and run the repo's own checks, or say in one line why it is not worth a change.`;
var issuesRoutes = (deps) => {
	const investigate = async (id, press, caller) => {
		const issue = await deps.store.read(id);
		if (issue === void 0) return json({ error: `no issue with that id` }, 404);
		const intake = await deps.intakes.get(issue.automationId);
		if (intake === void 0) return json({ error: `the intake this arrived through no longer exists` }, 409);
		const on = agentOn(issue, await deps.roster());
		if (on?.ongoing === true) return json({ conversationId: on.conversationId });
		const problem = {
			id: `bug-${issue.id}`,
			title: investigationTitle(issue),
			brief: promptFor(intake.prompt, wakeBrief(issue, `asked`).payload),
			nudge: NUDGE,
			outside: `a bug report`,
			parameters: cameInAs(issue, void 0)
		};
		const attempt = await deps.desk.start(problem, {
			as: caller,
			...press
		});
		if (attempt.kind === `refused`) return json({ error: attempt.reason }, 424);
		if (attempt.kind === `started`) await deps.store.noteRun(issue.id, attempt.conversationId, deps.now());
		return json({ conversationId: attempt.conversationId });
	};
	return async (request) => {
		const { pathname } = new URL(request.url);
		const [, head, id, verb] = pathname.split(`/`);
		if (head === `issues` && id === void 0 && request.method === `GET`) {
			const [{ issues, invalid }, roster] = await Promise.all([deps.store.list(), deps.roster()]);
			return json({
				issues: withAgents(issues, roster),
				invalid
			});
		}
		if (head === `installs` && id !== void 0 && verb === void 0 && request.method === `GET`) return json({ origins: await deps.installs.list(decodeURIComponent(id)) });
		if (head !== `issues` || id === void 0 || !ISSUE_ID.test(id)) return;
		const caller = deps.caller(request);
		if (!mayChange(caller)) return json({ error: FORBIDDEN }, 403);
		if (verb === `status` && request.method === `POST`) {
			const input = IssueStatusInputSchema.safeParse(await request.json().catch(() => void 0));
			if (!input.success) return json({ error: `a status is open, resolved or ignored` }, 400);
			return await deps.store.setStatus(id, input.data.status, deps.now()) === void 0 ? json({ error: `no issue with that id` }, 404) : json({ ok: true });
		}
		if (verb === `investigate` && request.method === `POST`) {
			const press = InvestigateRequestSchema.safeParse(await request.json().catch(() => ({})));
			return press.success ? investigate(id, press.data, caller) : json({ error: `an investigation names an optional pick, mode and booking` }, 400);
		}
		if (verb === void 0 && request.method === `DELETE`) return await deps.store.remove(id) ? json({ ok: true }) : json({ error: `no issue with that id` }, 404);
	};
};
//#endregion
//#region src/server/store.ts
var ISSUES_DIR = `.intentic/records/issues`;
var MAX_ISSUES = 500;
var UnreadableIssueError = class extends Error {
	path;
	constructor(path) {
		super(`${path} does not read as an issue`);
		this.path = path;
		this.name = `UnreadableIssueError`;
	}
};
var StoredSchema = IssueSchema.loose();
var missing = (error) => error instanceof Error && `code` in error && error.code === `ENOENT`;
var keyedLock = () => {
	const chains = /* @__PURE__ */ new Map();
	return (key, work) => {
		const next = (chains.get(key) ?? Promise.resolve()).then(work, work);
		const settled = next.then(() => void 0, () => void 0);
		chains.set(key, settled);
		settled.then(() => {
			if (chains.get(key) === settled) chains.delete(key);
		});
		return next;
	};
};
var freshIssue = ({ automationId, report, origin, sender, times, now }) => {
	const culprit = culpritOf(report.stack);
	return {
		kind: report.kind,
		title: titleOf(report),
		...culprit === void 0 ? {} : { culprit },
		automationId,
		...origin === void 0 ? {} : { origin },
		...sender === void 0 ? {} : { sender },
		firstSeen: now,
		lastSeen: now,
		count: times ?? 1,
		status: `open`,
		statusAt: now,
		...report.release === void 0 ? {} : { release: report.release },
		sample: report
	};
};
var folded = (existing, { report, sender, times, now }) => {
	const returned = existing.status === `resolved`;
	const { firedAt, ...rest } = existing;
	const next = {
		...rest,
		lastSeen: now,
		count: existing.count + (times ?? 1),
		sample: report
	};
	if (returned) {
		next.status = `open`;
		next.statusAt = now;
	} else if (firedAt !== void 0) next.firedAt = firedAt;
	if (report.release !== void 0) next.release = report.release;
	if (sender !== void 0) next.sender = sender;
	return next;
};
var linked = (existing, conversationId, now) => ({
	...existing,
	status: `investigating`,
	statusAt: now,
	firedAt: existing.count,
	runs: [...(existing.runs ?? []).filter((run) => run.conversationId !== conversationId), {
		conversationId,
		at: now,
		atCount: existing.count
	}].slice(-20)
});
/** The inbox under `dir` (the workspace's `.intentic/records/issues`). */
var fileIssuesStore = (dir) => {
	const pathOf = (id) => join(dir, `${id}.json`);
	const load = async (id) => {
		if (!ISSUE_ID.test(id)) return;
		let text;
		try {
			text = await readFile(pathOf(id), `utf8`);
		} catch (error) {
			if (missing(error)) return;
			throw error;
		}
		let raw;
		try {
			raw = JSON.parse(text);
		} catch {
			throw new UnreadableIssueError(pathOf(id));
		}
		const parsed = StoredSchema.safeParse(raw);
		if (!parsed.success) throw new UnreadableIssueError(pathOf(id));
		return parsed.data;
	};
	let written = 0;
	const save = async (id, issue) => {
		await mkdir(dir, { recursive: true });
		written += 1;
		const temporary = join(dir, `.${id}.json.${process.pid}.${written}.tmp`);
		await writeFile(temporary, `${JSON.stringify(issue, void 0, 2)}\n`);
		await rename(temporary, pathOf(id));
		return {
			...issue,
			id
		};
	};
	const setAside = async (id) => {
		const path = pathOf(id);
		const taken = await lstat(`${path}.corrupt`).then(() => true, () => false);
		await rename(path, taken ? `${path}.corrupt.${Date.now()}` : `${path}.corrupt`);
	};
	const readOrSetAside = async (id) => {
		try {
			return await load(id);
		} catch (error) {
			if (!(error instanceof UnreadableIssueError)) throw error;
			await setAside(id);
			return;
		}
	};
	const serialize = keyedLock();
	const listAll = async () => {
		let names;
		try {
			names = await readdir(dir);
		} catch (error) {
			if (missing(error)) return {
				issues: [],
				invalid: []
			};
			throw error;
		}
		const issues = [];
		const invalid = [];
		for (const name of names.filter((candidate) => candidate.endsWith(`.json`) && !candidate.startsWith(`.`))) {
			const id = name.slice(0, -`.json`.length);
			if (!ISSUE_ID.test(id)) {
				invalid.push(name);
				continue;
			}
			try {
				const issue = await load(id);
				if (issue !== void 0) issues.push({
					...issue,
					id
				});
			} catch (error) {
				if (!(error instanceof UnreadableIssueError)) throw error;
				invalid.push(name);
			}
		}
		return {
			issues: issues.toSorted((a, b) => b.lastSeen - a.lastSeen),
			invalid
		};
	};
	let known;
	const sweep = async () => {
		const { issues } = await listAll();
		known = issues.length;
		if (issues.length <= MAX_ISSUES) return;
		const rank = (issue) => issue.status === `resolved` || issue.status === `ignored` ? 0 : 1;
		const victims = issues.filter((issue) => issue.status !== `investigating`).toSorted((a, b) => rank(a) - rank(b) || a.lastSeen - b.lastSeen).slice(0, issues.length - MAX_ISSUES);
		for (const victim of victims) await unlink(pathOf(victim.id)).catch((error) => {
			if (!missing(error)) throw error;
		});
		known = issues.length - victims.length;
	};
	const countedOne = async () => {
		known = known === void 0 ? void 0 : known + 1;
		if (known === void 0 || known > 550) await sweep();
	};
	const change = (id, edit) => serialize(id, async () => {
		const existing = await load(id);
		return existing === void 0 ? void 0 : save(id, edit(existing));
	});
	return {
		list: async () => {
			const listed = await listAll();
			known = listed.issues.length;
			return listed;
		},
		read: async (id) => {
			const issue = await load(id);
			return issue === void 0 ? void 0 : {
				...issue,
				id
			};
		},
		record: (input) => serialize(input.id, async () => {
			const existing = await readOrSetAside(input.id);
			if (existing === void 0) {
				const issue = await save(input.id, freshIssue(input));
				await countedOne();
				return {
					issue,
					fresh: true,
					escalated: false
				};
			}
			const next = folded(existing, input);
			const returned = existing.status === `resolved`;
			const grown = next.count - (next.firedAt ?? 0) >= input.escalateAfter;
			return {
				issue: await save(input.id, next),
				fresh: false,
				escalated: existing.status !== `ignored` && (returned || grown)
			};
		}),
		setStatus: (id, status, now) => change(id, (existing) => ({
			...existing,
			status,
			statusAt: now
		})),
		noteRun: async (id, conversationId, now) => {
			await change(id, (existing) => linked(existing, conversationId, now));
		},
		noteWoken: async (id) => {
			await change(id, (existing) => ({
				...existing,
				firedAt: existing.count
			}));
		},
		remove: (id) => serialize(id, async () => {
			if (!ISSUE_ID.test(id)) return false;
			try {
				await unlink(pathOf(id));
			} catch (error) {
				if (missing(error)) return false;
				throw error;
			}
			if (known !== void 0) known -= 1;
			return true;
		})
	};
};
//#endregion
//#region src/server/wake.ts
var authorId = (issue, origin) => issue.sender?.sandboxId ?? origin ?? `app`;
/** Wakes the intake's agent on an issue: new, grown past its escalation step, or recurring after a fix. */
var wakeOn = async (deps, intake, issue, why, origin, network) => {
	await deps.store.noteWoken(issue.id);
	const brief = wakeBrief(issue, why);
	const message = {
		provider: ISSUES_PROVIDER,
		type: issue.kind,
		id: randomUUID(),
		channelId: origin ?? ``,
		thread: issue.id,
		automationId: intake.id,
		author: {
			id: authorId(issue, origin),
			name: brief.lead
		},
		content: issue.title,
		timestamp: (/* @__PURE__ */ new Date()).toISOString(),
		parameters: cameInAs(issue, network),
		item: { id: issue.id },
		extra: JSON.parse(brief.payload)
	};
	const conversationId = await deps.desk.wake(message);
	if (conversationId !== void 0) await deps.store.noteRun(issue.id, conversationId, Date.now());
};
//#endregion
//#region src/server/server.ts
var HEALTH_EVERY_MS = 6e5;
var activateServer = (api) => {
	const now = Date.now;
	const store = fileIssuesStore(join(api.workspaceRoot, ISSUES_DIR));
	const installs = installsStore(api, api.log);
	const desk = api.problems.source({ job: INVESTIGATE_JOB });
	const roster = async () => (await api.daemon.rpc.agents.list()).agents;
	const intakes = daemonIntakes(api.daemon, now);
	const filing = {
		store,
		log: api.log,
		now,
		wake: (intake, issue, why, origin, network) => wakeOn({
			desk,
			store
		}, intake, issue, why, origin, network)
	};
	api.publicRoutes.serve(intakeRoutes({
		...filing,
		intakes,
		installs,
		extensionDir: api.extensionDir
	}));
	api.routes.mount(issuesRoutes({
		store,
		intakes,
		installs,
		desk,
		roster,
		caller: (request) => api.caller(request),
		now
	}));
	const fires = api.automations.onFire(ACCOUNT_REPORT_HANDLER, accountReports({
		...filing,
		intakes
	}));
	let checked;
	const invalidFiles = async () => {
		if (checked === void 0 || now() - checked.at > HEALTH_EVERY_MS) checked = {
			at: now(),
			invalid: (await store.list()).invalid
		};
		return checked.invalid;
	};
	return {
		deactivate: async () => {
			fires.dispose();
			desk.dispose();
			await installs.flush();
		},
		health: async () => {
			const invalid = await invalidFiles();
			return invalid.length === 0 ? { state: `ok` } : {
				state: `degraded`,
				detail: `${invalid.length} file(s) in the issues inbox will not read back as issues (${invalid.slice(0, 5).join(`, `)}): the crash behind each is no longer being counted`
			};
		}
	};
};
//#endregion
export { activateServer };
